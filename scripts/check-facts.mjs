#!/usr/bin/env node
/* Milebond multilingual fact and SEO checker.
   Run: node scripts/check-facts.mjs
   Exit code 1 when a blocking error is found.

   Checks
   1. data/i18n-pages.json is valid and every live translation resolves to a file.
   2. Live localised pages have the right html lang, self canonical and reciprocal hreflang.
   3. sitemap.xml lists every live translation and no planned or draft page.
   4. Legacy or unapproved commercial claims do not appear in published copy.
*/

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ORIGIN = 'https://www.milebond.com';
const REGISTRY = path.join(ROOT, 'data', 'i18n-pages.json');
const SITEMAP = path.join(ROOT, 'sitemap.xml');

const errors = [];
const warnings = [];
let checks = 0;

const pass = (msg) => { checks++; };
const fail = (msg) => { checks++; errors.push(msg); };
const warn = (msg) => { checks++; warnings.push(msg); };
const ok = (cond, msg) => { cond ? pass(msg) : fail(msg); };

function readJson(file) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); }
  catch (e) { fail(`${path.relative(ROOT, file)} is not valid JSON: ${e.message}`); return null; }
}

function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const name = entry.name;
    if (['node_modules', 'blog-next', '.git', 'preview', '.wrangler', 'screenshots', 'downloads', 'docs'].includes(name)) continue;
    if (entry.isDirectory()) {
      if (name === 'draft' || name.startsWith('_draft')) continue;
      walkHtml(path.join(dir, name), out);
    } else if (name.endsWith('.html')) {
      out.push(path.join(dir, name));
    }
  }
  return out;
}

function resolvePage(pagePath) {
  if (!pagePath) return null;
  if (pagePath === '/') return path.join(ROOT, 'index.html');
  const clean = pagePath.replace(/\/+$/, '');
  const candidates = [
    path.join(ROOT, clean + '.html'),
    path.join(ROOT, clean, 'index.html'),
    path.join(ROOT, clean)
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
  }
  return null;
}

function alternatesIn(html) {
  return [...html.matchAll(/<link[^>]*rel="alternate"[^>]*>/g)].map(m => m[0]).map(tag => ({
    hreflang: (tag.match(/hreflang="([^"]+)"/) || [])[1] || '',
    href: (tag.match(/href="([^"]+)"/) || [])[1] || ''
  }));
}

// ---------- 1. Registry ----------
const registry = readJson(REGISTRY);
const liveLocales = [];
if (registry) {
  const locales = registry.locales || {};
  const validStatus = new Set(['live', 'planned', 'draft']);
  Object.entries(locales).forEach(([code, cfg]) => {
    ok(/^[a-z]{2}$/.test(code), `locale code "${code}" is a two-letter code`);
    ok(validStatus.has(cfg.status), `locale "${code}" status "${cfg.status}" is valid`);
    if (cfg.status === 'live') liveLocales.push(code);
  });
  ok(liveLocales.includes(registry.defaultLocale), `defaultLocale "${registry.defaultLocale}" is live`);

  liveLocales.forEach(code => {
    const home = locales[code].home;
    ok(!!resolvePage(home), `live locale "${code}" home ${home} resolves to a file`);
  });

  const seen = new Set();
  (registry.pages || []).forEach(page => {
    const translations = page.translations || {};
    ok(!!translations[registry.defaultLocale], `page "${page.id}" has a ${registry.defaultLocale} master`);
    Object.entries(translations).forEach(([code, cfg]) => {
      ok(!!locales[code], `page "${page.id}" locale "${code}" is registered`);
      ok(validStatus.has(cfg.status), `page "${page.id}" ${code} status is valid`);
      const key = cfg.path.replace(/\/+$/, '') || '/';
      ok(!seen.has(key), `path ${cfg.path} is unique`);
      seen.add(key);
      if (cfg.status === 'live') {
        const file = resolvePage(cfg.path);
        ok(!!file, `live page ${cfg.path} resolves to a file`);
        if (file) {
          const html = fs.readFileSync(file, 'utf8');
          if (code !== registry.defaultLocale) {
            const lang = (html.match(/<html[^>]*\slang="([^"]+)"/) || [])[1];
            ok(lang === locales[code].htmlLang, `${cfg.path} html lang is "${locales[code].htmlLang}" (found "${lang || 'none'}")`);
          }
          const canonical = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
          ok(canonical === ORIGIN + cfg.path, `${cfg.path} canonical is self-referencing`);

          if (code !== registry.defaultLocale) {
            const alts = alternatesIn(html);
            liveLocales.forEach(sib => {
              const sibCfg = (registry.pages.find(p => p.id === page.id) || {}).translations || {};
              if (!sibCfg[sib] || sibCfg[sib].status !== 'live') return;
              const target = ORIGIN + sibCfg[sib].path;
              ok(alts.some(a => a.hreflang === locales[sib].htmlLang && a.href === target),
                `${cfg.path} has hreflang ${locales[sib].htmlLang} -> ${sibCfg[sib].path}`);
              const sibFile = resolvePage(sibCfg[sib].path);
              if (sibFile) {
                const sibAlts = alternatesIn(fs.readFileSync(sibFile, 'utf8'));
                ok(sibAlts.some(a => a.hreflang === locales[code].htmlLang && a.href === ORIGIN + cfg.path),
                  `${sibCfg[sib].path} links back with hreflang ${locales[code].htmlLang}`);
              }
            });
            const defaultCfg = translations[registry.defaultLocale];
            if (defaultCfg) {
              ok(alts.some(a => a.hreflang === 'x-default' && a.href === ORIGIN + defaultCfg.path),
                `${cfg.path} x-default points to the ${registry.defaultLocale} master`);
            }
          }
        }
      }
    });
  });
}

// ---------- 2. Sitemap ----------
let sitemapLocs = new Set();
if (fs.existsSync(SITEMAP)) {
  const xml = fs.readFileSync(SITEMAP, 'utf8');
  sitemapLocs = new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]));
  ok(sitemapLocs.size > 0, 'sitemap.xml contains URLs');
} else {
  fail('sitemap.xml is missing');
}
if (registry) {
  (registry.pages || []).forEach(page => {
    Object.entries(page.translations || {}).forEach(([, cfg]) => {
      const url = ORIGIN + cfg.path;
      if (cfg.status === 'live') ok(sitemapLocs.has(url), `sitemap lists live page ${cfg.path}`);
      else ok(!sitemapLocs.has(url), `sitemap excludes ${cfg.status} page ${cfg.path}`);
    });
  });
}

// ---------- 3. Commercial claim scan ----------
const files = walkHtml(ROOT);
const relOf = (file) => path.relative(ROOT, file).replace(/\\/g, '/');
const isOwnedPage = (rel) => !/^(blog|case-studies|products|preview|screenshots)\//.test(rel);
const isEditorialPage = (rel) => !/^(products|preview|screenshots)\//.test(rel);

// Every rule states the outdated claim it detects. Matches on owned pages are
// blocking errors. Matches on blog/case-study pages are warnings: they may be
// competitor benchmarks or historical transaction data, not Milebond policy.
const claimRules = [
  { id: '3–4% Order Management fee', re: /3\s*[–\-]\s*4\s*%/, feeOnly: true },
  { id: '3–8% flat sourcing fee', re: /3\s*[–\-]\s*8\s*%/, feeOnly: true },
  { id: '5–8% fee range', re: /5\s*[–\-]\s*8\s*%/, feeOnly: true, excludes: /(defect|error rate|failure rate|energy|equipment|SiO2|B2O3|CaO|Na2O|save|saving)/i },
  { id: 'USD 100 sourcing minimum', re: /(?<![$\d])(?:USD\s?|\$)\s?100(?![\d,])[^.<]{0,50}(minimum|min\b)|(minimum|min\b)[^.<]{0,50}(?:USD\s?|\$)\s?100(?![\d,])/i },
  { id: '20-day free storage promise', re: /20[-\s]?(?:calendar\s*)?days?\s+(?:of\s+)?free|free[^.<]{0,30}20[-\s]?(?:calendar\s*)?days?|20[-\s]?day\s+free|20\s+free\s+consolidation/i },
  { id: 'unqualified 15-day free storage', re: /15[-\s]?(?:calendar\s*)?days?[^.<]{0,50}free|free[^.<]{0,50}15[-\s]?(?:calendar\s*)?days?/i },
  { id: 'universal one-carton MOQ', re: /(all|every|any)\s+(products?|items?|orders?)[^.<]{0,60}carton|(one|1)\s*carton[^.<]{0,40}(all|every)/i },
  { id: 'carton-based MOQ guarantee', re: /\b(one|1)[-\s]carton\s+MOQ|MOQ[^.<]{0,20}(one|1)[-\s]carton/i },
  { id: 'first/single-carton MOQ guarantee', re: /(from|starting from|start from|start at)[^.<]{0,20}(the\s+)?(very\s+)?(first|one|1|single)[^.<]{0,10}carton/i },
  { id: 'universal custom MOQ', re: /(all|every)[^.<]{0,80}(custom|customi[sz]|OEM)[^.<]{0,50}(100|100-piece|100 pcs)/i },
  { id: 'first-order AQL contradiction', re: /first[-\s]?order[^.<]{0,60}AQL/i, excludes: /100\s*%|repeat/i },
  { id: 'AQL zero-defect guarantee', re: /AQL[^<]{0,40}(guarantees?|guaranteed)[^<]{0,30}(zero|no|0)\s*defects?|(zero|no|0)\s*defects?[^<]{0,30}guarantee/i },
  { id: 'one-month free storage promise', re: /(one|1)[-\s]?month[^.<]{0,50}free\s+(warehous|storage)|free\s+(warehous|storage)[^.<]{0,40}(one|1)[-\s]?month/i },
  { id: 'unverified repeat-order statistic', re: /\b8,731\b|\b72\s*%[^.<]{0,50}(test|repeat)[-\s]?order|repeat[-\s]?order products[^.<]{0,50}\b72\s*%/i },
  { id: 'unverified first-pass performance claim', re: /100\s*%\s*first-pass|first-pass rate/i },
  { id: 'universal six-stage QC', re: /(six|6)[-\s]?(step|stage)[^.<]{0,70}(every order|all (our )?clients|all orders)|((every order|all (our )?clients|all orders)[^.<]{0,70}(six|6)[-\s]?(step|stage)[^.<]{0,20}QC)/i },
  { id: 'unqualified zero-defect promise', re: /\bzero defects\b|\bno defects\b|\b0 defects\b/i, excludes: /does not mean|not mean|not a guarantee|not guaranteed|critical\s*\(?\s*(0|zero|no)\s*defects?/i },
  { id: 'unsupported 800 sqm warehouse', re: /\b800\s*(sqm|m²|square\s*met)/i },
  { id: 'unsupported 50+ brand count', re: /\b50\+\s*(amazon\s*)?brands/i }
];
const feeTerms = /(fee|commission|service charge|order management|sourcing)/i;

const ruleMatches = (rule, line) => {
  if (rule.feeOnly && !feeTerms.test(line)) return false;
  if (rule.requires && !rule.requires.test(line)) return false;
  if (rule.excludes && rule.excludes.test(line)) return false;
  return rule.re.test(line);
};
const isOmPercentage = (line) =>
  /order management/i.test(line) &&
  /\d+\s*%/.test(line) &&
  !/usd\s?50|\$50|does not use|not a percentage|\bflat\b/i.test(line);
const isUsd50Mislabel = (line) =>
  /USD\s?50|\$50/i.test(line) &&
  /full sourcing|OEM/i.test(line) &&
  !/order management/i.test(line);

const excluded = new Set(['index-legacy.html', 'thank-you.html', '404.html']);
let claimFailures = 0;
let claimWarnings = 0;
files.forEach(file => {
  const rel = relOf(file);
  if (excluded.has(path.basename(file))) return;
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  lines.forEach((line, index) => {
    claimRules.forEach(rule => {
      if (!isEditorialPage(rel) && !isOwnedPage(rel)) return;
      if (!ruleMatches(rule, line)) return;
      const where = `${rel}:${index + 1}`;
      const snippet = line.trim().replace(/\s+/g, ' ').slice(0, 160);
      if (isOwnedPage(rel)) {
        claimFailures++;
        fail(`OUTDATED CURRENT CLAIM — ${rule.id} at ${where} — "${snippet}" — correct it to the Master Policy`);
      } else {
        claimWarnings++;
        warn(`HISTORICAL/COMPETITOR REFERENCE — ${rule.id} at ${where} — "${snippet}" — verify it is not Milebond's current policy`);
      }
    });
  });
});

// Global blocking guards: invented commercial statistics must not appear anywhere,
// including blogs and case studies. Historical case figures are allowed only when
// they are explicitly labelled as project-specific, not as standard guarantees.
const globalBlockingRules = [
  { id: 'invented repeat-order statistic', re: /\b8,731\b|\b72\s*%[^.<]{0,50}(test|repeat)[-\s]?order|repeat[-\s]?order products[^.<]{0,50}\b72\s*%/i },
  { id: 'invented first-pass performance rate', re: /100\s*%\s*first-pass|first-pass rate/i },
  { id: 'one-month free storage promise', re: /(one|1)[-\s]?month[^.<]{0,50}free\s+(warehous|storage)|free\s+(warehous|storage)[^.<]{0,40}(one|1)[-\s]?month/i },
  { id: 'unqualified zero-defect promise', re: /\bzero defects\b|\bno defects\b|\b0 defects\b/i, excludes: /does not mean|not mean|not a guarantee|not guaranteed|critical\s*\(?\s*(0|zero|no)\s*defects?/i },
  { id: 'unsupported 800 sqm warehouse', re: /\b800\s*(sqm|m²|square\s*met)/i },
  { id: 'unsupported 50+ brand count', re: /\b50\+\s*(amazon\s*)?brands/i }
];
let globalBlockingFailures = 0;
files.forEach(file => {
  const rel = relOf(file);
  if (excluded.has(path.basename(file))) return;
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  lines.forEach((line, index) => {
    globalBlockingRules.forEach(rule => {
      if (rule.excludes && rule.excludes.test(line)) return;
      if (!rule.re.test(line)) return;
      globalBlockingFailures++;
      fail(`GLOBAL BLOCKING CLAIM — ${rule.id} at ${rel}:${index + 1} — "${line.trim().replace(/\s+/g, ' ').slice(0, 180)}"`);
    });
  });
});

// Order Management must never be presented as a percentage-based current fee.
let omPercentageErrors = 0;
files.forEach(file => {
  const rel = relOf(file);
  if (!isOwnedPage(rel) || excluded.has(path.basename(file))) return;
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  lines.forEach((line, index) => {
    if (!isOmPercentage(line)) return;
    omPercentageErrors++;
    fail(`Order Management presented with a percentage fee at ${rel}:${index + 1} — "${line.trim().replace(/\s+/g, ' ').slice(0, 160)}"`);
  });
});

// USD 50 must never be attached to Full Sourcing or OEM as their current fee.
let usd50MislabelErrors = 0;
files.forEach(file => {
  const rel = relOf(file);
  if (!isOwnedPage(rel) || excluded.has(path.basename(file))) return;
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  lines.forEach((line, index) => {
    if (!isUsd50Mislabel(line)) return;
    usd50MislabelErrors++;
    fail(`USD 50 attached to Full Sourcing/OEM at ${rel}:${index + 1} — "${line.trim().replace(/\s+/g, ' ').slice(0, 160)}"`);
  });
});

// Positive self-tests: each conflict rule must detect a known conflicting sample.
const ruleById = (id) => claimRules.find(rule => rule.id === id);
const detects = (id, sample) => {
  const rule = ruleById(id);
  return !!rule && ruleMatches(rule, sample);
};
const conflictSelfTests = [
  ['3–4% Order Management fee', () => detects('3–4% Order Management fee', 'Order Management is charged at 3–4% commission.')],
  ['3–8% flat sourcing fee', () => detects('3–8% flat sourcing fee', 'Our sourcing fee is 3–8% of order value.')],
  ['USD 100 sourcing minimum', () => detects('USD 100 sourcing minimum', 'The minimum sourcing charge is USD 100 per order.')],
  ['20-day free storage', () => detects('20-day free storage promise', 'Free storage for 20 calendar days.')],
  ['unqualified 15-day free storage', () => detects('unqualified 15-day free storage', 'Free storage for 15 days.')],
  ['universal one-carton MOQ', () => detects('universal one-carton MOQ', 'All products start from one carton.')],
  ['first-carton MOQ guarantee', () => detects('first/single-carton MOQ guarantee', 'Logo is available from the very first carton.')],
  ['universal custom MOQ', () => detects('universal custom MOQ', 'All custom products start from 100 pieces.')],
  ['first-order AQL contradiction', () => detects('first-order AQL contradiction', 'First-order AQL 2.5 inspection.')],
  ['AQL zero-defect guarantee', () => detects('AQL zero-defect guarantee', 'AQL 2.5 guarantees zero defects.')],
  ['Order Management percentage guard', () => isOmPercentage('Order Management is charged at 3–4% of order value.')],
  ['USD 50 mislabel guard', () => isUsd50Mislabel('Full Sourcing fee is USD 50 per order.')]
];
conflictSelfTests.forEach(([label, test]) => ok(test(), `conflict rule detects: ${label}`));

const globalRuleById = (id) => globalBlockingRules.find(rule => rule.id === id);
const globalDetects = (id, sample) => {
  const rule = globalRuleById(id);
  if (!rule) return false;
  if (rule.excludes && rule.excludes.test(sample)) return false;
  return rule.re.test(sample);
};
[
  ['invented repeat-order statistic', 'We have 8,731 repeat-order products in our system.'],
  ['invented first-pass performance rate', 'Our first-pass rate is 100%.'],
  ['one-month free storage promise', 'One month free warehousing for every order.'],
  ['unqualified zero-defect promise', 'Zero defects, guaranteed.'],
  ['unsupported 800 sqm warehouse', 'Our 800 sqm warehouse.'],
  ['unsupported 50+ brand count', 'We have served 50+ brands.']
].forEach(([label, sample]) => ok(globalDetects(label, sample), `global rule detects: ${label}`));
ok(!globalDetects('unqualified zero-defect promise', 'AQL 2.5 does not mean zero defects.'), 'global zero-defect rule allows the approved caveat');

// Negative controls: approved wording must not trigger the same guards.
ok(!isOmPercentage('Order Management is charged at USD 50 per order.'), 'approved Order Management wording passes the percentage guard');
ok(!isUsd50Mislabel('Order Management is USD 50 per order; Full Sourcing is 8% / 6% / 4%.'), 'approved fee summary passes the USD 50 mislabel guard');
ok(!detects('20-day free storage promise', 'Door-to-door delivery takes 20 calendar days.'), 'delivery lead time is not treated as free storage');
ok(!detects('first-order AQL contradiction', 'First order 100%; repeat orders AQL 2.5.'), 'approved QC wording passes the first-order AQL guard');
ok(!detects('AQL zero-defect guarantee', 'AQL 2.5 does not mean zero defects.'), 'AQL caveat is not treated as a zero-defect guarantee');

// Change-control records must exist and must not contain invented approvals.
const changeControlPath = path.join(ROOT, 'docs', 'commercial-policy-change-control.md');
const changeLogPath = path.join(ROOT, 'docs', 'commercial-policy-change-log.md');
ok(fs.existsSync(changeControlPath), 'commercial policy change-control document exists');
ok(fs.existsSync(changeLogPath), 'commercial policy change log exists');
const changeControl = fs.existsSync(changeControlPath) ? fs.readFileSync(changeControlPath, 'utf8') : '';
ok(changeControl.includes('Owner approval is mandatory'), 'change-control states that owner approval is mandatory');
ok(changeControl.includes('Do not publish the conflicting content'), 'change-control blocks conflicting content');
ok(changeControl.includes('Do not update the Master Policy automatically'), 'change-control forbids automatic Master Policy updates');
const changeLog = fs.existsSync(changeLogPath) ? fs.readFileSync(changeLogPath, 'utf8') : '';
const logColumns = ['Change ID', 'Date', 'Previous policy', 'Approved policy', 'Reason', 'Affected pages', 'Owner approval reference', 'Implementation status'];
logColumns.forEach(column => ok(changeLog.includes(column), `change log contains the "${column}" field`));
const logRows = changeLog.split(/\r?\n/).filter(line => /^\|\s*CP-/.test(line));
ok(logRows.length > 0, 'change log contains at least one recorded approval');
logRows.forEach((row, index) => {
  const columns = row.split('|').map(value => value.trim()).filter(Boolean);
  ok(columns.length >= 8, `change log entry ${index + 1} has all required fields`);
  ok(!!columns[6], `change log entry ${index + 1} has an owner approval reference`);
  ok(!/^(tbd|pending|none)$/i.test(columns[6] || ''), `change log entry ${index + 1} approval reference is not a placeholder`);
});

// ---------- 4. Fact drift ----------
const brandCounts = new Set();
files.forEach(file => {
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  if (excluded.has(path.basename(file))) return;
  const html = fs.readFileSync(file, 'utf8');
  [...html.matchAll(/(\d{2})\+ Amazon brands/g)].forEach(m => brandCounts.add(m[1]));
});
if (brandCounts.size > 1 || (brandCounts.size === 1 && !brandCounts.has('40'))) {
  warn(`Amazon brand counts in use: ${[...brandCounts].map(v => v + '+').join(', ')} (Master Facts marks this as an unresolved conflict)`);
}

const llms = path.join(ROOT, 'llms.txt');
if (fs.existsSync(llms) && /Custom runs start at 50 pcs/i.test(fs.readFileSync(llms, 'utf8'))) {
  fail('llms.txt still says "Custom runs start at 50 pcs", which conflicts with the MOQ policy');
}

// ---------- 5. Master Policy values ----------
const policy = readJson(path.join(ROOT, 'data', 'pricing-policy.json'));
if (policy) {
  const om = policy.fee_models?.order_management || {};
  ok(om.fee === 'USD 50 per order', 'Master Policy: Order Management is a flat USD 50 per order');
  ok(!/3\s*[–\-]\s*4/.test(om.fee || ''), 'Master Policy: Order Management does not use 3–4%');
  const fsModel = policy.fee_models?.full_sourcing || {};
  ok((fsModel.minimum || '').includes('80'), 'Master Policy: Full Sourcing minimum is USD 80');
  ok((fsModel.fee_tiers || []).map(t => t.rate).join(',') === '8%,6%,4%', 'Master Policy: Full Sourcing tiers are 8% / 6% / 4%');
  ok((policy.fee_models?.oem_private_label?.fee || '') === '8%–10%', 'Master Policy: OEM / Private Label is 8%–10%');
  ok(policy.published_service_prices?.warehousing?.free_storage_days === null, 'Master Policy: no fixed free-storage period');
  ok(!!policy.moq_policy, 'Master Policy: MOQ policy is present');
  ok((policy.quality_policy?.first_order || '').includes('100%'), 'Master Policy: first order is 100% inspection');
  ok((policy.quality_policy?.repeat_order || '').includes('AQL 2.5'), 'Master Policy: repeat orders use AQL 2.5');
  ok((policy.quality_policy?.boundaries || []).some(b => /AQL 2\.5 does not mean zero defects/i.test(b)), 'Master Policy: AQL 2.5 is not a zero-defect promise');
  ok((policy.moq_policy?.forbidden_claims || []).some(c => /one carton/i.test(c)), 'Master Policy: no universal one-carton MOQ');
  ok(/no fixed free-storage/i.test(policy.published_service_prices?.warehousing?.note || ''), 'Master Policy: no fixed free-storage period');
}
const copy = readJson(path.join(ROOT, 'content', 'pricing-copy.json'));
if (copy) {
  ok(!/3\s*[–\-]\s*4\s*%/.test(JSON.stringify(copy)), 'pricing copy: no 3–4% Order Management model');
  ok(/USD 50 per order/.test(JSON.stringify(copy)), 'pricing copy: Order Management is USD 50 per order');
}

// ---------- 6. Canonical, redirect and sitemap integrity ----------
files.forEach(file => {
  const rel = relOf(file);
  if (excluded.has(path.basename(file))) return;
  const html = fs.readFileSync(file, 'utf8');
  const canonicalCount = (html.match(/<link[^>]*rel=["']canonical["']/g) || []).length;
  ok(canonicalCount === 1, `${rel} has exactly one canonical declaration (found ${canonicalCount})`);
});

const redirectFile = path.join(ROOT, '_redirects');
const redirectSources = new Map();
const redirectTargets = new Set();
if (fs.existsSync(redirectFile)) {
  fs.readFileSync(redirectFile, 'utf8').split(/\r?\n/).forEach(line => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) return;
    const parts = trimmed.split(/\s+/);
    if (parts.length >= 3 && /^30[1278]$/.test(parts[parts.length - 1])) {
      redirectSources.set(parts[0], parts[1]);
      redirectTargets.add(parts[1]);
    }
  });
  redirectSources.forEach((target, source) => {
    ok(!redirectTargets.has(source), `no redirect loop through ${source}`);
  });
  sitemapLocs.forEach(loc => {
    const pathname = new URL(loc).pathname;
    ok(!redirectSources.has(pathname), `sitemap does not list redirected URL ${pathname}`);
  });
}

// Legacy flat-product redirects that exceed Cloudflare Pages' per-deployment
// _redirects cap are handled by functions/_middleware.js. Keep both in sync.
const middlewarePath = path.join(ROOT, 'functions', '_middleware.js');
const middlewareSource = fs.existsSync(middlewarePath) ? fs.readFileSync(middlewarePath, 'utf8') : '';
[
  '/products/usb-c-pd-fast-charger-20w.html',
  '/products/uv-led-nail-lamp.html',
  '/products/watercolor-paint-set-12-colors.html',
  '/products/waterproof-shower-curtain.html',
  '/products/wireless-charger-pad-15w.html',
  '/products/wireless-earbuds-tws-with-charging-case.html',
  '/products/womens-thin-belt.html',
  '/products/wooden-dominoes-set-colorful-blocks.html',
  '/products/yoga-resistance-bands-latex-loop-set.html'
].forEach(source => {
  ok(!redirectSources.has(source), `${source} is handled by middleware, not _redirects`);
  ok(middlewareSource.includes(`'${source}'`), `${source} is mapped in functions/_middleware.js`);
});

// ---------- 7. JSON-LD integrity ----------
let jsonLdBlocks = 0;
files.forEach(file => {
  const rel = relOf(file);
  if (excluded.has(path.basename(file))) return;
  const html = fs.readFileSync(file, 'utf8');
  const blocks = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  blocks.forEach((block, index) => {
    jsonLdBlocks++;
    try {
      const parsed = JSON.parse(block[1]);
      ok(!!parsed['@context'], `${rel} JSON-LD block ${index + 1} has @context`);
      ok(!!(parsed['@type'] || parsed['@graph']), `${rel} JSON-LD block ${index + 1} has @type or @graph`);
    } catch (e) {
      fail(`${rel} JSON-LD block ${index + 1} is not valid JSON: ${e.message}`);
    }
  });
});

// ---------- 8. Published-page policy checks ----------
const readText = (rel) => {
  const file = path.join(ROOT, rel);
  return fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
};
const mustNotContain = [
  ['services/warehousing-shipping.html', /20[-\s]?(?:calendar\s*)?days?/i, 'no 20-day storage claim'],
  ['services/warehousing-shipping.html', /first[-\s]?order[^.<]{0,60}AQL/i, 'no first-order AQL claim'],
  ['services/warehousing-shipping.html', /single carton/i, 'no universal single-carton claim'],
  ['faq.html', /20[-\s]?(?:calendar\s*)?days?/i, 'no 20-day storage claim'],
  ['faq.html', /very first carton|first carton/i, 'no first-carton customization guarantee'],
  ['index.html', /20[-\s]?(?:calendar\s*)?days?/i, 'no 20-day storage claim'],
  ['all-services.html', /20 free consolidation/i, 'no 20-day consolidation claim'],
  ['solutions/for-wholesalers-importers.html', /20[-\s]?(?:calendar\s*)?days?/i, 'no 20-day storage claim'],
  ['services/private-label-oem.html', /from 1 carton/i, 'no universal one-carton MOQ claim'],
  ['services/private-label-oem.html', /3\s*[–-]\s*8\s*%/i, 'no 3–8% OEM fee'],
  ['services/private-label-oem.html', /USD\s?50|\$50/i, 'no fixed USD 50 OEM fee'],
  ['services/sourcing-fees-pricing.html', /3\s*[–-]\s*4\s*%/i, 'no 3–4% current fee'],
  ['services/sourcing-fees-pricing.html', /minimum\s+USD\s?50|USD\s?50\s+minimum/i, 'no USD 50 minimum fee'],
  ['services/sourcing-fees-pricing.html', /standard sourcing service fee is USD 50/i, 'no universal USD 50 sourcing fee'],
  ['tools/landed-cost-calculator/index.html', /Sourcing fee \(USD 50\/order\)/i, 'no universal USD 50 sourcing fee label'],
  ['all-services.html', /Consolidation included in orders we manage/i, 'no implication that all consolidation is universally included'],
  ['_redirects', /services\/products\/all-products\.html \/services\/product-sourcing/, 'historical all-products URL must not point to Product Sourcing'],
  ['llms.txt', /20 calendar days/i, 'no 20-day storage claim'],
  ['blog/private-label-sourcing-supply-chain-optimization/index.html', /\b8,731\b/i, 'no invented repeat-order statistic'],
  ['blog/private-label-sourcing-supply-chain-optimization/index.html', /six-step/i, 'no six-step QC presented as the standard process'],
  ['blog/private-label-sourcing-supply-chain-optimization/index.html', /free warehousing/i, 'no free-warehousing promise'],
  ['blog/private-label-sourcing-supply-chain-optimization/index.html', /100\s*%\s*first-pass/i, 'no first-pass performance claim'],
  ['blog/private-label-sourcing-supply-chain-optimization/index.html', /zero defects/i, 'no zero-defect claim'],
  ['blog/private-label-sourcing-supply-chain-optimization/index.html', /(one|1)[-\s]?month[^.<]{0,40}free/i, 'no one-month free-storage claim'],
  ['blog/amazon-seller-supply-chain-cost-reduction/index.html', /six-step/i, 'no six-step QC presented as the standard process'],
  ['blog/amazon-seller-supply-chain-cost-reduction/index.html', /60\s*%\s*fewer quality returns/i, 'no unsupported returns-reduction claim'],
  ['blog/how-to-source-products-from-china-for-amazon-fba/index.html', /six-step QC process for all our clients/i, 'no six-step QC promised to all clients'],
  ['services/amazon-brand-management.html', /three-stage QC/i, 'QC stages described according to project scope, not a fixed universal stage count'],
  ['services/private-label-oem.html', /Three-stage QC/i, 'QC stages described according to project scope, not a fixed universal stage count'],
  ['all-products.html', /standard 3-stage QC/i, 'no fixed 3-stage QC presented as the standard for every order']
];
mustNotContain.forEach(([rel, re, label]) => {
  ok(!re.test(readText(rel)), `${rel}: ${label}`);
});

const mustContain = [
  ['services/sourcing-fees-pricing.html', 'USD 50', 'pricing page states USD 50'],
  ['services/sourcing-fees-pricing.html', 'USD 80', 'pricing page states USD 80 minimum'],
  ['services/sourcing-fees-pricing.html', '8%–10%', 'pricing page states OEM 8%–10%'],
  ['services/sourcing-fees-pricing.html', 'It does not use the Full Sourcing rate tiers', 'pricing page separates Order Management from Full Sourcing tiers'],
  ['services/order-management.html', 'USD 50', 'Order Management page states USD 50'],
  ['services/product-sourcing.html', 'USD 80', 'Product Sourcing page states USD 80 minimum'],
  ['services/private-label-oem.html', '8%–10%', 'OEM page states 8%–10%'],
  ['services/kitting-assembly.html', 'Quoted per set', 'kitting page states that assembly is quoted per set'],
  ['services/kitting-assembly.html', 'QC report', 'kitting page states that a QC report is included'],
  ['all-services.html', '8% / 6% / 4% · min USD 80/order', 'all-services Full Sourcing card uses tiered rates'],
  ['all-services.html', 'USD 50/order · Order Management', 'all-services labels USD 50 as Order Management'],
  ['all-services.html', '8%–10%; tooling separate', 'all-services OEM card uses 8%–10%'],
  ['how-it-works.html', 'Order Management USD 50 per order', 'how-it-works identifies Order Management at USD 50'],
  ['how-it-works.html', 'Full Sourcing 8% / 6% / 4%', 'how-it-works identifies Full Sourcing tiers'],
  ['how-it-works.html', 'OEM / Private Label 8%–10%', 'how-it-works identifies OEM 8%–10%'],
  ['faq.html', 'USD 50', 'FAQ states USD 50 for Order Management'],
  ['faq.html', 'generally around 100 units', 'FAQ gives the logo-customization MOQ reference'],
  ['faq.html', 'does not mean zero defects', 'FAQ states that AQL 2.5 does not guarantee zero defects'],
  ['services/quality-control/index.html', 'Standard order inspection vs additional operational inspections', 'QC page separates standard inspection from additional operational inspections'],
  ['services/quality-control/index.html', 'These are not automatically included in every order', 'QC page states additional inspections are not automatic'],
  ['services/quality-control/index.html', 'incoming inspection', 'QC page lists incoming inspection as an additional service'],
  ['services/quality-control/index.html', 'loading supervision', 'QC page lists loading supervision as an additional service'],
  ['all-services.html', 'storage occupancy and additional handling quoted by duration and space', 'all-services distinguishes temporary consolidation from storage occupancy and handling'],
  ['_redirects', '/services/products/all-products.html /all-products 301', 'historical all-products URL redirects to /all-products'],
  ['_redirects', '/services/products/* /all-products 301', 'nested products paths redirect to /all-products'],
  ['docs/commercial-policy-master.md', 'USD 50 per order', 'Master Policy locks Order Management at USD 50 per order'],
  ['docs/commercial-policy-master.md', 'USD 80 per order', 'Master Policy locks the Full Sourcing minimum'],
  ['docs/commercial-policy-master.md', '8%–10%', 'Master Policy locks OEM at 8%–10%'],
  ['docs/commercial-policy-master.md', 'AQL 2.5', 'Master Policy locks repeat-order AQL 2.5'],
  ['docs/commercial-policy-master.md', 'No universal fixed number of free storage days', 'Master Policy forbids universal free-storage days'],
  ['tools/landed-cost-calculator/index.html', 'Order Management fee', 'landed-cost calculator labels the USD 50 input as Order Management'],
  ['blog/private-label-sourcing-supply-chain-optimization/index.html', 'no fixed free-storage period is promised', 'blog states that no fixed free-storage period is promised'],
  ['blog/private-label-sourcing-supply-chain-optimization/index.html', 'not a standard guarantee', 'blog labels the historical case result as project-specific'],
  ['blog/private-label-sourcing-supply-chain-optimization/index.html', 'AQL 2.5', 'blog states the AQL 2.5 repeat-order standard'],
  ['blog/private-label-sourcing-supply-chain-optimization/index.html', 'end-to-end quality control scoped per project', 'blog metadata uses project-scoped QC wording'],
  ['blog/amazon-seller-supply-chain-cost-reduction/index.html', 'Project-Scoped QC', 'amazon-seller blog uses project-scoped QC wording'],
  ['blog/how-to-source-products-from-china-for-amazon-fba/index.html', 'end-to-end QC process scoped to the project', 'how-to-source blog uses project-scoped QC wording']
];
mustContain.forEach(([rel, text, label]) => {
  ok(readText(rel).includes(text), label);
});

// ---------- Report ----------
console.log('Milebond i18n and commercial policy check');
console.log(`  pages scanned: ${files.length}`);
console.log(`  live locales: ${liveLocales.join(', ') || 'none'}`);
console.log(`  checks: ${checks}`);
console.log(`  JSON-LD blocks parsed: ${jsonLdBlocks}`);
console.log(`  outdated current claims: ${claimFailures}`);
console.log(`  historical/competitor references to review: ${claimWarnings}`);
warnings.forEach(w => console.log('  WARN  ' + w));
if (errors.length) {
  console.log('  CONFLICT REPORT (blocking):');
  errors.forEach((e, index) => console.log(`    ${index + 1}. ${e}`));
}
console.log(`Result: ${errors.length} error(s), ${warnings.length} warning(s)`);
process.exit(errors.length ? 1 : 0);

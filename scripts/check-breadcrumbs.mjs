/**
 * Build-time BreadcrumbList validator.
 * Ensures every ListItem has position, name, and an absolute item URL,
 * and that the last item matches the page canonical.
 */
import fs from 'fs';
import path from 'path';

const DIST = 'dist';
const SITE_ORIGIN = 'https://universal-dynamic.com';

/** Pages that ship BreadcrumbNav (secondary routes). */
const htmlFiles = [
  'about.html',
  'case-studies.html',
  'contact.html',
  'privacy-policy.html',
  'terms-of-service.html',
  'guides/google-workspace-for-startups.html',
  'guides/local-seo-texas-service-area.html',
  'guides/mode-a-ssg-firebase-hosting.html',
  'services/lake-jackson-tx.html',
  'services/brazoria-county-tx.html',
].map((rel) => path.join(DIST, rel));

function extractJsonLdBlocks(html) {
  const blocks = [];
  const re = /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = re.exec(html)) !== null) {
    try {
      blocks.push(JSON.parse(match[1]));
    } catch {
      blocks.push(null);
    }
  }
  return blocks;
}

function findBreadcrumbList(blocks) {
  for (const block of blocks) {
    if (!block) continue;
    if (Array.isArray(block)) {
      const found = block.find((item) => item?.['@type'] === 'BreadcrumbList');
      if (found) return found;
    } else if (block['@type'] === 'BreadcrumbList') {
      return block;
    }
  }
  return null;
}

function canonicalFromHtml(html) {
  const m = html.match(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["'][^>]*>/i)
    || html.match(/<link\b[^>]*href=["']([^"']+)["'][^>]*rel=["']canonical["'][^>]*>/i);
  return m?.[1] ?? null;
}

function normalizeUrl(url) {
  if (!url) return url;
  // Home may be with or without trailing slash; normalize trailing slash only for origin root.
  if (url === `${SITE_ORIGIN}` || url === `${SITE_ORIGIN}/`) return `${SITE_ORIGIN}/`;
  return url.replace(/\/$/, '');
}

function checkFile(htmlFile) {
  if (!fs.existsSync(htmlFile)) {
    console.error(`❌ Breadcrumb check: missing ${htmlFile} (run build first)`);
    return false;
  }

  const html = fs.readFileSync(htmlFile, 'utf8');
  const breadcrumb = findBreadcrumbList(extractJsonLdBlocks(html));
  const canonical = canonicalFromHtml(html);

  console.log(`\n🔍 BreadcrumbList in ${htmlFile}`);

  if (!breadcrumb) {
    console.error(`  ❌ No BreadcrumbList JSON-LD found`);
    return false;
  }

  const elements = breadcrumb.itemListElement;
  if (!Array.isArray(elements) || elements.length === 0) {
    console.error(`  ❌ itemListElement missing or empty`);
    return false;
  }

  let failed = false;
  const seenItems = new Set();

  elements.forEach((el, index) => {
    const expectedPos = index + 1;
    if (el['@type'] !== 'ListItem') {
      console.error(`  ❌ [${expectedPos}] @type must be ListItem`);
      failed = true;
    }
    if (el.position !== expectedPos) {
      console.error(`  ❌ [${expectedPos}] position=${el.position}, expected ${expectedPos}`);
      failed = true;
    }
    if (typeof el.name !== 'string' || !el.name.trim()) {
      console.error(`  ❌ [${expectedPos}] missing name`);
      failed = true;
    }
    if (typeof el.item !== 'string' || !el.item.trim()) {
      console.error(`  ❌ [${expectedPos}] missing item URL (GSC "invalid item")`);
      failed = true;
      return;
    }
    if (!el.item.startsWith('https://')) {
      console.error(`  ❌ [${expectedPos}] item must be absolute https URL: ${el.item}`);
      failed = true;
    }
    if (!el.item.startsWith(SITE_ORIGIN)) {
      console.error(`  ❌ [${expectedPos}] item outside site origin: ${el.item}`);
      failed = true;
    }
    const norm = normalizeUrl(el.item);
    if (seenItems.has(norm)) {
      console.error(`  ❌ [${expectedPos}] duplicate item URL: ${el.item}`);
      failed = true;
    }
    seenItems.add(norm);
    console.log(`  ✅ [${expectedPos}] ${el.name} → ${el.item}`);
  });

  if (!canonical) {
    console.error(`  ❌ No <link rel="canonical"> found`);
    failed = true;
  } else {
    const last = elements[elements.length - 1];
    if (normalizeUrl(last?.item) !== normalizeUrl(canonical)) {
      console.error(
        `  ❌ Last breadcrumb item (${last?.item}) does not match canonical (${canonical})`,
      );
      failed = true;
    } else {
      console.log(`  ✅ Last item matches canonical`);
    }
  }

  if (failed) {
    console.error(`\n❌ Breadcrumb check FAILED for ${htmlFile}`);
    return false;
  }

  console.log(`✨ BreadcrumbList OK (${elements.length} items)`);
  return true;
}

let allPassed = true;
for (const file of htmlFiles) {
  if (!checkFile(file)) allPassed = false;
}

if (!allPassed) {
  process.exit(1);
}

console.log('\n✨ All BreadcrumbList schemas validated.\n');

import https from 'https';

const routes = [
  '/',
  '/about',
  '/case-studies',
  '/contact',
  '/privacy-policy',
  '/terms-of-service',
  '/services/lake-jackson-tx',
  '/guides/google-workspace-for-startups'
];

function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({
        status: res.statusCode,
        headers: res.headers,
        body: data
      }));
    }).on('error', reject);
  });
}

console.log('=== VERIFYING LIVE DEPLOYMENT ON https://universal-dynamic.com ===\n');

let allPassed = true;

for (const path of routes) {
  const url = `https://universal-dynamic.com${path}`;
  const res = await fetchUrl(url);
  
  const canonicalMatch = res.body.match(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)["']/i);
  const canonical = canonicalMatch ? canonicalMatch[1] : null;
  const hasCSP = !!res.headers['content-security-policy'];
  const hasHSTS = !!res.headers['strict-transport-security'];
  const hasXFO = res.headers['x-frame-options'] === 'DENY';
  const hasXCTO = res.headers['x-content-type-options'] === 'nosniff';
  const hasGTM = res.body.includes('analytics-') || res.body.includes('googletagmanager.com') || res.body.includes('G-');
  
  const statusOk = res.status === 200;
  console.log(`Path: ${path.padEnd(40)} | Status: ${res.status} | Canonical: ${canonical}`);
  console.log(`   Headers: HSTS=${hasHSTS ? '✓' : '✗'}, CSP=${hasCSP ? '✓' : '✗'}, X-Frame=${hasXFO ? '✓' : '✗'}, X-CTO=${hasXCTO ? '✓' : '✗'}, Tag=${hasGTM ? '✓' : '✗'}`);
  
  if (!statusOk || !hasCSP || !hasHSTS || !canonical) {
    allPassed = false;
  }
}

console.log('\n=== LIVE VERIFICATION RESULT ===');
if (allPassed) {
  console.log('✅ ALL ROUTES PASSED VERIFICATION (HTTP 200, Canonical, Strict Security Headers & CSP)');
} else {
  console.error('❌ SOME CHECKS FAILED');
}

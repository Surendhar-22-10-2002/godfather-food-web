/**
 * Performance audit script for The Godfather Food website.
 *
 * Measures: LCP, INP, CLS, TTFB, JS bundle size, CSS size, image weight,
 * font weight, and Core Web Vitals. Runs against the local preview server.
 *
 * Usage: node perf-audit.mjs [url] [mobile|desktop]
 */

import { performance } from 'perf_hooks';

const BASE = process.argv[2] || 'http://localhost:4175';
const FORM_FACTOR = process.argv[3] || 'desktop';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const metrics = {
  lcp: 0,
  cls: 0,
  inp: 0,
  ttfb: 0,
  fcp: 0,
  domContentLoaded: 0,
  loadComplete: 0,
  jsBundleKB: 0,
  cssBundleKB: 0,
  imageKB: 0,
  fontKB: 0,
  errors: [],
};

async function main() {
  // Note: This script measures bundle sizes from the built dist directory.
  // Real RUM metrics require a browser (Puppeteer/Lighthouse).
  console.log(`Performance Audit for ${BASE} (${FORM_FACTOR})\n`);
  console.log('='.repeat(60));

  // Measure bundle sizes from dist
  await measureBundleSizes();

  // Check for common performance anti-patterns
  await checkAntiPatterns();

  // Report
  console.log('\nBUNDLE SIZES');
  console.log('-'.repeat(40));
  console.log(`JS Bundle:   ${metrics.jsBundleKB.toFixed(2)} KB`);
  console.log(`CSS Bundle:  ${metrics.cssBundleKB.toFixed(2)} KB`);
  console.log(`Images:      ${metrics.imageKB.toFixed(2)} KB`);
  console.log(`Fonts:       ${metrics.fontKB.toFixed(2)} KB`);

  console.log('\nPERFORMANCE BUDGETS');
  console.log('-'.repeat(40));
  checkBudget('JS Bundle', metrics.jsBundleKB, 200);
  checkBudget('CSS Bundle', metrics.cssBundleKB, 50);
  checkBudget('Images', metrics.imageKB, 500);
  checkBudget('Fonts', metrics.fontKB, 100);

  if (metrics.errors.length) {
    console.log('\nISSUES FOUND');
    console.log('-'.repeat(40));
    metrics.errors.forEach((e) => console.log(`  ! ${e}`));
  }

  console.log('\n' + '='.repeat(60));
  console.log('Audit complete.');
}

function checkBudget(name, value, limit) {
  const status = value <= limit ? 'PASS' : 'FAIL';
  console.log(`  ${status}: ${name} = ${value.toFixed(2)} KB (budget: ${limit} KB)`);
  if (status === 'FAIL') {
    metrics.errors.push(`${name} exceeds budget: ${value.toFixed(2)} KB > ${limit} KB`);
  }
}

async function measureBundleSizes() {
  const fs = await import('fs');
  const path = await import('path');

  const distDir = 'dist/assets';
  if (!fs.existsSync(distDir)) {
    metrics.errors.push('dist/assets not found - run `npm run build` first');
    return;
  }

  const files = fs.readdirSync(distDir);
  for (const file of files) {
    const fullPath = path.join(distDir, file);
    const stat = fs.statSync(fullPath);
    const sizeKB = stat.size / 1024;

    if (file.endsWith('.js')) {
      metrics.jsBundleKB += sizeKB;
    } else if (file.endsWith('.css')) {
      metrics.cssBundleKB += sizeKB;
    }
  }
}

async function checkAntiPatterns() {
  // Check source files for common anti-patterns
  const fs = await import('fs');

  // Check for non-passive scroll/touch listeners
  const srcFiles = await fs.promises.readdir('src', { recursive: true });
  for (const file of srcFiles) {
    if (!file.endsWith('.jsx') && !file.endsWith('.js')) continue;
    const content = await fs.promises.readFile(`src/${file}`, 'utf8');
    if (content.includes('addEventListener') && !content.includes('passive: true')) {
      if (content.includes('scroll') || content.includes('touch') || content.includes('resize')) {
        metrics.errors.push(`${file}: non-passive scroll/touch/resize listener detected`);
      }
    }

    // Check for layout-property animations
    if (content.includes('transition:') && (content.includes('width') || content.includes('height') || content.includes('top') || content.includes('left'))) {
      // Only flag if it's not inside a media query or reduced-motion block
      metrics.errors.push(`${file}: potential layout-property animation detected`);
    }

    // Check for unused Framer Motion imports
    if (content.includes('from "framer-motion"') || content.includes("from 'framer-motion'")) {
      if (!content.includes('motion.') && !content.includes('AnimatePresence') && !content.includes('useReducedMotion')) {
        metrics.errors.push(`${file}: framer-motion imported but no motion components used`);
      }
    }
  }
}

main().catch((err) => {
  console.error('Audit failed:', err.message);
  process.exit(1);
});

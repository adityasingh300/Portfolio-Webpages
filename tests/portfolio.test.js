'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');

test('Portfolio HTML is customized with Aditya Kumar details and contains zero template placeholders', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

  assert.ok(html.includes('Aditya Kumar'));
  assert.ok(html.includes('singh.adityakumar8318@gmail.com'));
  assert.ok(html.includes('+91-8318384419'));
  assert.ok(html.includes('https://github.com/adityasingh300'));
  assert.ok(html.includes('https://www.linkedin.com/in/aditya-kumar6/'));
  assert.ok(html.includes('https://play.google.com/store/apps/details?id=com.islvision.islens'));
  assert.ok(html.includes('https://loan-default-risk-predictions.streamlit.app/'));
  assert.ok(html.includes('https://transactional-fraud-detection-analysis.streamlit.app/'));
  assert.ok(html.includes('https://customer-segmentation-lifetime-value.streamlit.app/'));
  assert.ok(html.includes('https://manzaholidays.netlify.app/'));
  assert.ok(html.includes('BasketHunt'));

  for (const forbidden of ['Lorem ipsum', 'Bucky Maler', 'ouremail@gmail.com', 'Pawia 5', 'Farhan Khalid']) {
    assert.equal(html.includes(forbidden), false, `Found leftover placeholder: ${forbidden}`);
  }
});

test('All local assets referenced in index.html exist cleanly on disk', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const refs = [...html.matchAll(/(?:href|src)="(assets\/[^"]+)"/g)].map((m) => m[1]);
  assert.ok(refs.length >= 13);

  for (const rel of refs) {
    const cleanRel = rel.replace(/&amp;/g, '&');
    assert.equal(fs.existsSync(path.join(ROOT, cleanRel)), true, `Missing asset: ${cleanRel}`);
  }
});

test('Selected Works slider displays 10 real projects and Credential modal covers updated sections', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const slides = html.match(/<li class="slider--item(?:\s|")/g) || [];
  assert.equal(slides.length, 10);

  const js = fs.readFileSync(path.join(ROOT, 'assets', 'js', 'functions.js'), 'utf8');
  assert.ok(js.includes('education:'));
  assert.ok(js.includes('certifications:'));
  assert.ok(js.includes('stack:'));
  assert.ok(js.includes('CGPA: 7.0'));
  assert.ok(js.includes('BH10320095266'));
  assert.ok(js.includes('setupHireForm'));
});

/* eslint-disable @typescript-eslint/no-require-imports -- isolated TS content and route boundaries */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');

function loader(mocks = {}) {
  const cache = new Map();
  function load(file) {
    file = path.resolve(root, file);
    if (cache.has(file)) return cache.get(file).exports;
    const mod = { exports: {} }; cache.set(file, mod);
    const code = ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true } }).outputText;
    const req = name => {
      if (Object.hasOwn(mocks, name)) return mocks[name];
      if (name.startsWith('@/')) return load('src/' + name.slice(2) + '.ts');
      if (name.startsWith('.')) return load(path.resolve(path.dirname(file), name + '.ts'));
      return require(name);
    };
    new Function('require', 'module', 'exports', code)(req, mod, mod.exports);
    return mod.exports;
  }
  return load;
}

test('all twelve offers have distinct live content, valid inquiry choices, related pages and sitemap entries', () => {
  const load = loader();
  const { coatingOffers } = load('src/lib/coating-offers.ts');
  const { coatingMoneyPages } = load('src/lib/coating-money-pages.ts');
  const { moneyPages } = load('src/lib/money-pages.ts');
  const { services } = load('src/lib/site.ts');
  const { posts } = load('src/lib/blog.ts');
  const { estimateServices } = load('src/lib/estimate-services.ts');
  const sitemap = load('src/app/sitemap.ts').default();
  assert.equal(coatingOffers.length, 12);
  assert.equal(coatingMoneyPages.length, 11);
  assert.equal(new Set(coatingOffers.map(offer => offer.name)).size, 12);
  assert.equal(new Set(estimateServices).size, estimateServices.length);
  assert.equal(new Set(moneyPages.map(page => page.slug)).size, moneyPages.length);
  assert.equal(new Set(posts.map(post => post.slug)).size, posts.length);
  for (const offer of coatingOffers) {
    const page = moneyPages.find(page => page.slug === offer.projectSlug);
    assert.ok(page, offer.projectSlug);
    assert.equal(page.intakeService, offer.name);
    assert.ok(estimateServices.includes(page.intakeService));
    assert.ok(sitemap.some(entry => entry.url.endsWith('/painting/' + page.slug)));
    assert.ok(page.references?.length);
    for (const slug of page.relatedServices) assert.ok(services.some(service => service.slug === slug), slug);
    for (const slug of page.relatedPages || []) assert.ok(moneyPages.some(page => page.slug === slug), slug);
    for (const link of page.planningLinks || []) assert.ok(posts.some(post => '/blog/' + post.slug === link.href), link.href);
    assert.doesNotMatch(JSON.stringify(page), /\bwarrant(?:y|ies)\b|9\/10|demand score/i);
  }
  for (const page of coatingMoneyPages) {
    assert.ok(page.photo?.id.startsWith('https://images.unsplash.com/'));
    assert.match(page.photo.id, /ixid=/);
    assert.ok(page.photo.alt);
    assert.doesNotMatch(JSON.stringify(page.cost), /\$/);
  }
});

test('new guides have distinct intent, checked references, valid related scopes and API-selected covers', () => {
  const load = loader();
  const { coatingPosts } = load('src/lib/coating-posts.ts');
  const { moneyPages } = load('src/lib/money-pages.ts');
  assert.equal(coatingPosts.length, 6);
  assert.equal(new Set(coatingPosts.map(post => post.title)).size, 6);
  for (const post of coatingPosts) {
    assert.ok(post.blocks.length >= 4);
    assert.ok(post.references?.length);
    assert.match(post.cover.id, /^https:\/\/images\.unsplash\.com\//);
    assert.match(post.cover.id, /ixid=/);
    for (const slug of post.relatedPages) assert.ok(moneyPages.some(page => page.slug === slug), slug);
  }
});

test('specialist inquiry name and notes reach private storage without sending email or overwriting retries', async () => {
  const oldKey = process.env.RESEND_API_KEY, oldFetch = global.fetch;
  delete process.env.RESEND_API_KEY;
  const records = new Map(); let sends = 0;
  global.fetch = async () => { sends++; throw new Error('Unexpected external request'); };
  const load = loader({
    'server-only': {},
    'next/server': { after: () => {} },
    '@/lib/intakes': {
      IntakeStorageError: class extends Error {},
      recordIntake: async input => {
        if (records.has(input.id)) return null;
        records.set(input.id, input);
        return input;
      },
      markIntakeEmailDelivered: async () => {},
    },
  });
  try {
    const { POST } = load('src/app/api/estimate/route.ts');
    const input = {
      submissionId: 'a4f44d24-acb1-41fb-8c54-223509afff70',
      name: 'Synthetic coating inquiry', email: 'coating@example.invalid',
      phone: '', location: 'Synthetic test area', service: 'Intumescent / fire-resistant coatings',
      details: 'Synthetic specification and inspection responsibilities to review', photos: [],
      page: '/painting/intumescent-fire-resistant-coatings-nyc',
      firstVisit: { landingPage: '/blog/facility-painting-brief-and-work-zones', source: 'organic_search' },
    };
    const request = data => new Request('https://example.test/api/estimate', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) });
    const receipt = await (await POST(request(input))).json();
    assert.equal(receipt.recorded, true); assert.equal(receipt.delivered, false);
    assert.equal(records.get(input.submissionId).service, input.service);
    assert.equal(records.get(input.submissionId).details, input.details);
    assert.equal(records.get(input.submissionId).sourcePage, input.page);
    assert.deepEqual(records.get(input.submissionId).firstVisit, input.firstVisit);
    await POST(request({ ...input, details: 'A retry must not overwrite' }));
    assert.equal(records.size, 1); assert.equal(records.get(input.submissionId).details, input.details);
    assert.equal(sends, 0);
  } finally {
    global.fetch = oldFetch;
    if (oldKey === undefined) delete process.env.RESEND_API_KEY; else process.env.RESEND_API_KEY = oldKey;
  }
});

test('repair release selects consistent article, project, sitemap and estimate destinations', () => {
  const previous = process.env.REPAIR_LIBRARY_PREVIEW;
  try {
    for (const preview of [false, true]) {
      process.env.REPAIR_LIBRARY_PREVIEW = preview ? '1' : '';
      const load = loader();
      const { repairClusters, repairGuides, repairProjects } = load('src/lib/repair-library/catalog.ts');
      const { fieldNotes } = load('src/lib/repair-library/field-notes.ts');
      const { openingGuideDetails } = load('src/lib/repair-library/opening-guides.ts');
      const { getPost } = load('src/lib/blog.ts');
      const { getMoneyPage } = load('src/lib/money-pages.ts');
      const { validEstimateService } = load('src/lib/estimate-services.ts');
      const urls = new Set(load('src/app/sitemap.ts').default().map(entry => new URL(entry.url).pathname));
      const allGuideSlugs = new Set(repairClusters.flatMap(cluster => cluster.guides.map(guide => guide.slug)));
      for (const slug of [...Object.keys(fieldNotes), ...Object.keys(openingGuideDetails)]) assert.ok(allGuideSlugs.has(slug), slug);
      if (preview) {
        assert.equal(repairProjects.length, 30);
        assert.equal(repairGuides.length, 120);
      }
      const { longTailGroups } = load('src/lib/repair-library/long-tail/index.ts');
      const newGuides = longTailGroups.flatMap(group => group.guides);
      assert.equal(new Set(newGuides.map(guide => guide.slug)).size, 50);
      for (const guide of newGuides) {
        const post = getPost(guide.slug);
        assert.ok(getMoneyPage(guide.project), guide.project);
        assert.equal(urls.has('/blog/' + guide.slug), Boolean(post));
        if (preview) assert.ok(post?.relatedPages.includes(guide.project), guide.slug);
      }
      for (const cluster of repairClusters) {
        const released = Boolean(getMoneyPage(cluster.projects[0].slug));
        for (const project of cluster.projects) {
          const page = getMoneyPage(project.slug);
          assert.equal(Boolean(page), released);
          assert.equal(urls.has('/painting/' + project.slug), released);
          if (page) {
            assert.ok(validEstimateService(page.intakeService), page.slug);
            for (const slug of page.relatedPages) assert.ok(getMoneyPage(slug), slug);
          }
        }
        for (const guide of cluster.guides) {
          const visible = released || Object.hasOwn(openingGuideDetails, guide.slug);
          const post = getPost(guide.slug);
          assert.equal(Boolean(post), visible);
          assert.equal(urls.has('/blog/' + guide.slug), visible);
          if (post) {
            assert.ok(post.cover.photoId, guide.slug);
            for (const slug of post.relatedPages) assert.ok(getMoneyPage(slug), slug);
            assert.equal(post.relatedPages[0], Object.hasOwn(openingGuideDetails, guide.slug) ? cluster.parent : guide.project);
          }
        }
      }
    }
  } finally {
    if (previous === undefined) delete process.env.REPAIR_LIBRARY_PREVIEW;
    else process.env.REPAIR_LIBRARY_PREVIEW = previous;
  }
});

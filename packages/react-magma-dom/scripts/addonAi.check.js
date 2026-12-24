const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');

const { build, collectPublicApi, resolveCatalog } = require('./generate-skill');
const { loadDiscoveryCards } = require('./loadDiscoveryCards');

function loadAddonDiscovery(root) {
  return loadDiscoveryCards(path.join(root, 'ai-src/discovery'), {
    specsDir: path.resolve(root, '../../openspec/specs'),
    package: path.basename(root),
  });
}

for (const [folder, cards, declaration] of [
  [
    'charts',
    ['CarbonChart', 'ChartTable'],
    '@react-magma/charts/dist/components/CarbonChart/CarbonChart.d.ts',
  ],
  [
    'dropzone',
    ['Dropzone'],
    '@react-magma/dropzone/dist/src/components/dropzone/Dropzone.d.ts',
  ],
]) {
  test(`${folder} main-spec discovery covers the same public groups without cards`, () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'magma-addon-specs-'));
    const root = path.resolve(__dirname, '../../', folder);
    const specsDir = path.join(dir, 'openspec/specs');

    try {
      for (const [index, card] of cards.entries()) {
        const target = path.join(specsDir, card, 'spec.md');
        const body = `\n**Category:** Add-on packages\n**Order:** ${index + 1}\n**Purpose:** A temporary add-on fixture\n\n### Search terms\n\n- fixture\n`;

        fs.mkdirSync(path.dirname(target), { recursive: true });
        fs.writeFileSync(
          target,
          `# Specification\n\n## Requirements\n\n## Discovery\n\n**Component:** ${card}\n**Package:** ${folder}\n${body}`
        );
      }
      const migrated = loadDiscoveryCards(path.join(dir, 'missing-cards'), {
        specsDir,
        package: folder,
      });

      assert.deepEqual(Object.keys(migrated['Add-on packages']), cards);
      assert.deepEqual(
        resolveCatalog(migrated, collectPublicApi(root)).problems,
        []
      );
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  test(`${folder} cards live in the DOM guide and link to installed add-on declarations`, () => {
    const { files, problems } = build();
    const root = path.resolve(__dirname, '../../', folder);
    const pkg = require(path.join(root, 'package.json'));

    assert.deepEqual(problems, []);
    for (const card of cards) {
      const content = files[`components/${card}.md`];

      assert.ok(content, `${card}: missing central card`);
      assert.ok(content.includes(`${pkg.name}@${pkg.version}`));
      assert.ok(files['categories/add-on-packages.md'].includes(card));
    }
    assert.ok(
      Object.values(files).some(content =>
        content.includes(`../../../${declaration}`)
      )
    );
    assert.doesNotMatch(files['SKILL.md'], /package's `ai\/SKILL\.md`/);
    if (folder === 'charts') {
      assert.doesNotMatch(
        files['components/ChartTable.md'],
        /import \{ ChartTable \}/
      );
      assert.match(files['components/ChartTable.md'], /ChartDataTable/);
      assert.match(
        files['components/CarbonChart.md'],
        /from '@react-magma\/charts'/
      );
    } else {
      assert.match(
        files['components/Dropzone.md'],
        /from '@react-magma\/dropzone'/
      );
      assert.match(files['components/Dropzone.md'], /FileIcon/);
    }
  });

  test(`${folder} discovery cards still reject missing coverage, duplicates and unknown references`, () => {
    const root = path.resolve(__dirname, '../../', folder);
    const api = collectPublicApi(root);
    const catalog = loadAddonDiscovery(root);
    const category = Object.keys(catalog)[0];
    const missing = structuredClone(catalog);

    delete missing[category][cards[0]];
    assert.match(
      resolveCatalog(missing, api).problems.join('\n'),
      /missing entry/
    );
    const invalid = structuredClone(catalog);

    invalid[category][cards[0]].includes = [cards[0]];
    invalid[category][cards[0]].useInstead = { unknown: 'Missing' };
    const errors = resolveCatalog(invalid, api).problems.join('\n');

    assert.match(errors, /listed more than once/);
    assert.match(errors, /unknown component "Missing"/);
  });
}

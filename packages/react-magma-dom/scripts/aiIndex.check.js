const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const ts = require('typescript');

const { build, check, write, resolveCatalog } = require('./generate-skill');
const {
  loadDiscoveryCards,
  parseDiscoveryCard,
} = require('./loadDiscoveryCards');

const ROOT = path.resolve(__dirname, '..');
const DISCOVERY_OPTIONS = {
  specsDir: path.resolve(ROOT, '../../openspec/specs'),
  package: 'react-magma-dom',
};

function withGenerationFixture(run, sourceRoot = ROOT) {
  const dir = fs.realpathSync(
    fs.mkdtempSync(path.join(os.tmpdir(), 'magma-ai-clean-'))
  );
  const pkg = path.join(dir, 'packages/react-magma-dom');

  try {
    fs.mkdirSync(path.join(pkg, 'scripts'), { recursive: true });
    fs.copyFileSync(
      path.resolve(sourceRoot, '../../tsconfig.json'),
      path.join(dir, 'tsconfig.json')
    );
    fs.symlinkSync(
      path.resolve(sourceRoot, '../../node_modules'),
      path.join(dir, 'node_modules'),
      'dir'
    );
    for (const name of ['src', 'ai-src']) {
      fs.cpSync(path.join(sourceRoot, name), path.join(pkg, name), {
        recursive: true,
      });
    }
    for (const name of ['tsconfig.json', 'package.json']) {
      fs.copyFileSync(path.join(sourceRoot, name), path.join(pkg, name));
    }
    if (fs.existsSync(path.join(sourceRoot, 'node_modules'))) {
      fs.symlinkSync(
        path.join(sourceRoot, 'node_modules'),
        path.join(pkg, 'node_modules'),
        'dir'
      );
    }
    for (const folder of ['charts', 'dropzone']) {
      const source = path.resolve(sourceRoot, '..', folder);
      const target = path.join(dir, 'packages', folder);

      fs.mkdirSync(target, { recursive: true });
      for (const name of ['src', 'ai-src']) {
        if (name === 'ai-src' && !fs.existsSync(path.join(source, name)))
          continue;

        fs.cpSync(path.join(source, name), path.join(target, name), {
          recursive: true,
        });
      }
      for (const name of ['tsconfig.json', 'package.json']) {
        fs.copyFileSync(path.join(source, name), path.join(target, name));
      }
      if (fs.existsSync(path.join(source, 'node_modules'))) {
        fs.symlinkSync(
          path.join(source, 'node_modules'),
          path.join(target, 'node_modules'),
          'dir'
        );
      }
    }
    for (const name of ['generate-skill.js', 'loadDiscoveryCards.js']) {
      fs.copyFileSync(
        path.join(sourceRoot, 'scripts', name),
        path.join(pkg, 'scripts', name)
      );
    }
    const specsDir = path.resolve(sourceRoot, '../../openspec/specs');

    if (fs.existsSync(specsDir)) {
      fs.cpSync(specsDir, path.join(dir, 'openspec/specs'), {
        recursive: true,
      });
    }
    const fixture = require(path.join(pkg, 'scripts/generate-skill'));

    return run({ dir, pkg, fixture });
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

function migrateFixtureCard(dir, folder, id, capability) {
  const card = path.join(
    dir,
    'packages',
    folder,
    'ai-src/discovery',
    `${id}.md`
  );
  const target = path.join(dir, 'openspec/specs', capability, 'spec.md');

  if (fs.existsSync(card)) {
    const body = fs
      .readFileSync(card, 'utf8')
      .replace(/^# [^\n]+\n/, '')
      .replace(/^## /gm, '### ');

    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(
      target,
      `# ${id} Specification\n\n## Purpose\nA temporary specification used to check discovery source migration.\n\n## Requirements\n\n## Discovery\n\n**Component:** ${id}\n**Package:** ${folder}\n${body}`
    );
    fs.unlinkSync(card);
  }
  assert.ok(fs.existsSync(target));

  return target;
}

test('fixture startup supports migrated add-ons without ai-src directories', () => {
  withGenerationFixture(({ dir, pkg, fixture }) => {
    const expected = fixture.build();

    assert.deepEqual(expected.problems, []);
    for (const [folder, id, capability] of [
      ['charts', 'CarbonChart', 'carbon-chart'],
      ['charts', 'ChartTable', 'chart-table'],
      ['dropzone', 'Dropzone', 'dropzone'],
    ]) {
      migrateFixtureCard(dir, folder, id, capability);
    }
    for (const folder of ['charts', 'dropzone']) {
      fs.rmSync(path.join(dir, 'packages', folder, 'ai-src'), {
        recursive: true,
        force: true,
      });
    }
    const migrated = fixture.build();

    assert.deepEqual(migrated.problems, []);
    assert.deepEqual(migrated.files, expected.files);

    // Copy from the already migrated checkout, so absence is tested at startup.
    withGenerationFixture(({ fixture: clean }) => {
      const result = clean.build();

      assert.deepEqual(result.problems, []);
      assert.deepEqual(result.files, expected.files);
    }, pkg);
  });
});

test('discovery card diagnostics use repository-relative forward-slash paths', () => {
  withGenerationFixture(({ dir, pkg }) => {
    const { loadDiscoveryCards: load } = require(
      path.join(pkg, 'scripts/loadDiscoveryCards')
    );
    const cards = path.join(pkg, 'ai-src/discovery');
    const card = path.join(cards, 'Button.md');

    fs.writeFileSync(
      card,
      '# Button\n\n**Category:** Actions\n**Order:** 10\n**Purpose:** \n\n## Search terms\n\n- button\n'
    );
    assert.throws(() => load(cards), {
      message:
        'packages/react-magma-dom/ai-src/discovery/Button.md: Purpose cannot be empty',
    });
  });
});

test('discovery spec diagnostics use repository-relative forward-slash paths', () => {
  withGenerationFixture(({ dir, pkg }) => {
    const { loadDiscoveryCards: load } = require(
      path.join(pkg, 'scripts/loadDiscoveryCards')
    );
    const cards = path.join(pkg, 'ai-src/discovery');
    const specsDir = path.join(dir, 'openspec/specs');
    const spec = path.join(specsDir, 'invalid-discovery/spec.md');

    fs.mkdirSync(path.dirname(spec), { recursive: true });
    fs.writeFileSync(
      spec,
      '# Specification\n\n## Requirements\n\n## Discovery\n\n**Component:** Button\n**Package:** invalid\n'
    );
    assert.throws(() => load(cards, { specsDir, package: 'react-magma-dom' }), {
      message:
        'openspec/specs/invalid-discovery/spec.md: unknown Package invalid',
    });
  });
});

function withDiscoverySources(run) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'magma-spec-discovery-'));
  const specsDir = path.join(dir, 'openspec/specs');

  for (const pkg of ['react-magma-dom', 'charts', 'dropzone']) {
    fs.mkdirSync(path.join(dir, 'packages', pkg, 'ai-src/discovery'), {
      recursive: true,
    });
  }
  const card = (id, order = 10) =>
    `# ${id}\n\n**Category:** Actions\n**Order:** ${order}\n**Purpose:** An action\n\n## Search terms\n\n- action\n`;
  const spec = (id, pkg = 'react-magma-dom', content = card(id)) =>
    `# Specification\n\n## Purpose\nAn independently agreed description of this component's behavior.\n\n## Requirements\n\n## Discovery\n\n**Component:** ${id}\n**Package:** ${pkg}\n${content.replace(/^# [^\n]+\n/, '').replace(/^## /gm, '### ')}`;
  const addSpec = (name, content) => {
    const file = path.join(specsDir, name, 'spec.md');

    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, content);

    return file;
  };
  const addCard = (id, order = 10, pkg = 'react-magma-dom') => {
    const target = path.join(dir, 'packages', pkg, 'ai-src/discovery');

    fs.mkdirSync(target, { recursive: true });
    fs.writeFileSync(path.join(target, `${id}.md`), card(id, order));
  };
  const load = (pkg = 'react-magma-dom') =>
    loadDiscoveryCards(path.join(dir, 'packages', pkg, 'ai-src/discovery'), {
      specsDir,
      package: pkg,
    });

  try {
    return run({ dir, card, spec, addSpec, addCard, load });
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

test('spec discovery supplies a card alone and sorts it with remaining cards', () => {
  withDiscoverySources(({ spec, addSpec, addCard, load }) => {
    addSpec('button', spec('Button'));
    assert.deepEqual(load(), {
      Actions: { Button: { purpose: 'An action', keywords: ['action'] } },
    });
    addCard('IconButton', 15);
    assert.deepEqual(Object.keys(load().Actions), ['Button', 'IconButton']);
    addSpec('unrelated', '# Unrelated\n\n## Requirements\n');
    assert.deepEqual(Object.keys(load().Actions), ['Button', 'IconButton']);
  });
});

test('spec discovery validates identity fields and reports the actual spec path', () => {
  withDiscoverySources(({ spec, addSpec, load }) => {
    const valid = spec('Button');

    for (const [from, to, field] of [
      ['**Component:** Button', '', 'Component'],
      ['**Component:** Button', '**Component:** ', 'Component'],
      ['**Component:** Button', '**Component:** ../Button', 'Component'],
      [
        '**Component:** Button',
        '**Component:** Button\n**Component:** Button',
        'Component',
      ],
      ['**Package:** react-magma-dom', '', 'Package'],
      ['**Package:** react-magma-dom', '**Package:** ', 'Package'],
      ['**Package:** react-magma-dom', '**Package:** unknown', 'Package'],
      [
        '**Package:** react-magma-dom',
        '**Package:** react-magma-dom\n**Package:** charts',
        'Package',
      ],
      ['**Order:** 10', '**Order:** nope', 'Order'],
      ['- action', '-    ', 'Search terms'],
    ]) {
      addSpec('button', valid.replace(from, to));

      assert.throws(load, error => {
        assert.ok(
          error.message.includes('openspec/specs/button/spec.md'),
          error.message
        );
        assert.match(error.message, new RegExp(field));

        return true;
      });
    }
    addSpec('button', `${valid}\n## Discovery\n`);

    assert.throws(
      load,
      error =>
        error.message.includes('openspec/specs/button/spec.md') &&
        /duplicate.*Discovery/i.test(error.message)
    );
  });
});

test('spec discovery rejects duplicate ownership from cards or another spec', () => {
  withDiscoverySources(({ spec, addSpec, addCard, load, dir }) => {
    addSpec('button', spec('Button'));

    addCard('Button');
    assert.throws(
      load,
      error =>
        error.message.includes('openspec/specs/button/spec.md') &&
        /Button.*(duplicate|both|more than once)/i.test(error.message)
    );
    fs.unlinkSync(
      path.join(dir, 'packages/react-magma-dom/ai-src/discovery/Button.md')
    );
    addSpec('second-button', spec('Button'));
    assert.throws(load, /Button.*(duplicate|both|more than once)/i);
  });
});

test('spec discovery keeps Order uniqueness package-local across both sources', () => {
  withDiscoverySources(({ spec, addSpec, addCard, load }) => {
    addSpec('button', spec('Button'));
    addSpec('carbon-chart', spec('CarbonChart', 'charts'));
    addSpec('dropzone', spec('Dropzone', 'dropzone'));
    assert.deepEqual(Object.keys(load().Actions), ['Button']);
    assert.deepEqual(Object.keys(load('charts').Actions), ['CarbonChart']);
    assert.deepEqual(Object.keys(load('dropzone').Actions), ['Dropzone']);
    addCard('IconButton');
    assert.throws(load, /Order 10 duplicates/);
  });
});

test('spec discovery retains Includes coverage and rejects unknown public folders', () => {
  withDiscoverySources(({ card, spec, addSpec, addCard, load }) => {
    const api = {
      components: {
        SkipLink: ['SkipLink'],
        SkipLinkContent: ['SkipLinkContent'],
      },
    };

    addSpec(
      'skip-link',
      spec(
        'SkipLink',
        'react-magma-dom',
        `${card('SkipLink')}\n## Includes\n\n- SkipLinkContent\n`
      )
    );
    assert.deepEqual(resolveCatalog(load(), api).problems, []);
    addCard('SkipLinkContent', 20);
    assert.match(
      resolveCatalog(load(), api).problems.join('\n'),
      /SkipLinkContent.*listed more than once/
    );
    addSpec('unknown', spec('Unknown', 'react-magma-dom', card('Unknown', 30)));
    assert.match(
      resolveCatalog(load(), api).problems.join('\n'),
      /Unknown.*no public value exports/
    );
  });
});

test('spec discovery recognizes headings and identity fields only outside fences', () => {
  withDiscoverySources(({ spec, addSpec, load }) => {
    const content = `${spec('Button')}\n### Guidance\n\n\`\`\`\`md\n## Discovery\n**Package:** fake\n### Example\n\`\`\`\n## Still fenced\n\`\`\`\`\n\n### Example\n\n~~~text\n## Example heading\n~~~\n\n## Notes\nThis section is not discovery metadata.\n`;

    addSpec(
      'button',
      `# Specification\n\n\`\`\`md\n## Discovery\n\`\`\`\n${content}`
    );
    assert.equal(
      load().Actions.Button.example,
      '~~~text\n## Example heading\n~~~'
    );
    assert.match(
      load().Actions.Button.guidance,
      /## Discovery\n\*\*Package:\*\* fake/
    );
    assert.doesNotMatch(JSON.stringify(load()), /not discovery metadata/);
  });
});

test('packaged guidance retains consent before installing an add-on', () => {
  const { files } = build();

  assert.match(
    files['SKILL.md'],
    /propose installing a compatible version and ask first/
  );
});

test('packaged guidance retains the implementation fallback after declarations', () => {
  const { files } = build();

  assert.match(
    files['SKILL.md'],
    /If API or behavior remains unclear after checking declarations, inspect the installed implementation/
  );
});

test('guidance uses declarations without promising complete defaults or examples', () => {
  const { files } = build();

  assert.match(files['SKILL.md'], /example where provided/);
  assert.match(files['SKILL.md'], /declarations and JSDoc/);
  assert.doesNotMatch(files['SKILL.md'], /linked API reference|generated API/);
  assert.doesNotMatch(Object.keys(files).join('\n'), /^api\//m);
  assert.doesNotMatch(Object.values(files).join('\n'), /\]\([^)]*api\//);
});

test('discovery sources preserve the complete public component catalog', () => {
  const { files, problems } = build();
  const catalog = loadDiscoveryCards(undefined, DISCOVERY_OPTIONS);
  const componentNames = Object.values(catalog)
    .flatMap(entries => Object.keys(entries))
    .sort();

  assert.deepEqual(problems, []);
  assert.deepEqual(
    Object.keys(files)
      .filter(file => file.startsWith('components/'))
      .filter(file => files[file].includes('Package: `react-magma-dom@'))
      .map(file => path.basename(file, '.md'))
      .sort(),
    componentNames
  );
  assert.equal(
    Object.keys(files).some(file => file.startsWith('api/')),
    false
  );
  assert.match(files['components/Button.md'], /import \{ Button \}/);
  assert.match(files['components/Button.md'], /navigation → \[Hyperlink\]/);
  assert.match(
    files['components/SkipLink.md'],
    /Public value exports: `SkipLink`, `SkipLinkContent`/
  );
  assert.doesNotMatch(
    files['components/Typography.md'],
    /import \{ Typography \}/
  );
  assert.doesNotMatch(
    Object.values(files).join('\n'),
    /\/Users\/|\/private\/tmp\//
  );
});

test('search terms reject whitespace-only entries, including mixed lists', () => {
  for (const terms of ['-    ', '- valid\n-    ', '- \t ']) {
    assert.throws(
      () =>
        parseDiscoveryCard(
          `# Input\n\n**Category:** Forms\n**Order:** 10\n**Purpose:** A field\n\n## Search terms\n\n${terms}\n`,
          'Input.md'
        ),
      /Input\.md: Search terms.*empty/
    );
  }
});

test('Order places a new component between existing entries', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'magma-ai-order-'));

  try {
    for (const [name, category, order] of [
      ['Button', 'Actions', 10],
      ['IconButton', 'Actions', 15],
      ['Input', 'Forms', 20],
    ]) {
      fs.writeFileSync(
        path.join(dir, `${name}.md`),
        `# ${name}\n\n**Category:** ${category}\n**Order:** ${order}\n**Purpose:** Example\n\n## Search terms\n\n- example\n`
      );
    }

    assert.deepEqual(Object.keys(loadDiscoveryCards(dir)), [
      'Actions',
      'Forms',
    ]);
    assert.deepEqual(Object.keys(loadDiscoveryCards(dir).Actions), [
      'Button',
      'IconButton',
    ]);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('malformed discovery cards fail before publishing guidance', () => {
  assert.throws(
    () =>
      parseDiscoveryCard(
        '# Other\n\n**Category:** Forms\n\n**Purpose:** A field\n',
        'Input.md'
      ),
    /title must match/
  );
  assert.throws(
    () =>
      parseDiscoveryCard(
        '# Input\n\n**Order:** 10\n\n**Purpose:** A field\n',
        'Input.md'
      ),
    /Category/
  );
  assert.throws(
    () =>
      parseDiscoveryCard(
        '# Input\n\n**Category:** Forms\n**Order:** 10\n**Purpose:** \n\n## Search terms\n\n- input\n',
        'Input.md'
      ),
    /Purpose/
  );
  assert.throws(
    () =>
      parseDiscoveryCard(
        '# Input\n\n**Category:** \n**Order:** 10\n**Purpose:** A field\n\n## Search terms\n\n- input\n',
        'Input.md'
      ),
    /Category/
  );
  assert.throws(
    () =>
      parseDiscoveryCard(
        '# Input\n\n**Category:** Forms\n**Order:** no\n**Purpose:** A field\n\n## Search terms\n\n- input\n',
        'Input.md'
      ),
    /Order/
  );
  assert.throws(
    () =>
      parseDiscoveryCard(
        '# Input\n\n**Category:** Froms\n**Order:** 10\n**Purpose:** A field\n\n## Search terms\n\n- input\n',
        'Input.md'
      ),
    /unknown Category.*Froms/
  );
  assert.throws(
    () =>
      parseDiscoveryCard(
        '# Input\n\n**Category:** Forms\n**Order:** 10\n**Purpose:** A field\n',
        'Input.md'
      ),
    /Search terms/
  );
  assert.throws(
    () =>
      parseDiscoveryCard(
        '# Input\n\n**Category:** Forms\n**Order:** 10\n**Purpose:** A field\n\n## Search terms\n\n- input\n\n## Use instead\n\n- date → DatePicker\n- date → NativeSelect\n',
        'Input.md'
      ),
    /duplicate Use instead need/
  );

  const internal = parseDiscoveryCard(
    '# Input\n\n**Category:** Forms\n**Order:** 10\n**Purpose:** A field\n\n## Search terms\n\n- input\n\n## Internal rationale\n\nDo not publish this.\n',
    'Input.md'
  );

  assert.equal(internal.purpose, 'A field');
  assert.doesNotMatch(JSON.stringify(internal), /Do not publish/);
});

test('duplicate ordering fails instead of silently changing navigation', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'magma-ai-discovery-'));

  try {
    for (const name of ['Button', 'IconButton']) {
      fs.writeFileSync(
        path.join(dir, `${name}.md`),
        `# ${name}\n\n**Category:** Actions\n**Order:** 10\n**Purpose:** An action\n\n## Search terms\n\n- button\n`
      );
    }

    assert.throws(() => loadDiscoveryCards(dir), /Order 10 duplicates/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('catalog validation rejects duplicate coverage, missing public folders and unknown alternatives', () => {
  const api = {
    components: { Button: ['Button'], IconButton: ['IconButton'] },
    core: [],
  };
  const duplicate = resolveCatalog(
    {
      Actions: {
        Button: {
          purpose: 'Action',
          keywords: ['button'],
          includes: ['Button'],
          useInstead: { unknown: 'Missing' },
        },
      },
    },
    api
  );

  assert.match(duplicate.problems.join('\n'), /listed more than once/);
  assert.match(duplicate.problems.join('\n'), /unknown component "Missing"/);
  assert.match(duplicate.problems.join('\n'), /missing entry.*IconButton/);
});

test('discovery examples type-check against this package source', () => {
  const catalog = loadDiscoveryCards(undefined, DISCOVERY_OPTIONS);
  const virtualFiles = new Map();

  Object.values(catalog).forEach(entries => {
    Object.entries(entries).forEach(([name, entry]) => {
      if (!entry.example) return;

      const code = entry.example.match(/^```tsx\n([\s\S]*?)\n```$/);

      assert.ok(code, `${name} example must be one TSX code fence`);
      virtualFiles.set(
        path.join(ROOT, 'src/__ai_examples__', `${name}.tsx`),
        code[1]
      );
    });
  });

  assert.ok(virtualFiles.size >= 5);

  const configPath = path.join(ROOT, 'tsconfig.json');
  const { config } = ts.readConfigFile(configPath, ts.sys.readFile);
  const { options } = ts.parseJsonConfigFileContent(config, ts.sys, ROOT);

  options.baseUrl = ROOT;
  options.paths = { ...options.paths, 'react-magma-dom': ['./src/index.ts'] };

  const host = ts.createCompilerHost(options);
  const readFile = host.readFile.bind(host);
  const fileExists = host.fileExists.bind(host);
  const getSourceFile = host.getSourceFile.bind(host);

  host.readFile = file => virtualFiles.get(file) || readFile(file);
  host.fileExists = file => virtualFiles.has(file) || fileExists(file);
  host.getSourceFile = (
    file,
    languageVersion,
    onError,
    shouldCreateNewSourceFile
  ) =>
    virtualFiles.has(file)
      ? ts.createSourceFile(
          file,
          virtualFiles.get(file),
          languageVersion,
          true,
          ts.ScriptKind.TSX
        )
      : getSourceFile(
          file,
          languageVersion,
          onError,
          shouldCreateNewSourceFile
        );

  const program = ts.createProgram(
    [...virtualFiles.keys(), path.join(ROOT, 'src/index.ts')],
    { ...options, noEmit: true },
    host
  );
  const errors = ts
    .getPreEmitDiagnostics(program)
    .filter(
      diagnostic =>
        diagnostic.file && virtualFiles.has(diagnostic.file.fileName)
    )
    .map(
      diagnostic =>
        `${path.basename(diagnostic.file.fileName)}: ${ts.flattenDiagnosticMessageText(diagnostic.messageText, ' ')}`
    );

  assert.deepEqual(errors, []);
});
test('simple, split and grouped entries link directly to declaration files', () => {
  const { files } = build();

  for (const [card, declaration] of [
    ['Button', 'Button/index.d.ts'],
    ['Modal', 'Modal/index.d.ts'],
    ['Modal', 'Modal/Modal.d.ts'],
    ['SkipLink', 'SkipLinkContent/index.d.ts'],
    ['Typography', 'Typography/index.d.ts'],
  ]) {
    assert.ok(
      files[`components/${card}.md`].includes(
        `../../dist/components/${declaration}`
      ),
      `${card}: missing ${declaration}`
    );
  }
  assert.match(
    files['categories/actions.md'],
    /\.\.\/\.\.\/dist\/components\/Button\/index\.d\.ts/
  );
});

test('writing guidance removes stale API files and check detects them', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'magma-ai-output-'));

  try {
    const { files } = build();

    fs.mkdirSync(path.join(dir, 'api'));
    fs.writeFileSync(path.join(dir, 'api/Button.md'), '# Obsolete API');
    assert.ok(
      check(files, dir).some(problem => /stale generated file/.test(problem))
    );
    write(files, dir);
    assert.equal(fs.existsSync(path.join(dir, 'api/Button.md')), false);
    assert.equal(fs.existsSync(path.join(dir, 'api')), false);
    assert.deepEqual(check(files, dir), []);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('mixed discovery generation preserves output without dist or TypeDoc metadata', () => {
  withGenerationFixture(({ dir, pkg, fixture }) => {
    const result = fixture.build();

    assert.deepEqual(result.problems, []);
    assert.ok(result.files['components/Button.md']);
    assert.equal(fs.existsSync(path.join(pkg, 'dist')), false);

    // Active and archived deltas are never discovery sources.
    for (const change of ['active', 'archive/old-change']) {
      const delta = path.join(dir, 'openspec/changes', change, 'specs/broken');

      fs.mkdirSync(delta, { recursive: true });
      fs.writeFileSync(
        path.join(delta, 'spec.md'),
        '## Discovery\n**Package:** invalid\n'
      );
    }
    let tabsSpec;

    for (const [folder, id, capability] of [
      ['react-magma-dom', 'Tabs', 'tabs'],
      ['react-magma-dom', 'SkipLink', 'skip-link'],
      ['charts', 'CarbonChart', 'carbon-chart'],
      ['charts', 'ChartTable', 'chart-table'],
      ['dropzone', 'Dropzone', 'dropzone'],
    ]) {
      const target = migrateFixtureCard(dir, folder, id, capability);

      if (id === 'Tabs') tabsSpec = target;
    }
    // Git does not retain an empty discovery directory after its last card moves.
    const chartsCards = path.join(dir, 'packages/charts/ai-src/discovery');

    if (fs.existsSync(chartsCards)) fs.rmdirSync(chartsCards);
    const migrated = fixture.build();

    assert.deepEqual(migrated.problems, []);
    assert.deepEqual(migrated.files, result.files);
    fixture.write(migrated.files);
    const validSpec = fs.readFileSync(tabsSpec, 'utf8');

    fs.writeFileSync(
      tabsSpec,
      validSpec.replace('**Package:** react-magma-dom', '**Package:** invalid')
    );
    const rejected = spawnSync(
      process.execPath,
      [path.join(pkg, 'scripts/generate-skill.js')],
      { encoding: 'utf8' }
    );

    assert.equal(rejected.status, 1, rejected.stderr);
    assert.ok(
      rejected.stderr.includes('openspec/specs/tabs/spec.md'),
      rejected.stderr
    );
    assert.match(rejected.stderr, /unknown Package invalid/);
    assert.deepEqual(fixture.check(migrated.files), []);
    fs.writeFileSync(tabsSpec, validSpec.split('## Discovery')[0]);
    assert.match(
      fixture.build().problems.join('\n'),
      /react-magma-dom.*Tabs.*(card|Discovery)/
    );
  });
});

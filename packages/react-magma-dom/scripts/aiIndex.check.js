const assert = require('node:assert/strict');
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

test('discovery cards preserve the complete public component catalog', () => {
  const { files, problems } = build();
  const catalog = loadDiscoveryCards();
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

test('discovery card examples type-check against this package source', () => {
  const catalog = loadDiscoveryCards();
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

test('AI generation does not need dist or TypeDoc metadata', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'magma-ai-clean-'));
  const pkg = path.join(dir, 'packages/react-magma-dom');

  try {
    fs.mkdirSync(path.join(pkg, 'scripts'), { recursive: true });
    fs.copyFileSync(
      path.resolve(ROOT, '../../tsconfig.json'),
      path.join(dir, 'tsconfig.json')
    );
    fs.symlinkSync(
      path.resolve(ROOT, '../../node_modules'),
      path.join(dir, 'node_modules'),
      'dir'
    );
    for (const name of ['src', 'ai-src']) {
      fs.cpSync(path.join(ROOT, name), path.join(pkg, name), {
        recursive: true,
      });
    }
    for (const name of ['tsconfig.json', 'package.json']) {
      fs.copyFileSync(path.join(ROOT, name), path.join(pkg, name));
    }
    for (const folder of ['charts', 'dropzone']) {
      const source = path.resolve(ROOT, '..', folder);
      const target = path.join(dir, 'packages', folder);

      fs.mkdirSync(target, { recursive: true });
      for (const name of ['src', 'ai-src']) {
        fs.cpSync(path.join(source, name), path.join(target, name), {
          recursive: true,
        });
      }
      for (const name of ['tsconfig.json', 'package.json']) {
        fs.copyFileSync(path.join(source, name), path.join(target, name));
      }
    }
    for (const name of ['generate-skill.js', 'loadDiscoveryCards.js']) {
      fs.copyFileSync(
        path.join(__dirname, name),
        path.join(pkg, 'scripts', name)
      );
    }
    const result = require(path.join(pkg, 'scripts/generate-skill')).build();

    assert.deepEqual(result.problems, []);
    assert.ok(result.files['components/Button.md']);
    assert.equal(fs.existsSync(path.join(pkg, 'dist')), false);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

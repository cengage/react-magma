/**
 * Builds the AI agent skill shipped as `react-magma-dom/ai/`.
 *
 * Inputs:
 *   - public exports of src/index.ts (resolved with the TypeScript compiler)
 *   - hand-written ai-src/contracts/*.md, ai-src/skill-template.md,
 *     ai-src/*.md
 *
 * Usage:
 *   npm run generate-ai                 write semantic navigation to ai/
 *   node scripts/generate-skill.js --check  verify generated files without writing
 */
const fs = require('fs');
const path = require('path');
const ts = require('typescript');

const { loadContracts } = require('./loadAiContracts');

const PKG_ROOT = path.resolve(__dirname, '..');
const SRC_DIR = path.join(PKG_ROOT, 'src');
const SRC_INDEX = path.join(SRC_DIR, 'index.ts');
const AI_SRC_DIR = path.join(PKG_ROOT, 'ai-src');
const OUT_DIR = path.join(PKG_ROOT, 'ai');

const isValue = symbol => Boolean(symbol.flags & ts.SymbolFlags.Value);

/**
 * Returns every value export of src/index.ts, grouped by component folder.
 * Type-only exports are skipped: agents find them in .d.ts files.
 */
function collectPublicApi() {
  const configPath = path.join(PKG_ROOT, 'tsconfig.json');
  const { config } = ts.readConfigFile(configPath, ts.sys.readFile);
  const { options } = ts.parseJsonConfigFileContent(config, ts.sys, PKG_ROOT);
  const program = ts.createProgram([SRC_INDEX], { ...options, noEmit: true });
  const checker = program.getTypeChecker();
  const moduleSymbol = checker.getSymbolAtLocation(
    program.getSourceFile(SRC_INDEX)
  );

  const components = {};
  const declarations = {};
  const core = [];

  checker.getExportsOfModule(moduleSymbol).forEach(exported => {
    const symbol =
      exported.flags & ts.SymbolFlags.Alias
        ? checker.getAliasedSymbol(exported)
        : exported;

    if (!isValue(symbol)) {
      return;
    }

    const name = exported.getName();
    const declaration = (symbol.declarations || [])[0];
    const fileName = declaration
      ? path.relative(SRC_DIR, declaration.getSourceFile().fileName)
      : '';
    const folder = fileName.match(/^components\/([^/]+)\//);

    if (folder) {
      (components[folder[1]] = components[folder[1]] || []).push(name);
      const targets = (declarations[folder[1]] ||= new Set());

      // Link the component module and the files behind its public value exports.
      // Do not inspect or reproduce their prop/type definitions.
      if (
        ['index.ts', 'index.tsx'].some(file =>
          fs.existsSync(path.join(SRC_DIR, 'components', folder[1], file))
        )
      ) {
        targets.add(`dist/components/${folder[1]}/index.d.ts`);
      }
      targets.add(
        `dist/${fileName.replace(/\\/g, '/').replace(/\.[cm]?[jt]sx?$/, '.d.ts')}`
      );
    } else if (!name.startsWith('use')) {
      core.push(name);
    }
  });

  Object.values(components).forEach(names => names.sort());

  return { components, declarations, core: core.sort() };
}

function loadCatalog() {
  return loadContracts();
}

/**
 * Flattens the categorized catalog and validates it against the public API.
 */
function resolveCatalog(catalog, api) {
  const problems = [];
  const covered = new Set();
  const catalogFolders = new Map();
  const categories = [];

  Object.entries(catalog).forEach(([category, entries]) => {
    const items = Object.entries(entries).map(([folder, entry]) => {
      const folders = [folder, ...(entry.includes || [])];
      const exports = folders.flatMap(name => {
        if (catalogFolders.has(name)) {
          problems.push(
            `AI contracts: "${name}" is listed more than once (in "${category}" and "${catalogFolders.get(name)}")`
          );
        } else {
          catalogFolders.set(name, category);
        }

        if (!api.components[name]) {
          problems.push(
            `AI contracts: "${name}" has no public value exports in src/index.ts`
          );

          return [];
        }
        covered.add(name);

        return api.components[name];
      });

      if (!entry.purpose || !entry.keywords || !entry.keywords.length) {
        problems.push(`AI contract: "${folder}" needs purpose and keywords`);
      }

      Object.entries(entry.useInstead || {}).forEach(([need, component]) => {
        if (!api.components[component]) {
          problems.push(
            `AI contract: "${folder}" useInstead for "${need}" references unknown component "${component}"`
          );
        }
      });

      const declarations = [
        ...new Set(
          folders.flatMap(name => [...(api.declarations?.[name] || [])])
        ),
      ];

      return { folder, entry, exports, declarations };
    });

    categories.push({ category, items });
  });

  const missing = Object.keys(api.components)
    .filter(folder => !covered.has(folder))
    .sort();

  missing.forEach(folder => {
    problems.push(
      `AI contract: missing entry for exported component folder "${folder}"`
    );
  });

  if (missing.length) {
    categories.push({
      category: 'Uncategorized',
      items: missing.map(folder => ({
        folder,
        entry: {},
        exports: api.components[folder],
      })),
    });
  }

  return { categories, problems };
}

function fillTemplate(template, values) {
  return template.replace(/\{\{(\w+)\}\}/g, (match, key) => {
    if (!(key in values)) {
      throw new Error(`skill-template.md: unknown placeholder ${match}`);
    }

    return values[key];
  });
}

function buildCatalogFiles(categories, version) {
  const files = {};
  const route = [
    `# React Magma component index (${version})`,
    '',
    'Choose a category to discover components, or open a known component card directly.',
    '',
  ];

  categories.forEach(({ category, items }) => {
    const categoryPath = `categories/${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.md`;
    const lines = [
      `# ${category}`,
      '',
      'Open details only for the matching capabilities.',
      '',
    ];

    route.push(`- [${category}](${categoryPath}) (${items.length})`);
    items.forEach(({ folder, entry, exports, declarations = [] }) => {
      const detailPath = `components/${folder}.md`;
      const primaryExport = exports.includes(folder);
      const terms = entry.keywords?.join(', ');
      const links = declarations
        .map(file => `[${file.replace('dist/components/', '')}](../../${file})`)
        .join(', ');

      lines.push(
        `- [${folder}](../${detailPath})${primaryExport ? '' : ' (supporting API)'} — ${entry.purpose || 'Purpose not documented'}${terms ? ` (${terms})` : ''}. Declarations: ${links}`
      );
      const detail = [
        `# ${folder}`,
        '',
        `Package: \`react-magma-dom@${version}\``,
        '',
        entry.purpose || 'Purpose not documented',
        '',
      ];

      if (primaryExport) {
        detail.push(
          `Import: \`import { ${folder} } from 'react-magma-dom';\``,
          ''
        );
      } else {
        detail.push(
          'There is no public component export with this name. Use the related public exports below.',
          ''
        );
      }
      detail.push(
        `Public value exports: ${exports.map(name => `\`${name}\``).join(', ')}`,
        '',
        `Declarations: ${links}`,
        ''
      );
      if (entry.useInstead) {
        detail.push('## Choose instead', '');
        Object.entries(entry.useInstead).forEach(([need, target]) => {
          detail.push(`- ${need} → [${target}](${target}.md)`);
        });
        detail.push('');
      }
      if (entry.guidance) detail.push('## Usage', '', entry.guidance, '');
      if (entry.example) detail.push('## Example', '', entry.example, '');
      files[detailPath] = detail.join('\n');
    });
    files[categoryPath] = lines.join('\n') + '\n';
  });
  files['index.md'] = route.join('\n') + '\n';

  return files;
}

/**
 * Generates every file of the skill. Returns { files, problems } without
 * touching the disk so the result can be asserted in tests.
 */
function build() {
  const pkg = JSON.parse(
    fs.readFileSync(path.join(PKG_ROOT, 'package.json'), 'utf8')
  );
  const api = collectPublicApi();
  const { categories, problems } = resolveCatalog(loadCatalog(), api);
  const template = fs.readFileSync(
    path.join(AI_SRC_DIR, 'skill-template.md'),
    'utf8'
  );

  const files = {
    'SKILL.md': fillTemplate(template, {
      version: pkg.version,
      reactVersion: pkg.peerDependencies.react,
      core: api.core.map(name => `\`${name}\``).join(', '),
    }),
  };

  Object.assign(files, buildCatalogFiles(categories, pkg.version));

  const sourceFiles = fs.readdirSync(AI_SRC_DIR);

  sourceFiles
    .filter(file => file.endsWith('.md') && file !== 'skill-template.md')
    .forEach(file => {
      files[file] = fs.readFileSync(path.join(AI_SRC_DIR, file), 'utf8');
    });

  Object.entries(files).forEach(([file, content]) => {
    // Relative markdown links must point at generated files.
    [...content.matchAll(/\]\(([^)#]+\.md)\)/g)].forEach(([, link]) => {
      const target = path.posix.normalize(
        path.posix.join(path.posix.dirname(file), link)
      );

      if (!/^https?:/.test(link) && !files[target]) {
        problems.push(`${file}: broken link to ${link}`);
      }
    });
  });

  return { files, problems, api };
}

function listGeneratedFiles(dir = OUT_DIR, prefix = '') {
  if (!fs.existsSync(dir)) return [];

  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const name = path.posix.join(prefix, entry.name);

    if (entry.isDirectory()) {
      return listGeneratedFiles(path.join(dir, entry.name), name);
    }

    return entry.name.endsWith('.md') ? [name] : [];
  });
}

function write(files, dir = OUT_DIR) {
  const staleFiles = listGeneratedFiles(dir).filter(file => !(file in files));

  staleFiles.forEach(file => fs.unlinkSync(path.join(dir, file)));
  new Set(staleFiles.map(file => path.dirname(file))).forEach(folder => {
    const target = path.join(dir, folder);

    if (folder !== '.' && fs.readdirSync(target).length === 0) {
      fs.rmdirSync(target);
    }
  });
  Object.entries(files).forEach(([file, content]) => {
    const outputPath = path.join(dir, file);

    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, content);
  });
}

function check(files, dir = OUT_DIR) {
  const existingFiles = listGeneratedFiles(dir);
  const problems = [];

  Object.entries(files).forEach(([file, content]) => {
    const outputPath = path.join(dir, file);

    if (!fs.existsSync(outputPath)) {
      problems.push(`${file}: generated file is missing`);
    } else if (fs.readFileSync(outputPath, 'utf8') !== content) {
      problems.push(`${file}: generated file is out of date`);
    }
  });

  existingFiles
    .filter(file => !(file in files))
    .forEach(file => problems.push(`${file}: stale generated file`));

  return problems;
}

if (require.main === module) {
  const isCheck = process.argv.includes('--check');
  const { files, problems } = build();

  if (isCheck) {
    problems.push(...check(files));
  }

  if (problems.length) {
    const report = problems.map(problem => `  - ${problem}`).join('\n');

    console.error(`AI skill generation failed:\n${report}`);
    process.exit(1);
  }

  if (!isCheck) {
    write(files);
    process.stdout.write('AI skill written to ai/\n');
  }
}

module.exports = {
  build,
  check,
  collectPublicApi,
  resolveCatalog,
  write,
};

const fs = require('fs');
const path = require('path');

const DISCOVERY_DIR = path.resolve(__dirname, '../ai-src/discovery');
const CATEGORIES = new Set([
  'Actions',
  'Forms',
  'Overlays',
  'Feedback',
  'Navigation',
  'Layout',
  'Content and data',
  'Utilities',
  'Add-on packages',
]);
const LIST_SECTIONS = new Set(['Search terms', 'Use instead', 'Includes']);
const TEXT_SECTIONS = new Set(['Guidance', 'Example']);
const PACKAGES = new Set(['react-magma-dom', 'charts', 'dropzone']);
const REPO_ROOT = path.resolve(__dirname, '../../..');

function sourcePath(file) {
  return path.relative(REPO_ROOT, file).split(path.sep).join('/');
}

function markdownLines(content) {
  let fence;

  return content
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map(line => {
      const marker = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);

      if (fence) {
        if (
          marker &&
          marker[1][0] === fence[0] &&
          marker[1].length >= fence.length &&
          !marker[2].trim()
        ) {
          fence = undefined;
        }

        return { line, fenced: true };
      }
      if (marker && !(marker[1][0] === '`' && marker[2].includes('`'))) {
        fence = marker[1];

        return { line, fenced: true };
      }

      return { line, fenced: false };
    });
}

function requiredField(lines, name, file) {
  const prefix = `**${name}:**`;
  const matches = lines.filter(
    ({ line, fenced }) => !fenced && line.startsWith(prefix)
  );

  if (matches.length !== 1) {
    throw new Error(`${file}: exactly one ${name} is required`);
  }
  const value = matches[0].line.slice(prefix.length).trim();

  if (!value) throw new Error(`${file}: ${name} cannot be empty`);

  return value;
}

function extractDiscovery(content, file) {
  const source = sourcePath(file);
  const lines = markdownLines(content);
  const starts = lines.flatMap(({ line, fenced }, index) =>
    !fenced && /^## Discovery\s*$/.test(line) ? [index] : []
  );

  if (!starts.length) return null;
  if (starts.length > 1)
    throw new Error(`${source}: duplicate Discovery section`);

  const rest = lines.slice(starts[0] + 1);
  const end = rest.findIndex(
    ({ line, fenced }) => !fenced && line.startsWith('## ')
  );
  const section = end === -1 ? rest : rest.slice(0, end);
  const component = requiredField(section, 'Component', source);
  const packageName = requiredField(section, 'Package', source);

  if (!/^[A-Za-z][A-Za-z0-9]*$/.test(component)) {
    throw new Error(`${source}: Component must be a component folder id`);
  }
  if (!PACKAGES.has(packageName)) {
    throw new Error(`${source}: unknown Package ${packageName}`);
  }
  const body = section
    .filter(
      ({ line, fenced }) =>
        fenced || !/^\*\*(Component|Package):\*\*/.test(line)
    )
    .map(({ line, fenced }) =>
      !fenced ? line.replace(/^#(#{2,5} )/, '$1') : line
    )
    .join('\n');

  return {
    file: source,
    package: packageName,
    card: parseDiscoveryCard(
      `# ${component}\n${body}`,
      `${component}.md`,
      source
    ),
  };
}

function loadSpecDiscovery(specsDir) {
  if (!specsDir || !fs.existsSync(specsDir)) return [];

  return fs
    .readdirSync(specsDir, { withFileTypes: true })
    .filter(entry => entry.isDirectory())
    .flatMap(entry => {
      const file = path.join(specsDir, entry.name, 'spec.md');

      if (!fs.existsSync(file)) return [];
      const discovery = extractDiscovery(fs.readFileSync(file, 'utf8'), file);

      return discovery ? [discovery] : [];
    });
}

function parseList(lines, file, section) {
  return lines
    .filter(line => line.trim())
    .map(line => {
      const match = line.match(/^- (.+)$/);

      if (!match) {
        throw new Error(`${file}: invalid item in ${section}: ${line}`);
      }

      const value = match[1].trim();

      if (!value) {
        throw new Error(`${file}: ${section} items cannot be empty`);
      }

      return value;
    });
}

function parseDiscoveryCard(content, file, source = file) {
  const lines = markdownLines(content);
  const title = lines[0].line.match(/^# ([A-Za-z][A-Za-z0-9]*)$/);

  if (!title || `${title[1]}.md` !== file) {
    throw new Error(`${source}: title must match the filename`);
  }
  const field = name => requiredField(lines, name, source);
  const category = field('Category');
  const purpose = field('Purpose');
  const order = Number(field('Order'));

  if (!CATEGORIES.has(category)) {
    throw new Error(`${source}: unknown Category ${category}`);
  }

  if (!Number.isSafeInteger(order) || order < 1) {
    throw new Error(`${source}: Order must be a positive integer`);
  }

  const sections = {};
  let current;

  lines.forEach(({ line, fenced }) => {
    if (!fenced && line.startsWith('## ')) {
      current = line.slice(3);

      if (
        (!LIST_SECTIONS.has(current) &&
          !TEXT_SECTIONS.has(current) &&
          !current.startsWith('Internal')) ||
        sections[current]
      ) {
        throw new Error(`${source}: unknown or duplicate section ${current}`);
      }

      sections[current] = [];
    } else if (current) {
      sections[current].push(line);
    }
  });

  const keywords = parseList(
    sections['Search terms'] || [],
    source,
    'Search terms'
  );

  if (!keywords.length) {
    throw new Error(`${source}: Search terms cannot be empty`);
  }
  const includes = parseList(sections.Includes || [], source, 'Includes');
  const useInstead = {};

  parseList(sections['Use instead'] || [], source, 'Use instead').forEach(
    item => {
      const match = item.match(/^(.+?) → ([A-Za-z][A-Za-z0-9]*)$/);

      if (!match) {
        throw new Error(`${source}: invalid Use instead item: ${item}`);
      }

      if (Object.hasOwn(useInstead, match[1])) {
        throw new Error(`${source}: duplicate Use instead need: ${match[1]}`);
      }

      useInstead[match[1]] = match[2];
    }
  );

  return {
    id: title[1],
    category,
    order,
    purpose,
    keywords,
    ...(Object.keys(useInstead).length && { useInstead }),
    ...(includes.length && { includes }),
    ...(sections.Guidance && {
      guidance: sections.Guidance.join('\n').trim(),
    }),
    ...(sections.Example && { example: sections.Example.join('\n').trim() }),
  };
}

function loadDiscoveryCards(discoveryDir = DISCOVERY_DIR, options = {}) {
  const catalog = {};
  const orders = new Map();
  const identities = new Map();
  const cards = (
    fs.existsSync(discoveryDir) ? fs.readdirSync(discoveryDir) : []
  )
    .filter(file => file.endsWith('.md'))
    .map(file => ({
      file: sourcePath(path.join(discoveryDir, file)),
      card: parseDiscoveryCard(
        fs.readFileSync(path.join(discoveryDir, file), 'utf8'),
        file,
        sourcePath(path.join(discoveryDir, file))
      ),
    }))
    .concat(
      loadSpecDiscovery(options.specsDir).filter(
        entry => entry.package === options.package
      )
    )
    .sort((a, b) => a.card.order - b.card.order);

  cards.forEach(({ file, card }) => {
    const { id, category, order, ...entry } = card;

    if (identities.has(id)) {
      throw new Error(
        `${file}: ${id} is listed more than once; also in ${identities.get(id)}`
      );
    }
    identities.set(id, file);

    if (orders.has(order)) {
      throw new Error(
        `${file}: Order ${order} duplicates ${orders.get(order)}`
      );
    }
    orders.set(order, file);

    (catalog[category] = catalog[category] || {})[id] = entry;
  });

  return catalog;
}

module.exports = { loadDiscoveryCards, parseDiscoveryCard };

const fs = require('fs');
const path = require('path');

const CONTRACTS_DIR = path.resolve(__dirname, '../ai-src/contracts');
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

function parseContract(content, file) {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const title = lines[0].match(/^# ([A-Za-z][A-Za-z0-9]*)$/);

  if (!title || `${title[1]}.md` !== file) {
    throw new Error(`${file}: title must match the filename`);
  }

  const field = name => {
    const matches = lines.filter(line => line.startsWith(`**${name}:**`));

    if (matches.length !== 1) {
      throw new Error(`${file}: exactly one ${name} is required`);
    }

    const value = matches[0].slice(`**${name}:**`.length).trim();

    if (!value) throw new Error(`${file}: ${name} cannot be empty`);

    return value;
  };
  const category = field('Category');
  const purpose = field('Purpose');
  const order = Number(field('Order'));

  if (!CATEGORIES.has(category)) {
    throw new Error(`${file}: unknown Category ${category}`);
  }

  if (!Number.isSafeInteger(order) || order < 1) {
    throw new Error(`${file}: Order must be a positive integer`);
  }

  const sections = {};
  let current;

  lines.forEach(line => {
    if (line.startsWith('## ')) {
      current = line.slice(3);

      if (
        (!LIST_SECTIONS.has(current) &&
          !TEXT_SECTIONS.has(current) &&
          !current.startsWith('Internal')) ||
        sections[current]
      ) {
        throw new Error(`${file}: unknown or duplicate section ${current}`);
      }

      sections[current] = [];
    } else if (current) {
      sections[current].push(line);
    }
  });

  const keywords = parseList(
    sections['Search terms'] || [],
    file,
    'Search terms'
  );

  if (!keywords.length) {
    throw new Error(`${file}: Search terms cannot be empty`);
  }
  const includes = parseList(sections.Includes || [], file, 'Includes');
  const useInstead = {};

  parseList(sections['Use instead'] || [], file, 'Use instead').forEach(
    item => {
      const match = item.match(/^(.+?) → ([A-Za-z][A-Za-z0-9]*)$/);

      if (!match) {
        throw new Error(`${file}: invalid Use instead item: ${item}`);
      }

      if (Object.hasOwn(useInstead, match[1])) {
        throw new Error(`${file}: duplicate Use instead need: ${match[1]}`);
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

function loadContracts(contractsDir = CONTRACTS_DIR) {
  const catalog = {};
  const orders = new Map();
  const contracts = fs
    .readdirSync(contractsDir)
    .filter(file => file.endsWith('.md'))
    .map(file => ({
      file,
      contract: parseContract(
        fs.readFileSync(path.join(contractsDir, file), 'utf8'),
        file
      ),
    }))
    .sort((a, b) => a.contract.order - b.contract.order);

  contracts.forEach(({ file, contract }) => {
    const { id, category, order, ...entry } = contract;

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

module.exports = { loadContracts, parseContract };

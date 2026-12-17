// Search results are versioned with react-magma-dom releases, not the private
// documentation workspace package version.
const packageVersion =
  require('../../packages/react-magma-dom/package.json').version;

const pathPrefix = process.env.PATH_PREFIX || '/';
const docsVersion =
  pathPrefix.match(/^\/version\/([^/]+)\/?$/)?.[1] ||
  process.env.GATSBY_DOCS_VERSION ||
  packageVersion;

module.exports = { docsVersion, pathPrefix };

export const DOCSEARCH_INDEX_NAME = 'Magma Documentation Site';

export const getDocSearchIndices = docsVersion => [
  {
    name: DOCSEARCH_INDEX_NAME,
    searchParameters: {
      facetFilters: [`version:${docsVersion}`],
    },
  },
];

const isLocalHostname = hostname =>
  hostname === 'localhost' || hostname === '127.0.0.1';

export const getDocSearchNavigationUrl = (itemUrl, location) => {
  if (!location || !isLocalHostname(location.hostname)) {
    return itemUrl;
  }

  const resultUrl = new URL(itemUrl, location.origin);
  const localPathname =
    resultUrl.pathname.replace(/^\/version\/[^/]+(?=\/|$)/, '') || '/';

  return `${location.origin}${localPathname}${resultUrl.search}${resultUrl.hash}`;
};

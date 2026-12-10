/**
 * Implement Gatsby's SSR (Server Side Rendering) APIs in this file.
 *
 * See: https://www.gatsbyjs.org/docs/ssr-apis/
 */

import React from 'react';

import { Layout } from './src/components/layout';
import { MainContainer } from './src/components/MainContainer';

export const wrapRootElement = ({ element }) => {
  return <MainContainer>{element}</MainContainer>;
};

export const wrapPageElement = ({ element, props }) => {
  // props provide same data to Layout as Page element will get
  // including location, data, etc - you don't need to pass it
  return <Layout {...props}>{element}</Layout>;
};

const pathPrefix = process.env.PATH_PREFIX || '/';
// Keep the search metadata aligned with the public react-magma-dom release.
const packageVersion =
  require('../../packages/react-magma-dom/package.json').version;
const docsVersion =
  pathPrefix.match(/^\/version\/([^/]+)\/?$/)?.[1] ||
  process.env.GATSBY_DOCS_VERSION ||
  packageVersion;

export const onRenderBody = ({ setHeadComponents }) => {
  setHeadComponents([
    <link key="favicon" rel="icon" href="/favicon.ico" type="image/x-icon" />,
    <meta
      key="docsearch-version"
      name="docsearch:version"
      content={docsVersion}
    />,
  ]);
};

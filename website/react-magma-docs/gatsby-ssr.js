/**
 * Implement Gatsby's SSR (Server Side Rendering) APIs in this file.
 *
 * See: https://www.gatsbyjs.org/docs/ssr-apis/
 */

import React from 'react';

import { Layout } from './src/components/layout';
import { MainContainer } from './src/components/MainContainer';

const { docsVersion } = require('./docsVersion');

export const wrapRootElement = ({ element }) => {
  return <MainContainer>{element}</MainContainer>;
};

export const wrapPageElement = ({ element, props }) => {
  // props provide same data to Layout as Page element will get
  // including location, data, etc - you don't need to pass it
  return <Layout {...props}>{element}</Layout>;
};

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

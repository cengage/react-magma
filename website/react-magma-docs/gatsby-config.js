const path = require('path');
const { resolve } = require('path-browserify');
// Search results are versioned with react-magma-dom releases, not the private
// documentation workspace package version.
const packageVersion =
  require('../../packages/react-magma-dom/package.json').version;

const pathPrefix = process.env.PATH_PREFIX || '/';
const docsVersion =
  pathPrefix.match(/^\/version\/([^/]+)\/?$/)?.[1] ||
  process.env.GATSBY_DOCS_VERSION ||
  packageVersion;

module.exports = {
  pathPrefix,
  siteMetadata: {
    title: 'Magma Docs',
    docsVersion,
  },
  flags: {
    DEV_SSR: false,
    FAST_DEV: true,
    PARALLEL_QUERY_RUNNING: true,
  },
  plugins: [
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `pages`,
        path: `${__dirname}/src/pages`,
      },
    },
    {
      resolve: 'gatsby-plugin-react-svg',
      options: {
        rule: {
          include: /images/,
        },
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/static/images`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `api`,
        path: `${__dirname}/src/pages/api`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `api-intro`,
        path: `${__dirname}/src/pages/api-intro`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `design`,
        path: `${__dirname}/src/pages/design`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `design-intro`,
        path: `${__dirname}/src/pages/design-intro`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `data-visualization`,
        path: `${__dirname}/src/pages/data-visualization`,
      },
    },
    {
      resolve: 'gatsby-plugin-mdx',
      options: {
        extensions: [`.mdx`, `.md`],
        gatsbyRemarkPlugins: [
          {
            resolve: 'gatsby-remark-images',
            options: {
              maxWidth: 1035,
              linkImagesToOriginal: false,
            },
          },
        ],
        mdxOptions: {
          remarkPlugins: [],
          rehypePlugins: [],
        },
      },
    },
    'gatsby-transformer-sharp',
    'gatsby-plugin-sharp',
    'gatsby-plugin-image',
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: 'gatsby-starter-default',
        short_name: 'starter',
        start_url: '/',
        background_color: '#0B1F3A',
        theme_color: '#0B1F3A',
        display: 'minimal-ui',
        icon: 'static/images/react-magma-icon.svg',
        include_favicon: false,
      },
    },
  ],
};

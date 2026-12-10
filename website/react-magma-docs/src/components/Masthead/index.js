import React from 'react';

import { DocSearch } from '@docsearch/react';
import { css, Global } from '@emotion/react';
import styled from '@emotion/styled';
import { graphql, Link, useStaticQuery } from 'gatsby';
import {
  magma,
  AppBarPosition,
  ButtonColor,
  ButtonVariant,
  IconButton,
  AppBar,
  useIsInverse,
} from 'react-magma-dom';
import { GithubIcon, MenuIcon, SearchIcon } from 'react-magma-icons';

import '@docsearch/css';

import { Logo } from '../Logo';
import {
  getDocSearchIndices,
  getDocSearchNavigationUrl,
} from './docSearchUtils';

const LogoLink = styled(Link)`
  align-items: center;
  color: ${props =>
    props.isInverse ? magma.colors.neutral0 : magma.colors.brand.navy};
  display: inline-flex;
  font-size: ${magma.typeScale.size05.fontSize};
  font-weight: 700;
  text-decoration: none;

  &:hover,
  &:focus,
  &:active {
    color: ${props =>
      props.isInverse ? magma.colors.neutral0 : magma.colors.brand.navy};
  }

  &:focus {
    outline: 2px solid ${magma.colors.focus};
  }
`;

const StyledHeader = styled(AppBar)`
  background: ${props =>
    props.isInverse ? magma.colors.neutral1100 : magma.colors.neutral0};
  border-bottom: 1px solid
    ${props =>
      props.isInverse ? magma.colors.neutral800 : magma.colors.neutral200};
  box-shadow: none;
  padding: 24px 16px;

  @media (max-width: 1024px) {
    padding-left: 8px;
    padding-right: 8px;
  }
`;

const HeaderWrap = styled.div`
  display: flex;
  justify-content: space-between;
  flex: 1;
`;

const MenuButton = styled.span`
  align-items: center;
  display: inline-flex;
  margin-right: 8px;

  @media (min-width: 1025px) {
    display: none;
  }
`;

const SmallLogoWrap = styled.span`
  display: none;
  margin-right: 12px;
  position: relative;
  top: 2px;
  svg {
    height: 31px;
  }
  @media (max-width: 600px) {
    display: block;
  }
`;

const LogoWrap = styled.span`
  display: block;
  margin-right: 12px;
  position: relative;
  top: 2px;
  svg {
    height: 31px;
  }
  @media (max-width: 600px) {
    display: none;
  }
`;

const RepoLink = styled.span`
  display: flex;
  align-items: center;
  gap: 8px;
  position: relative;
`;

const DOCSEARCH_APP_ID = 'C0T5CVGW4T';
const DOCSEARCH_SEARCH_API_KEY = '9125f4947a7cff5a8de340efd3b8d1d0';
const DocsSearch = ({ isInverse }) => {
  const searchRef = React.useRef(null);

  React.useEffect(() => {
    const root = document.documentElement;
    const clearKeyboardNavigation = () => {
      root.removeAttribute('data-docsearch-keyboard-navigation');
    };
    const handleKeyDown = event => {
      if (event.key === 'Tab') {
        root.setAttribute('data-docsearch-keyboard-navigation', 'true');
      } else if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === 'k'
      ) {
        clearKeyboardNavigation();
      }
    };
    const handleLocalDocSearchNavigation = event => {
      if (event.target.closest?.('button')) {
        return;
      }

      const link = event.target.closest?.('.DocSearch-Hit a');

      if (!link) {
        return;
      }

      const localUrl = getDocSearchNavigationUrl(link.href, window.location);

      if (localUrl === link.href) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();

      if (event.metaKey || event.ctrlKey || event.shiftKey) {
        window.open(localUrl, '_blank', 'noopener,noreferrer');
      } else {
        window.location.assign(localUrl);
      }
    };

    document.addEventListener('keydown', handleKeyDown, true);
    document.addEventListener('pointerdown', clearKeyboardNavigation, true);
    document.addEventListener('click', handleLocalDocSearchNavigation, true);

    return () => {
      document.removeEventListener('keydown', handleKeyDown, true);
      document.removeEventListener(
        'pointerdown',
        clearKeyboardNavigation,
        true
      );
      document.removeEventListener(
        'click',
        handleLocalDocSearchNavigation,
        true
      );
      clearKeyboardNavigation();
    };
  }, []);

  const {
    site: {
      siteMetadata: { docsVersion },
    },
  } = useStaticQuery(graphql`
    query DocsSearchVersionQuery {
      site {
        siteMetadata {
          docsVersion
        }
      }
    }
  `);

  const navigator = React.useMemo(() => {
    const getNavigationUrl = itemUrl =>
      getDocSearchNavigationUrl(itemUrl, window.location);

    return {
      navigate({ itemUrl }) {
        window.location.assign(getNavigationUrl(itemUrl));
      },
      navigateNewTab({ itemUrl }) {
        window.open(getNavigationUrl(itemUrl), '_blank', 'noopener,noreferrer');
      },
      navigateNewWindow({ itemUrl }) {
        window.open(getNavigationUrl(itemUrl), '_blank', 'noopener,noreferrer');
      },
    };
  }, []);

  return (
    <>
      <Global
        styles={css`
          html:root {
            --docsearch-font-family: ${magma.bodyFont};
            --docsearch-primary-color: ${magma.colors.brand.navy};
            --docsearch-primary-dark-color: ${magma.colors.blue700};
            --docsearch-soft-primary-color: ${magma.colors.cyan100};
            --docsearch-highlight-color: ${magma.colors.cyan700};
            --docsearch-focus-color: ${magma.colors.focus};
            --docsearch-text-color: ${magma.colors.brand.navy};
            --docsearch-secondary-text-color: ${magma.colors.neutral700};
            --docsearch-background-color: ${magma.colors.neutral0};
            --docsearch-modal-background: ${magma.colors.neutral0};
            --docsearch-container-background: rgb(11 31 58 / 60%);
            --docsearch-subtle-color: ${magma.colors.neutral200};
            --docsearch-muted-color: ${magma.colors.neutral500};
            --docsearch-hit-background: ${magma.colors.neutral100};
            --docsearch-hit-color: ${magma.colors.brand.navy};
            --docsearch-hit-focus-background: ${magma.colors.neutral150};
            --docsearch-hit-highlight-color: ${magma.colors.cyan700};
            --docsearch-icon-color: ${magma.colors.cyan700};
            --docsearch-key-background: ${magma.colors.neutral100};
            --docsearch-key-color: ${magma.colors.neutral700};
            --docsearch-footer-background: ${magma.colors.neutral0};
            --docsearch-logo-color: ${magma.colors.brand.navy};
            --docsearch-searchbox-background: ${magma.colors.neutral0};
            --docsearch-searchbox-focus-background: ${magma.colors.neutral0};
            --docsearch-border-radius: ${magma.borderRadius};
            --docsearch-modal-radius: ${magma.borderRadiusMedium};
            --docsearch-modal-shadow: 0 2px 6px rgb(0 0 0 / 40%);
          }

          html:root[data-theme='dark'] {
            --docsearch-primary-color: ${magma.colors.brand.skyBlue};
            --docsearch-primary-dark-color: ${magma.colors.cyan700};
            --docsearch-soft-primary-color: ${magma.colors.neutral900};
            --docsearch-highlight-color: ${magma.colors.brand.cyanElectric};
            --docsearch-focus-color: ${magma.colors.focusInverse};
            --docsearch-text-color: ${magma.colors.neutral0};
            --docsearch-secondary-text-color: ${magma.colors.neutral400};
            --docsearch-background-color: ${magma.colors.neutral1100};
            --docsearch-modal-background: ${magma.colors.neutral1000};
            --docsearch-container-background: rgb(0 0 0 / 72%);
            --docsearch-subtle-color: ${magma.colors.neutral800};
            --docsearch-muted-color: ${magma.colors.neutral500};
            --docsearch-hit-background: ${magma.colors.neutral1100};
            --docsearch-hit-color: ${magma.colors.neutral0};
            --docsearch-hit-focus-background: ${magma.colors.neutral900};
            --docsearch-hit-highlight-color: ${magma.colors.brand.skyBlue};
            --docsearch-icon-color: ${magma.colors.brand.skyBlue};
            --docsearch-key-background: ${magma.colors.neutral900};
            --docsearch-key-color: ${magma.colors.neutral300};
            --docsearch-footer-background: ${magma.colors.neutral1100};
            --docsearch-logo-color: ${magma.colors.brand.skyBlue};
            --docsearch-searchbox-background: ${magma.colors.neutral1100};
            --docsearch-searchbox-focus-background: ${magma.colors.neutral1100};
            --docsearch-modal-shadow: 0 2px 6px rgb(0 0 0 / 60%);
          }

          .DocSearch-Button {
            display: none;
          }

          .DocSearch-Logo svg path,
          .DocSearch-Logo svg rect {
            fill: currentColor;
          }

          .DocSearch-Screen-Icon {
            color: ${magma.colors.cyan700};
          }

          .DocSearch-Screen-Icon svg,
          .DocSearch-Screen-Icon svg * {
            stroke: currentColor;
          }

          .DocSearch-MagnifierLabel,
          .DocSearch-MagnifierLabel svg {
            color: ${magma.colors.cyan700};
          }

          .DocSearch-Action.DocSearch-Close {
            background: none;
            color: ${magma.colors.brand.navy};
          }

          .DocSearch-Action.DocSearch-Close:hover,
          .DocSearch-Action.DocSearch-Close:focus {
            background: rgb(222 229 238 / 50%);
            color: ${magma.colors.brand.navy};
          }

          .DocSearch-Action.DocSearch-Close:focus-visible {
            outline: 2px solid ${magma.colors.focus};
            outline-offset: 2px;
          }

          .DocSearch-Action.DocSearch-Close:active {
            background: rgb(222 229 238 / 75%);
            color: ${magma.colors.brand.navy};
          }

          html[data-theme='dark'] .DocSearch-Action.DocSearch-Close {
            color: ${magma.colors.neutral0};
          }

          html[data-theme='dark'] .DocSearch-Action.DocSearch-Close:hover,
          html[data-theme='dark'] .DocSearch-Action.DocSearch-Close:focus {
            background: rgb(42 55 74 / 50%);
            color: ${magma.colors.neutral0};
          }

          html[data-theme='dark']
            .DocSearch-Action.DocSearch-Close:focus-visible {
            outline-color: ${magma.colors.focusInverse};
          }

          html[data-theme='dark'] .DocSearch-Action.DocSearch-Close:active {
            background: rgb(42 55 74 / 75%);
            color: ${magma.colors.neutral0};
          }

          .DocSearch-Modal input.DocSearch-Input:focus {
            outline: none !important;
          }

          html[data-docsearch-keyboard-navigation='true']
            .DocSearch-Modal
            input.DocSearch-Input:focus {
            outline: 2px solid var(--docsearch-focus-color) !important;
            outline-offset: 6px !important;
          }
        `}
      />
      <DocSearch
        ref={searchRef}
        apiKey={DOCSEARCH_SEARCH_API_KEY}
        appId={DOCSEARCH_APP_ID}
        indices={getDocSearchIndices(docsVersion)}
        navigator={navigator}
        theme={isInverse ? 'dark' : 'light'}
        translations={{
          button: {
            buttonAriaLabel: 'Search documentation',
            buttonText: 'Search',
          },
          modal: {
            searchBox: {
              placeholderText: 'Search documentation',
            },
          },
        }}
      />
      <IconButton
        aria-label="Search documentation"
        color={ButtonColor.subtle}
        icon={<SearchIcon />}
        variant={ButtonVariant.link}
        onClick={() => {
          document.documentElement.removeAttribute(
            'data-docsearch-keyboard-navigation'
          );
          searchRef.current?.open();
        }}
      />
    </>
  );
};

const getHeaderLogo = isInverse => (
  <HeaderWrap>
    <LogoLink isInverse={isInverse} to="/">
      <SmallLogoWrap>
        <Logo />
      </SmallLogoWrap>
      <LogoWrap>
        <Logo />
      </LogoWrap>
      Magma
      {/* <Tag color={TagColor.primary} size={TagSize.small}>v3.0.0</Tag> */}
    </LogoLink>
    <RepoLink>
      <DocsSearch isInverse={isInverse} />
      <IconButton
        aria-label="View project on GitHub"
        color={ButtonColor.subtle}
        icon={<GithubIcon />}
        variant={ButtonVariant.link}
        onClick={() => {
          if (typeof window !== 'undefined') {
            window.open('https://github.com/cengage/react-magma', '_blank');
          }
        }}
      />
    </RepoLink>
  </HeaderWrap>
);

export const Masthead = props => {
  const isInverse = useIsInverse();

  return (
    <StyledHeader
      breakpoint={magma.breakpoints.medium}
      isCompact
      isInverse={isInverse}
      position={AppBarPosition.sticky}
      style={{ gridArea: 'masthead' }}
    >
      <MenuButton>
        <IconButton
          aria-label="Open navigation menu"
          aria-controls="main-site-navigation-panel"
          aria-expanded={props.isMenuOpen}
          color={ButtonColor.subtle}
          icon={<MenuIcon />}
          onClick={props.onOpenMenu}
          ref={props.menuButtonRef}
          variant={ButtonVariant.link}
        />
      </MenuButton>
      {getHeaderLogo(isInverse)}
    </StyledHeader>
  );
};

// @ts-check
/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'VeerSwap Developer Docs',
  tagline: 'Open-source multi-chain address validation, memo checks, and MCP tooling',
  favicon: 'img/logo.png',
  url: 'https://naonao7k7k-cloud.github.io',
  baseUrl: '/veerswap-dev-docs/',
  organizationName: 'naonao7k7k-cloud',
  projectName: 'veerswap-dev-docs',
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',
  i18n: { defaultLocale: 'en', locales: ['en'] },
  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
        },
        blog: false,
      },
    ],
  ],
  themeConfig: {
    navbar: {
      title: 'VeerSwap Dev Docs',
      logo: { alt: 'VeerSwap Logo', src: 'img/logo.png' },
      items: [
        { href: 'https://veerswap.com/guides/wrong-network', label: 'Wrong-Network Guide', position: 'right' },
        { href: 'https://github.com/naonao7k7k-cloud/multichain-memo-address-validator', label: 'GitHub', position: 'right' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentation',
          items: [
            { label: 'Introduction', to: '/' },
            { label: 'MCP Server', to: '/mcp-server' },
            { label: 'Wrong-Network Guide', href: 'https://veerswap.com/guides/wrong-network' },
          ],
        },
        {
          title: 'Packages',
          items: [
            { label: '@veerswap/mcp-server', href: 'https://www.npmjs.com/package/@veerswap/mcp-server' },
            { label: 'VeerSwap', href: 'https://veerswap.com/' },
          ],
        },
      ],
      copyright: 'MIT Licensed - VeerSwap Open-Source Developer Documentation',
    },
  },
};

module.exports = config;

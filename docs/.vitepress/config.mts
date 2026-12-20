import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
    title: "SwitchCraft Documentation",
    description: "The Ultimate Packaging Assistant for IT Professionals - Streamline your application packaging workflow with smart analysis, Intune integration, and AI assistance.",

    base: process.env.BASE_URL || '/',

    // English only
    lang: 'en-US',

    head: [
        ['link', { rel: 'icon', href: (process.env.BASE_URL || '/') + 'favicon.ico' }],
        ['meta', { name: 'theme-color', content: '#d95f26' }],
        ['script', {}, "document.documentElement.setAttribute('data-faserf-eco', 'switchcraft')"],
        ['meta', { name: 'og:type', content: 'website' }],
        ['meta', { name: 'og:title', content: 'SwitchCraft Documentation - The Ultimate Packaging Assistant' }],
        ['meta', { name: 'og:description', content: 'Streamline your IT packaging workflow with smart analysis, Intune integration, and AI assistance.' }],
        ['meta', { name: 'og:image', content: 'https://github.com/FaserF/SwitchCraft/raw/main/docs/public/screenshots/switchcraft_logo_with_Text.png' }],
        ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ],

    // Clean URLs without .html
    cleanUrls: true,

    // Last updated timestamp
    lastUpdated: true,

    themeConfig: {
        logo: '/screenshots/switchcraft_logo_with_Text.png',
        siteTitle: 'SwitchCraft Documentation',

        nav: [
            { text: 'Home', link: '/' },
            { text: 'Guide', link: '/installation' },
            { text: 'Features', link: '/FEATURES' },
            {
                text: 'Enterprise',
                items: [
                    { text: 'Intune Integration', link: '/INTUNE' },
                    { text: 'Intune Setup Guide', link: '/INTUNE_SETUP' },
                    { text: 'OMA-URI Reference', link: '/Intune_Configuration_Guide' },
                    { text: 'GPO / ADMX Policies', link: '/PolicyDefinitions/README' },
                    { text: 'Registry Settings', link: '/Registry' },
                    { text: 'Security Guide', link: '/SECURITY' }
                ]
            },
            { text: 'FAQ', link: '/faq' },
            {
                text: 'Download',
                link: 'https://github.com/FaserF/SwitchCraft/releases/latest'
            }
        ],

        sidebar: {
            '/': [
                {
                    text: 'Getting Started',
                    collapsed: false,
                    items: [
                        { text: 'Installation', link: '/installation' },
                        { text: 'Features Overview', link: '/FEATURES' },
                        { text: 'Winget Store', link: '/WINGET' },
                        { text: 'Upgrading', link: '/upgrade' }
                    ]
                },
                {
                    text: 'Core Functionality',
                    collapsed: false,
                    items: [
                        { text: 'CLI Reference', link: '/CLI_Reference' },
                        { text: 'Addon System', link: '/ADDONS' },
                        { text: 'Cloud Sync', link: '/CLOUDSYNC' },
                        { text: 'Cloud Sync Setup', link: '/setup_cloudsync' }
                    ]
                },
                {
                    text: 'Application Views',
                    collapsed: true,
                    items: [
                        { text: 'Home / Dashboard', link: '/views/home' },
                        { text: 'Analyzer', link: '/views/analyzer' },
                        { text: 'Intune Packager', link: '/views/intune' },
                        { text: 'Winget Explorer', link: '/views/winget' },
                        { text: 'Script Manager', link: '/views/scripts' },
                        { text: 'Detection Tester', link: '/views/tester' },
                        { text: 'AI Helper', link: '/views/helper' },
                        { text: 'SAP Management', link: '/views/sap_wizard' },
                        { text: 'Settings', link: '/views/settings' }
                    ]
                },
                {
                    text: 'Specialized Tools',
                    collapsed: false,
                    items: [
                        { text: 'SAP Installation Server', link: '/SAP' }
                    ]
                },
                {
                    text: 'Enterprise & IT Pro',
                    collapsed: false,
                    items: [
                        { text: 'Intune Integration', link: '/INTUNE' },
                        { text: 'Intune Setup Guide', link: '/INTUNE_SETUP' },
                        { text: 'OMA-URI Reference', link: '/Intune_Configuration_Guide' },
                        { text: 'GPO / ADMX Policies', link: '/PolicyDefinitions/README' },
                        { text: 'Registry Settings', link: '/Registry' },
                        { text: 'Security Guide', link: '/SECURITY' },
                        { text: 'Docker Self-Hosting', link: '/docker_setup' }
                    ]
                },
                {
                    text: 'Development',
                    collapsed: true,
                    items: [
                        { text: 'Building from Source', link: '/building' },
                        { text: 'Code Signing (Windows)', link: '/development/code-signing' },
                        { text: 'Versioning Schema', link: '/versioning' },
                        { text: 'CI Architecture', link: '/CI_Architecture' },
                        { text: 'Debugging API', link: '/Debugging_API' }
                    ]
                },
                {
                    text: 'Help',
                    collapsed: true,
                    items: [
                        { text: 'FAQ', link: '/faq' }
                    ]
                }
            ]
        },

        socialLinks: [
            { icon: 'github', link: 'https://github.com/FaserF/SwitchCraft' }
        ],

        footer: {
            message: 'Released under the MIT License',
            copyright: 'Copyright © 2025 FaserF'
        },

        search: {
            provider: 'local',
            options: {
                detailedView: true
            }
        },

        editLink: {
            pattern: 'https://github.com/FaserF/SwitchCraft/edit/main/docs/:path',
            text: 'Edit this page on GitHub'
        },

        lastUpdated: {
            text: 'Last updated',
            formatOptions: {
                dateStyle: 'medium'
            }
        },

        outline: {
            level: [2, 3],
            label: 'On this page'
        },

        docFooter: {
            prev: 'Previous',
            next: 'Next'
        },

        // Carbon ads or similar can be added here
        // carbonAds: { ... }
    },

    vite: {
        publicDir: 'public',
        server: {
            cors: false
        },
        build: {
            target: 'es2022',
            rollupOptions: {
                output: {
                    // Ensure images are copied as static assets
                    assetFileNames: (assetInfo) => {
                        // Keep screenshots in their original location
                        if (assetInfo.name && assetInfo.name.includes('screenshot')) {
                            return 'screenshots/[name][extname]'
                        }
                        return 'assets/[name]-[hash][extname]'
                    }
                }
            }
        }
    }
})

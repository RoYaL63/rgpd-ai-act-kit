// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://royal63.github.io',
  base: '/rgpd-ai-act-kit',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Kit RGPD & AI Act',
      description: "Base de connaissance et outils de conformité RGPD et AI Act pour développeurs d'applications et d'automatisations — Otterwise Solutions",
      defaultLocale: 'root',
      locales: { root: { label: 'Français', lang: 'fr' } },
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/RoYaL63/rgpd-ai-act-kit' }],
      editLink: { baseUrl: 'https://github.com/RoYaL63/rgpd-ai-act-kit/edit/main/' },
      lastUpdated: true,
      customCss: ['./src/styles/custom.css'],
      sidebar: [
        { label: 'Démarrer', items: [{ autogenerate: { directory: 'demarrer' } }] },
        { label: 'Outils (100 % local)', items: [{ autogenerate: { directory: 'outils' } }] },
        { label: 'Fiches thématiques', items: [{ autogenerate: { directory: 'themes' } }] },
        { label: 'Fournisseurs', collapsed: true, items: [{ autogenerate: { directory: 'fournisseurs' } }] },
        { label: "Checklists d'audit", collapsed: true, items: [{ autogenerate: { directory: 'checklists' } }] },
        {
          label: 'Textes officiels',
          collapsed: true,
          items: [
            { label: 'RGPD', collapsed: true, items: [{ autogenerate: { directory: 'textes/rgpd' } }] },
            { label: 'AI Act', collapsed: true, items: [{ autogenerate: { directory: 'textes/ai-act' } }] },
          ],
        },
        { label: 'Veille et état du droit', link: '/veille/' },
      ],
    }),
  ],
});

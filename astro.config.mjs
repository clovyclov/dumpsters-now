import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://dumpstersnow.com',
  redirects: {
    '/construction-debris-removal': '/construction-debris-dumpster-rentals/',
    '/construction-debris-removal/': '/construction-debris-dumpster-rentals/',
    '/northville/dumpster-rental': '/service-areas/dumpster-rental-northville-mi/',
    '/northville/dumpster-rental/': '/service-areas/dumpster-rental-northville-mi/',
    '/plymouth/dumpster-rental': '/service-areas/dumpster-rental-plymouth-mi/',
    '/plymouth/dumpster-rental/': '/service-areas/dumpster-rental-plymouth-mi/',
    '/detroit/dumpster-rental': '/service-areas/dumpster-rental-detroit-mi/',
    '/detroit/dumpster-rental/': '/service-areas/dumpster-rental-detroit-mi/',
    '/ann-arbor/dumpster-rental': '/service-areas/',
    '/ann-arbor/dumpster-rental/': '/service-areas/',
    '/services/commercial-dumpster-rentals': '/commercial-dumpster-rentals/',
    '/services/commercial-dumpster-rentals/': '/commercial-dumpster-rentals/',
    '/blog/dumpster-rental-plymouth-1786660942155': '/blog/dumpster-rental-plymouth-mi/',
    '/blog/dumpster-rental-plymouth-1786660942155/': '/blog/dumpster-rental-plymouth-mi/',
    '/blog/dumpster-rental-novi-1786169060325': '/blog/novi-commercial-retail-dumpster-guide/',
    '/blog/dumpster-rental-novi-1786169060325/': '/blog/novi-commercial-retail-dumpster-guide/',
    '/book-now-mi': '/book-online-mi/',
    '/book-now-mi/': '/book-online-mi/',
    '/rent-a-dumpster': '/book-now/',
    '/rent-a-dumpster/': '/book-now/',
  },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/thank-you/') &&
        !page.includes('/thank-you-mi/') &&
        !page.includes('/dumpster-rental-mi/') &&
        !page.includes('/concrete-dumpster-rental-mi/') &&
        !page.includes('/dumpster-rental-near-you/') &&
        !page.includes('/book-online-mi/') &&
        !page.includes('/bot-test/') &&
        !page.includes('/order/'),
    }),
  ],
});

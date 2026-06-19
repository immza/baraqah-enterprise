// ─────────────────────────────────────────────────────────────
// SITE CONFIG
// Edit this file to update contact details, social links, and
// outlet addresses across the entire site. Nothing else needs
// to change when these details change.
// ─────────────────────────────────────────────────────────────

const siteConfig = {
  brandName: 'Baraqah Enterprise',
  tagline: 'Blessings · Trust · Provision',
  shortTagline:
    'Bringing the Fragrance of Noor and the Beauty of Deen to Every Home',

  email: 'thebaraqahenterprise@gmail.com',

  // Phone number in international format, no spaces or symbols,
  // used to build the WhatsApp link automatically.
  whatsappNumber: '8801819326288',
  whatsappDisplay: '+880 1819-326288',

  // TODO: replace with your real Facebook Page URL and Messenger
  // username. Every "Order via Messenger" button on the site uses
  // facebookMessenger below — update it once here and it updates
  // everywhere.
  facebookPage: 'https://www.facebook.com/baraqahenterprise',
  facebookMessenger: 'https://m.me/baraqahenterprise',

  instagram: '', // add your Instagram URL here when ready, leave blank to hide the icon

  // Primary / flagship outlet — shown in detail on the Contact page.
  primaryOutlet: {
    name: 'Khaddar Bazar Shopping Complex',
    line1: 'Shop #315, Level 5',
    line2: 'Khaddar Bazar Shopping Complex',
    city: 'Dhaka-1000',
  },

  // How many sister-concern outlets in total (shown as a trust stat).
  // Add more entries to outletAreas as you're ready to list them by name.
  totalOutlets: 8,
  outletAreas: ['Dhaka', 'Chattogram'],

  sourcingCountries: [
    'Saudi Arabia',
    'United Arab Emirates',
    'Oman',
    'Turkey',
    'Malaysia',
    'Pakistan',
    'China',
  ],
}

export default siteConfig

/**
 * Affiliate resource data.
 * `featured: true`  → appears in the top highlighted row with glow border.
 * `badge`           → displayed as a prominent label on the card (null = no badge).
 * `affiliateUrl`    → opens in a new tab via the "Visit Site →" button.
 * `rating`          → number 1–5 (supports 0.5 halves for display).
 * `whyRecommend`    → text shown in the expandable accordion inside the card.
 */

export const RESOURCE_CATEGORIES = [
  'All',
  'Email Marketing',
  'Website & Hosting',
  'SEO Tools',
  'Course Platforms',
  'Design Tools',
]

export const CATEGORY_COLORS = {
  'Email Marketing':   'bg-accent/15 text-accent',
  'Website & Hosting': 'bg-glow/15 text-glow',
  'SEO Tools':         'bg-emerald-500/15 text-emerald-400',
  'Course Platforms':  'bg-orange-500/15 text-orange-400',
  'Design Tools':      'bg-purple-500/15 text-purple-400',
}

export const resources = [
  /* ─── Email Marketing ─────────────────────────────────────────── */
  {
    name:         'ConvertKit',
    category:     'Email Marketing',
    description:  'The email platform I run my entire list on. Built specifically for creators — automations are visual, deliverability is excellent, and the affiliate program pays 30% recurring commissions.',
    rating:       5,
    badge:        'My #1 Pick',
    featured:     true,
    logoLetter:   'C',
    logoColor:    'bg-orange-500/20 text-orange-400',
    affiliateUrl: 'https://convertkit.com',
    whyRecommend: "I've been paying for ConvertKit for three years. I've tested Mailchimp, ActiveCampaign, and Drip alongside it — ConvertKit wins on automation simplicity, creator-friendly policies, and the fact that they don't randomly ban affiliate marketers like Mailchimp does. The 30% recurring affiliate commission is also genuinely one of the better programs in the email space.",
  },
  {
    name:         'ActiveCampaign',
    category:     'Email Marketing',
    description:  'The most powerful automation engine in email marketing. Steeper learning curve than ConvertKit, but if you need deep CRM features, conditional logic, and lead scoring — nothing else comes close.',
    rating:       4.5,
    badge:        'Most Powerful',
    featured:     false,
    logoLetter:   'A',
    logoColor:    'bg-blue-500/20 text-blue-400',
    affiliateUrl: 'https://activecampaign.com',
    whyRecommend: "ActiveCampaign is overkill for most content-first affiliate sites. But if you're running a high-volume email operation with complex segmentation, it's genuinely the best tool for the job. I recommend it specifically to affiliates who have outgrown ConvertKit or who are building for e-commerce brands with CRM needs.",
  },

  /* ─── Website & Hosting ───────────────────────────────────────── */
  {
    name:         'WP Engine',
    category:     'Website & Hosting',
    description:  'Managed WordPress hosting that actually performs. Automatic updates, staging environments, and a CDN built in. Not the cheapest, but your site will never go down on launch day.',
    rating:       4.5,
    badge:        'Best Performance',
    featured:     true,
    logoLetter:   'W',
    logoColor:    'bg-sky-500/20 text-sky-400',
    affiliateUrl: 'https://wpengine.com',
    whyRecommend: "I moved every affiliate site I manage to WP Engine after one too many shared hosting disasters. The speed difference alone — especially after enabling their CDN — produced measurable SEO improvements within 60 days. The affiliate program is also excellent: $200+ per referral with aggressive bonuses for volume.",
  },
  {
    name:         'Namecheap',
    category:     'Website & Hosting',
    description:  'Where I register every domain. Cheap, reliable, and the interface is far better than GoDaddy. Their shared hosting is fine for brand-new sites before you need managed infrastructure.',
    rating:       4,
    badge:        'Best Budget Option',
    featured:     false,
    logoLetter:   'N',
    logoColor:    'bg-orange-400/20 text-orange-300',
    affiliateUrl: 'https://namecheap.com',
    whyRecommend: "Namecheap has been my domain registrar for five years with zero issues. At ~$10/year per domain and a clean management interface, there's no reason to pay GoDaddy prices or deal with their upsell-heavy checkout. For brand new sites not yet ready for WP Engine, their shared hosting at $2–3/month is a perfectly acceptable starting point.",
  },

  /* ─── SEO Tools ───────────────────────────────────────────────── */
  {
    name:         'Ahrefs',
    category:     'SEO Tools',
    description:  'The SEO platform I use every single day. Best-in-class keyword research, the largest backlink index, and a site audit tool that finds the issues that actually matter for affiliate sites.',
    rating:       5,
    badge:        'My #1 Pick',
    featured:     true,
    logoLetter:   'A',
    logoColor:    'bg-amber-500/20 text-amber-400',
    affiliateUrl: 'https://ahrefs.com',
    whyRecommend: "I've been using Ahrefs since 2022 and I've tested every major competitor — Semrush, Moz, Surfer. Ahrefs wins for affiliate marketers specifically because of Traffic Potential (not just volume), the Content Gap tool for finding competitor keywords, and the accuracy of their backlink data. The $129/month Lite plan is sufficient for most single-site operators.",
  },
  {
    name:         'Ubersuggest',
    category:     'SEO Tools',
    description:  'The best free starting point for keyword research before you commit to a paid SEO tool. Limited data depth, but the free tier gives you enough to validate a niche and plan your first 10 posts.',
    rating:       3.5,
    badge:        'Best Free Option',
    featured:     false,
    logoLetter:   'U',
    logoColor:    'bg-violet-500/20 text-violet-400',
    affiliateUrl: 'https://neilpatel.com/ubersuggest',
    whyRecommend: "I recommend Ubersuggest specifically to people in the first 30 days of starting a site who aren't ready to commit $129/month to Ahrefs. The free tier is genuinely useful for niche validation and basic keyword research. Once you have 20+ posts published and you're seeing some organic traffic, upgrade to Ahrefs.",
  },

  /* ─── Course Platforms ────────────────────────────────────────── */
  {
    name:         'Teachable',
    category:     'Course Platforms',
    description:  'The course platform I used to sell my first digital product. Dead simple setup, good checkout conversion, and a built-in affiliate program feature so your students can promote for you.',
    rating:       4,
    badge:        null,
    featured:     false,
    logoLetter:   'T',
    logoColor:    'bg-red-500/20 text-red-400',
    affiliateUrl: 'https://teachable.com',
    whyRecommend: "Teachable is the fastest path from 'I have knowledge to sell' to 'I have a live course.' The free plan limits you to one course with transaction fees, but the Basic plan at $39/month removes those fees and is sufficient for most new course creators. Their built-in affiliate management is a bonus most people don't discover until later.",
  },
  {
    name:         'Thinkific',
    category:     'Course Platforms',
    description:  'Teachable\'s main competitor, and genuinely better for creators who want to offer free courses as lead magnets. The free plan is one of the most generous in the space.',
    rating:       4,
    badge:        'Best Free Plan',
    featured:     false,
    logoLetter:   'T',
    logoColor:    'bg-teal-500/20 text-teal-400',
    affiliateUrl: 'https://thinkific.com',
    whyRecommend: "Thinkific's free plan lets you publish unlimited free courses without any transaction fees — which makes it excellent for using a free mini-course as a lead magnet to build your email list. If your strategy involves free educational content that feeds into paid affiliate recommendations, Thinkific handles this better than Teachable.",
  },

  /* ─── Design Tools ─────────────────────────────────────────────── */
  {
    name:         'Canva',
    category:     'Design Tools',
    description:  'The design tool every non-designer affiliate should be using. Pinterest graphics, blog featured images, lead magnet PDFs, and social posts — all in one place with a genuinely good free tier.',
    rating:       4.5,
    badge:        'Best Free Option',
    featured:     false,
    logoLetter:   'C',
    logoColor:    'bg-cyan-500/20 text-cyan-400',
    affiliateUrl: 'https://canva.com',
    whyRecommend: "Canva Pro at $15/month is one of the easiest tool investments to justify for affiliate content creators. The Brand Kit alone (consistent colours, fonts, logos across all designs) is worth it. The free tier is genuinely capable for getting started — I used it for the first year before upgrading.",
  },
  {
    name:         'Adobe Express',
    category:     'Design Tools',
    description:  'Adobe\'s answer to Canva — and a serious competitor. Better font selection and tighter integration with Adobe\'s ecosystem. The free tier includes many premium templates and a solid AI image generator.',
    rating:       4,
    badge:        null,
    featured:     false,
    logoLetter:   'A',
    logoColor:    'bg-red-600/20 text-red-400',
    affiliateUrl: 'https://express.adobe.com',
    whyRecommend: "Adobe Express is worth trying if you already pay for Creative Cloud or you find Canva's template style too generic. The AI tools in Express are more capable than Canva's at time of writing, and the brand template system is excellent for people publishing content at high volume across multiple formats.",
  },
]

/**
 * Mock blog post data.
 * Each post has a `headings` array (for the sidebar ToC) and a `content`
 * HTML string (rendered via dangerouslySetInnerHTML in BlogPostTemplate).
 * h2 id attributes in `content` must match the `id` field in `headings`.
 */

export const CATEGORY_COLORS = {
  'Getting Started': 'bg-accent/15 text-accent',
  'Tool Reviews':    'bg-glow/15 text-glow',
  'Strategy':        'bg-emerald-500/15 text-emerald-400',
  'Income Reports':  'bg-orange-500/15 text-orange-400',
}

export const CATEGORIES = ['All', 'Getting Started', 'Tool Reviews', 'Strategy', 'Income Reports']

export const posts = [
  /* ─── Getting Started ─────────────────────────────────────────── */
  {
    slug:      'how-to-start-affiliate-marketing',
    title:     'How to Start Affiliate Marketing in 2026: A No-BS Beginner\'s Guide',
    category:  'Getting Started',
    date:      'Apr 14, 2026',
    readTime:  '7 min read',
    thumbnail: 'https://picsum.photos/seed/start-affiliate/800/450',
    excerpt:   'Skip the hype. This is the practical, step-by-step path to your first affiliate commission — what to build, what to join, and what to ignore.',
    headings: [
      { id: 'what-affiliate-marketing-actually-is', text: 'What Affiliate Marketing Actually Is' },
      { id: 'picking-a-niche-that-earns',           text: 'Picking a Niche That Earns' },
      { id: 'your-first-traffic-channel',           text: 'Your First Traffic Channel' },
      { id: 'joining-your-first-programs',          text: 'Joining Your First Programs' },
      { id: 'the-30-day-action-plan',               text: 'The 30-Day Action Plan' },
    ],
    content: `
      <h2 id="what-affiliate-marketing-actually-is">What Affiliate Marketing Actually Is</h2>
      <p>Affiliate marketing is simple: you recommend products or services, someone clicks your unique link and buys, and you earn a commission. No inventory, no support tickets, no shipping. The merchant handles the product — you handle the audience.</p>
      <p>Commission rates vary wildly. Physical goods (Amazon, Walmart) typically pay 2–8%. Software and digital products are where it gets interesting — SaaS tools routinely pay 20–40% recurring, meaning you earn every month the customer stays subscribed.</p>

      <h2 id="picking-a-niche-that-earns">Picking a Niche That Earns</h2>
      <p>The best niche sits at the intersection of three things: something you can speak about credibly, a topic where buyers actively search for recommendations, and affiliate programs that actually pay well. Personal finance, software tools, health, and online education consistently hit all three.</p>
      <p>Avoid broad niches on day one. "Make money online" is a bloodbath. "Email marketing tools for e-commerce brands" is a niche you can dominate with 30 solid pieces of content.</p>

      <h2 id="your-first-traffic-channel">Your First Traffic Channel</h2>
      <p>Pick one and go deep. SEO is the highest ROI long-term — a well-ranked post earns while you sleep. YouTube works if you're comfortable on camera. Pinterest sends surprising traffic for lifestyle and home niches. Social media alone rarely converts well for affiliate content because the audience intent is wrong.</p>
      <p>My recommendation: start with SEO-focused blog content. It compounds. A post you write today can earn commissions three years from now.</p>

      <h2 id="joining-your-first-programs">Joining Your First Programs</h2>
      <p>Don't try to join 20 programs at once. Start with 2–3 in your niche. For broad coverage, Amazon Associates is easy to get into and lets you link almost anything. For higher commissions, look at ShareASale, Impact, and PartnerStack for SaaS tools. Most programs are free to join and approve within days.</p>
      <p>Read the terms carefully. Some programs prohibit paid ads, require minimum traffic thresholds, or have short cookie windows. Know what you're signing up for.</p>

      <h2 id="the-30-day-action-plan">The 30-Day Action Plan</h2>
      <p>Week 1: Choose niche, register domain, set up a lightweight WordPress or Webflow site. Week 2: Research 10 keyword-targeted topics using free tools (Google Search Console, Ubersuggest). Week 3: Write and publish your first 3 posts — one beginner guide, one comparison, one tool review. Week 4: Submit to Google Search Console, build one backlink, and sign up for your first affiliate program.</p>
      <p>That's it. The affiliates who succeed aren't smarter — they just start earlier and stay consistent longer. Download my free starter kit for the complete worksheet and tracking spreadsheet.</p>
    `,
  },
  {
    slug:      'choosing-your-niche',
    title:     'Choosing Your Niche: The Framework I Wish I Had on Day One',
    category:  'Getting Started',
    date:      'Apr 6, 2026',
    readTime:  '8 min read',
    thumbnail: 'https://picsum.photos/seed/choose-niche/800/450',
    excerpt:   'Most beginners pick a niche for the wrong reasons and wonder why it never takes off. Here is the decision framework that changes the outcome.',
    headings: [
      { id: 'the-three-niche-criteria',       text: 'The Three Niche Criteria' },
      { id: 'passion-vs-profit',              text: 'Passion vs. Profit: The Real Trade-off' },
      { id: 'validating-before-you-commit',   text: 'Validating Before You Commit' },
      { id: 'sub-niching-for-faster-traction', text: 'Sub-Niching for Faster Traction' },
    ],
    content: `
      <h2 id="the-three-niche-criteria">The Three Niche Criteria</h2>
      <p>A good affiliate niche must satisfy three conditions simultaneously: buyer intent (people in this space actively purchase things), affiliate availability (programs exist with reasonable commissions), and content depth (you can write 50+ distinct, useful pieces without running dry).</p>
      <p>Niches that pass all three: personal finance, SaaS tools, outdoor gear, pet supplies, travel, digital marketing, home improvement. Niches that usually fail one or more: general entertainment, celebrity news, pure hobby content with no monetization angle.</p>

      <h2 id="passion-vs-profit">Passion vs. Profit: The Real Trade-off</h2>
      <p>You don't need to be passionate about your niche — you need to be able to write about it competently and consistently for 12–18 months while results are slow. Passion helps with that, but deep curiosity or professional familiarity works just as well.</p>
      <p>Never pick a niche purely for profit if you find the subject genuinely boring. The content quality will show it, and readers notice. Find the overlap between what you can speak about credibly and what pays.</p>

      <h2 id="validating-before-you-commit">Validating Before You Commit</h2>
      <p>Before buying a domain, spend one hour on validation: search your niche on Google and check if results include affiliate sites (good sign). Look up 5 products in the space on ShareASale or Impact — do programs exist? Search "[niche] + review" on Ahrefs or Ubersuggest and check monthly search volume. If all three check out, you have a viable niche.</p>

      <h2 id="sub-niching-for-faster-traction">Sub-Niching for Faster Traction</h2>
      <p>The narrower you go at the start, the faster you rank and build authority. "Email marketing" is brutal competition. "Email marketing for Shopify stores under $1M revenue" is a niche you can own in 6 months. You can always expand later once you have domain authority and a loyal audience.</p>
      <p>Pick a sub-niche, dominate it, expand. That's the playbook that works in 2026.</p>
    `,
  },

  /* ─── Tool Reviews ────────────────────────────────────────────── */
  {
    slug:      'ahrefs-review-2026',
    title:     'Ahrefs Review 2026: Honest Look After 3 Years of Daily Use',
    category:  'Tool Reviews',
    date:      'Apr 10, 2026',
    readTime:  '10 min read',
    thumbnail: 'https://picsum.photos/seed/ahrefs-review/800/450',
    excerpt:   'Is Ahrefs still worth $129/month in 2026? After three years as a paying customer, here is exactly what it does well, where it falls short, and who should buy it.',
    headings: [
      { id: 'what-ahrefs-does',          text: 'What Ahrefs Does' },
      { id: 'keyword-research',          text: 'Keyword Research: The Strongest Feature' },
      { id: 'site-audit-and-backlinks',  text: 'Site Audit and Backlink Analysis' },
      { id: 'pricing-and-value',         text: 'Pricing and Value Breakdown' },
      { id: 'verdict',                   text: 'Verdict: Who Should Buy It?' },
    ],
    content: `
      <h2 id="what-ahrefs-does">What Ahrefs Does</h2>
      <p>Ahrefs is an all-in-one SEO platform covering keyword research, competitor analysis, backlink tracking, site auditing, and rank tracking. It's the tool I use every single day to find content opportunities, spy on what's ranking in my niche, and diagnose technical SEO issues before they tank traffic.</p>

      <h2 id="keyword-research">Keyword Research: The Strongest Feature</h2>
      <p>Keywords Explorer is best-in-class. You can filter by keyword difficulty, traffic potential, clicks per search, and parent topic — giving you a far more nuanced picture than search volume alone. The "Traffic Potential" metric (which estimates the total traffic a page could get by ranking #1, not just for the seed keyword) is genuinely one of the most useful metrics in SEO.</p>
      <p>I use Content Gap and Competing Domains weekly. Paste three competitor URLs and Ahrefs shows you every keyword they rank for that you don't. This is the fastest way to find content opportunities I've found.</p>

      <h2 id="site-audit-and-backlinks">Site Audit and Backlink Analysis</h2>
      <p>Site Audit crawls your site and surfaces technical issues in priority order. It's not as detailed as Screaming Frog for deep technical work, but for the average affiliate site it catches 90% of what matters — broken links, missing meta descriptions, slow pages, redirect chains.</p>
      <p>Backlink data is Ahrefs' founding strength and it remains excellent. Their index is one of the largest and freshest. If you're doing any outreach or link building, this is the tool.</p>

      <h2 id="pricing-and-value">Pricing and Value Breakdown</h2>
      <p>Lite plan is $129/month — limiting but workable for solo affiliates. Standard at $249 unlocks historical data and more projects. For most affiliate marketers, Lite is enough to start, especially if you're focused on a single site.</p>
      <p>The ROI math is simple: if Ahrefs helps you find one piece of content that ranks and earns $200/month in affiliate commissions, it's paid for itself. Most affiliates see that return within the first 60 days of using it properly.</p>

      <h2 id="verdict">Verdict: Who Should Buy It?</h2>
      <p>Buy Ahrefs if: you're serious about SEO, you're managing more than one site, or you want the best keyword research tool available. Skip it if: you're just starting (use free tools first) or your content strategy doesn't depend on search traffic. For everyone in between, start with a Lite trial and see if the data changes how you plan content.</p>
    `,
  },
  {
    slug:      'convertkit-vs-mailchimp',
    title:     'ConvertKit vs Mailchimp for Affiliate Marketers: Which One Wins?',
    category:  'Tool Reviews',
    date:      'Mar 28, 2026',
    readTime:  '8 min read',
    thumbnail: 'https://picsum.photos/seed/email-tools/800/450',
    excerpt:   'Both are popular. Both are different. Here is a direct comparison focused on what affiliate marketers actually need — automations, deliverability, and affiliate-friendly policies.',
    headings: [
      { id: 'the-key-difference',     text: 'The Key Difference' },
      { id: 'automations',            text: 'Automations: ConvertKit Wins Clearly' },
      { id: 'deliverability',         text: 'Deliverability and Affiliate Policies' },
      { id: 'pricing-comparison',     text: 'Pricing Comparison' },
      { id: 'my-recommendation',      text: 'My Recommendation' },
    ],
    content: `
      <h2 id="the-key-difference">The Key Difference</h2>
      <p>Mailchimp is built for e-commerce brands sending promotional campaigns. ConvertKit is built for content creators running automated email sequences. That fundamental difference shapes every feature decision both platforms makes — and it's why the right choice depends entirely on what you're trying to do.</p>

      <h2 id="automations">Automations: ConvertKit Wins Clearly</h2>
      <p>ConvertKit's visual automation builder is excellent. You can build multi-step sequences, tag subscribers based on link clicks or purchase history, and branch logic in ways that Mailchimp's classic automations simply don't support without paying for premium plans. For an affiliate site's welcome sequence, nurture funnel, and product launch emails, ConvertKit's automation is the stronger tool.</p>

      <h2 id="deliverability">Deliverability and Affiliate Policies</h2>
      <p>This is where Mailchimp loses for affiliates specifically: Mailchimp has banned and suspended affiliate marketing accounts without warning. Their terms of service are ambiguous about affiliate content and they have a history of enforcement that disproportionately hits affiliates. ConvertKit explicitly supports affiliate marketers and their deliverability rates are consistently strong.</p>

      <h2 id="pricing-comparison">Pricing Comparison</h2>
      <p>Mailchimp is free up to 500 contacts, which looks attractive. ConvertKit is free up to 1,000 contacts with limited features. Once you hit 5,000 subscribers, Mailchimp Essentials runs about $75/month; ConvertKit Creator runs about $79/month. Similar cost, but ConvertKit gives you better automations at that tier.</p>

      <h2 id="my-recommendation">My Recommendation</h2>
      <p>For affiliate marketers: ConvertKit, without question. The automation difference matters, the policy risk on Mailchimp is real, and the deliverability is comparable. If you're running a pure e-commerce store without affiliate content, Mailchimp's integrations might tip the balance — but for this site's audience, ConvertKit is the right call.</p>
    `,
  },
  {
    slug:      'thirsty-affiliates-review',
    title:     'Thirsty Affiliates Review: The Link Manager Every Affiliate Needs',
    category:  'Tool Reviews',
    date:      'Mar 18, 2026',
    readTime:  '6 min read',
    thumbnail: 'https://picsum.photos/seed/link-manager/800/450',
    excerpt:   'Raw affiliate links are ugly, untrackable, and fragile. Thirsty Affiliates fixes all three. Here is what it does and whether the Pro version is worth upgrading to.',
    headings: [
      { id: 'what-link-cloaking-actually-does', text: 'What Link Cloaking Actually Does' },
      { id: 'core-features',                    text: 'Core Features Worth Knowing' },
      { id: 'free-vs-pro',                      text: 'Free vs Pro: Is the Upgrade Worth It?' },
      { id: 'final-take',                        text: 'Final Take' },
    ],
    content: `
      <h2 id="what-link-cloaking-actually-does">What Link Cloaking Actually Does</h2>
      <p>Link cloaking converts your raw affiliate URL (which looks like gibberish and screams "ad") into a clean, branded URL like yoursite.com/go/toolname. It makes links look trustworthy, prevents affiliate parameters from being stripped by browsers or ad blockers, and centralises all your affiliate links in one place — so if a program changes their URL, you update one place instead of hunting through 200 posts.</p>

      <h2 id="core-features">Core Features Worth Knowing</h2>
      <p>Thirsty Affiliates runs inside WordPress (there's no SaaS version). You get link groups, automatic keyword linking (it can insert your affiliate link every time you mention a product name), click tracking per link, and geolocation redirects — send US visitors to the US version of an affiliate page and UK visitors to the UK version. That last feature alone can meaningfully lift conversions on international traffic.</p>

      <h2 id="free-vs-pro">Free vs Pro: Is the Upgrade Worth It?</h2>
      <p>The free version covers the essentials: cloaking, basic tracking, and link organisation. Pro ($79/year) adds automatic linking, advanced reporting, CSV export, and Amazon API integration for automatic product image pulls. If you have more than 50 posts or you're heavily promoting Amazon products, Pro pays for itself quickly. For a site just getting started, free is fine.</p>

      <h2 id="final-take">Final Take</h2>
      <p>Thirsty Affiliates is one of those tools I install on every WordPress affiliate site without thinking about it. It's not glamorous, but it saves time, protects commission attribution, and makes links look credible to readers. Start with free, upgrade to Pro when your site has meaningful traffic and 30+ monetised posts.</p>
    `,
  },

  /* ─── Strategy ─────────────────────────────────────────────────── */
  {
    slug:      'content-strategy-affiliate',
    title:     'The Content Strategy That Tripled My Affiliate Revenue in 6 Months',
    category:  'Strategy',
    date:      'Apr 1, 2026',
    readTime:  '11 min read',
    thumbnail: 'https://picsum.photos/seed/content-strategy/800/450',
    excerpt:   'I stopped writing random posts and started building a content cluster system. Here is the exact strategy, the content types, and the results it produced.',
    headings: [
      { id: 'the-random-posting-trap',  text: 'The Random Posting Trap' },
      { id: 'content-clusters',         text: 'The Content Cluster System' },
      { id: 'the-four-content-types',   text: 'The Four Content Types That Convert' },
      { id: 'internal-linking-strategy', text: 'The Internal Linking Strategy' },
      { id: 'results',                  text: 'The Results After 6 Months' },
    ],
    content: `
      <h2 id="the-random-posting-trap">The Random Posting Trap</h2>
      <p>For my first 8 months I published 2 posts a week on whatever keywords looked interesting. Rankings were scattered, traffic was flat, and revenue was embarrassing for the amount of work I'd put in. The problem wasn't quantity — it was that I had no topical authority anywhere. Google couldn't figure out what my site was an expert in.</p>

      <h2 id="content-clusters">The Content Cluster System</h2>
      <p>A content cluster is a hub-and-spoke model: one comprehensive pillar page on a broad topic, surrounded by supporting posts on subtopics that all link back to the pillar. The pillar page targets a competitive broad keyword; the supporting posts target long-tail variations that are easier to rank. Together, they signal deep expertise to Google across the entire topic.</p>
      <p>I restructured my site into four clusters: email marketing tools, affiliate link tracking, niche selection, and income reports. Every new piece of content gets assigned to a cluster before I write a word.</p>

      <h2 id="the-four-content-types">The Four Content Types That Convert</h2>
      <p>Not all posts earn commissions equally. The four that drive the most affiliate revenue, in my experience: (1) Best-of lists ("Best Email Marketing Tools"), (2) direct comparisons ("ConvertKit vs Mailchimp"), (3) honest single-product reviews, and (4) how-to guides that require a specific tool to complete the task. Cluster your content around these formats.</p>

      <h2 id="internal-linking-strategy">The Internal Linking Strategy</h2>
      <p>Every supporting post links to the pillar with keyword-rich anchor text. The pillar links out to every supporting post. New posts link to at least two existing posts in the same cluster. This internal link structure accelerates ranking because it passes authority within the cluster and helps Google crawl the full topic depth efficiently.</p>

      <h2 id="results">The Results After 6 Months</h2>
      <p>Organic traffic went from 1,200 to 4,800 monthly sessions. Affiliate revenue went from $340/month to $1,240/month. The compounding effect is real: the clusters that ranked first continued gaining traffic while I built new ones. The lesson: strategic content beats volume every time.</p>
    `,
  },
  {
    slug:      'email-funnel-strategy',
    title:     'How to Build an Email Funnel That Sells Affiliate Products on Autopilot',
    category:  'Strategy',
    date:      'Mar 22, 2026',
    readTime:  '9 min read',
    thumbnail: 'https://picsum.photos/seed/email-funnel/800/450',
    excerpt:   'An email list is the one affiliate asset you fully own. Here is the five-email sequence structure I use to convert subscribers into buyers without being spammy.',
    headings: [
      { id: 'why-email-beats-social',  text: 'Why Email Beats Social for Affiliates' },
      { id: 'the-lead-magnet',         text: 'The Lead Magnet: Make It Obvious' },
      { id: 'the-five-email-sequence', text: 'The Five-Email Welcome Sequence' },
      { id: 'the-promotion-email',     text: 'Writing the Promotion Email That Converts' },
      { id: 'measuring-performance',   text: 'Measuring What Matters' },
    ],
    content: `
      <h2 id="why-email-beats-social">Why Email Beats Social for Affiliates</h2>
      <p>Social media algorithms decide who sees your content. Email doesn't have an algorithm between you and your audience. A list of 2,000 engaged subscribers consistently outperforms 20,000 Instagram followers for affiliate promotion because the intent, the relationship, and the delivery mechanism are all in your control.</p>

      <h2 id="the-lead-magnet">The Lead Magnet: Make It Obvious</h2>
      <p>Your lead magnet needs to solve a specific problem your ideal reader has right now — not eventually, now. "Free guide to affiliate marketing" is weak. "The exact 7-tool stack I used to earn my first $500 in affiliate commissions" is specific and immediately valuable. The more clearly the title communicates the result, the higher the opt-in rate.</p>

      <h2 id="the-five-email-sequence">The Five-Email Welcome Sequence</h2>
      <p>Email 1 (immediately): Deliver the lead magnet + short personal intro. Email 2 (day 2): Share your biggest lesson or mistake — build trust through vulnerability. Email 3 (day 4): A valuable piece of content with no ask. Email 4 (day 6): Introduce a relevant tool with your honest take — soft affiliate mention. Email 5 (day 8): Direct promotion with social proof and a clear call to action.</p>
      <p>This sequence converts because it earns the right to sell before making the ask. Subscribers who receive value before a pitch are 3–4x more likely to click an affiliate link.</p>

      <h2 id="the-promotion-email">Writing the Promotion Email That Converts</h2>
      <p>The best affiliate promotion emails tell a story, not a pitch. Lead with a problem the reader recognizes. Describe how you encountered it. Explain how the tool/product solved it. Show a specific result. Then link to it. This narrative structure feels like a recommendation from a trusted friend, not an advertisement.</p>

      <h2 id="measuring-performance">Measuring What Matters</h2>
      <p>Track open rate (industry benchmark: 25–40% for good affiliates), click rate on affiliate links (aim for 3–8% of opens), and conversion rate from the affiliate program's dashboard. If opens are high but clicks are low, your email body isn't making the link compelling. If clicks are high but conversions are low, the offer itself or landing page is the problem — not your email.</p>
    `,
  },

  /* ─── Income Reports ───────────────────────────────────────────── */
  {
    slug:      'march-2026-income-report',
    title:     'March 2026 Income Report: $3,240 and What Changed',
    category:  'Income Reports',
    date:      'Apr 5, 2026',
    readTime:  '9 min read',
    thumbnail: 'https://picsum.photos/seed/income-march/800/450',
    excerpt:   'The full breakdown of what earned, what flopped, where I spent money, and the one experiment that accounted for most of the growth.',
    headings: [
      { id: 'the-numbers',          text: 'The Numbers at a Glance' },
      { id: 'what-earned',          text: 'What Earned (And What Did Not)' },
      { id: 'expenses',             text: 'Expenses This Month' },
      { id: 'the-big-experiment',   text: 'The Experiment That Moved the Needle' },
      { id: 'april-goals',          text: 'April Goals' },
    ],
    content: `
      <h2 id="the-numbers">The Numbers at a Glance</h2>
      <p>Total revenue: $3,240. Total expenses: $387. Net profit: $2,853. Traffic: 11,200 sessions (up 18% from February). Email list: 2,840 subscribers (added 290 in March). Page views: 18,400.</p>

      <h2 id="what-earned">What Earned (And What Did Not)</h2>
      <p>ConvertKit affiliate: $1,140 (biggest earner — recurring commissions are the key). Ahrefs affiliate: $520. Amazon Associates: $380 (good volume, weak commissions). Thirsty Affiliates Pro: $220. Two other SaaS tools: $380 combined. Display ads (Mediavine): $600 — passive, consistent, but low ceiling.</p>
      <p>What didn't work: a sponsored post I published for a tool I wasn't convinced by. Click rate was low, conversion rate was basically zero, and I won't do it again. Authenticity isn't just ethical — it's more profitable.</p>

      <h2 id="expenses">Expenses This Month</h2>
      <p>Ahrefs Lite: $129. ConvertKit Creator: $79. WP Engine hosting: $30. Thirsty Affiliates Pro: $7 (amortized annual). Stock imagery: $29. Loom subscription: $12. Miscellaneous tools: $101. Total: $387. Lean operation — I don't believe in over-tooling.</p>

      <h2 id="the-big-experiment">The Experiment That Moved the Needle</h2>
      <p>In mid-February I started publishing one income report per month. The transparency drove a 40% spike in email opt-ins that month, and those new subscribers converted on affiliate offers at a significantly higher rate than cold traffic. Readers who see the income numbers trust the recommendations more because the results are visible. This month's growth is largely downstream of that decision.</p>

      <h2 id="april-goals">April Goals</h2>
      <p>Hit $3,800 in total revenue. Publish 6 posts (2 reviews, 2 strategy, 1 income report, 1 getting started). Grow email list to 3,200 subscribers. Test a paid newsletter tier. Launch the updated free starter kit with the tracking spreadsheet included.</p>
    `,
  },
  {
    slug:      'q1-2026-income-report',
    title:     'Q1 2026 Income Report: $7,840 in 3 Months — The Full Breakdown',
    category:  'Income Reports',
    date:      'Apr 3, 2026',
    readTime:  '12 min read',
    thumbnail: 'https://picsum.photos/seed/income-q1/800/450',
    excerpt:   'Three months of data, the trends that surprised me, the bets that paid off, and an honest look at what held the site back from growing faster.',
    headings: [
      { id: 'q1-totals',            text: 'Q1 Totals' },
      { id: 'revenue-by-source',    text: 'Revenue by Source' },
      { id: 'traffic-analysis',     text: 'Traffic Analysis' },
      { id: 'what-held-me-back',    text: 'What Held Me Back' },
      { id: 'q2-strategy',          text: 'Q2 Strategy' },
    ],
    content: `
      <h2 id="q1-totals">Q1 Totals</h2>
      <p>January: $2,100 | February: $2,500 | March: $3,240 | Q1 Total: $7,840. Net profit after expenses (~$1,100 total): $6,740. The growth trajectory is what I want to talk about more than any single number — 54% growth from January to March in a quarter.</p>

      <h2 id="revenue-by-source">Revenue by Source</h2>
      <p>Recurring SaaS affiliate commissions: $3,800 (48% of total). One-time product affiliate commissions: $1,940 (25%). Display advertising: $1,500 (19%). Sponsored content: $600 (8%) — and I'm reducing this category going forward. Recurring income is the focus because it compounds.</p>

      <h2 id="traffic-analysis">Traffic Analysis</h2>
      <p>Q1 total sessions: 28,600. Top traffic sources: organic search (68%), email (18%), direct (8%), referral (6%). The SEO cluster strategy I implemented in January is clearly showing in the numbers — organic grew from 6,100 sessions in January to 7,600 in March. That's the compounding effect of topical authority building.</p>
      <p>Top earning pages: the ConvertKit vs Mailchimp comparison generated $920 in commissions across Q1 from a single URL. That's the power of high-intent comparison content.</p>

      <h2 id="what-held-me-back">What Held Me Back</h2>
      <p>Honestly: email list growth was slower than it should be. I didn't test new lead magnets in January or February, and the opt-in rate on my main pages drifted down. I also published fewer posts than planned (14 vs a target of 18) because I spent too long on the site redesign. Both are fixable.</p>

      <h2 id="q2-strategy">Q2 Strategy</h2>
      <p>Q2 goal: $15,000 total revenue. To get there: double down on the content clusters that are already ranking, launch two new lead magnets, aggressively grow the email list to 5,000, and add two new high-commission affiliate programs in the SaaS space. I'll publish monthly updates here. If you want the quarterly tracker spreadsheet, it's in the free starter kit.</p>
    `,
  },
]

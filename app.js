/* =========================================================================
       1. CONFIGURATION & CORE CONSTANTS
    ========================================================================= */
    // FORM DELIVERY: submissions are emailed to FORM_RECIPIENT through FormSubmit (formsubmit.co).
    // After you confirm the activation email once, you can replace the address below with the random string FormSubmit sends you, so your email stays hidden.
    const FORM_RECIPIENT = 'ebadurrehman366@gmail.com';
    const FORM_CC = 'nexagendigitalagency@gmail.com';
    const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/' + FORM_RECIPIENT;
    const FORMSUBMIT_PAGE = 'https://formsubmit.co/' + FORM_RECIPIENT;
    const AGENCY_EMAIL = 'nexagendigitalagency@gmail.com';
    const AGENCY_PHONE = '03174289001';

    let currentRoute = 'home';
    let activePillarIdx = 0;
    let activeCaseStudyIdx = 0;
    let activeWhyIdx = 0;
    let activeProcessIdx = 5;
    let activeWorkflowStep = 0;
    let activeServicesFilter = 'all';
    let activePricingFilter = 'all';

    /* =========================================================================
       2. SAFE HELPERS (ICONS, IMAGES, CLIPBOARD, THEME, TOAST)
    ========================================================================= */
    function refreshIcons() {
      try {
        if (window.lucide && typeof window.lucide.createIcons === 'function') {
          window.lucide.createIcons();
        }
      } catch (e) {
        console.warn('Lucide icon render skipped:', e);
      }
    }

    function renderSafeImage(src, alt, className, fallbackLabel) {
      const safeLabel = encodeURIComponent(fallbackLabel || alt || 'NexaGen Digital');
      const fallbackUrl = nxIll(fallbackLabel || alt);
      return `<img src="${src}" alt="${/NexaGen/i.test(alt||'') ? alt : ((alt||'Digital marketing work') + ' | NexaGen Digital Agency')}" loading="lazy" decoding="async" class="${className}" onerror="this.onerror=null;this.src='${fallbackUrl}';" />`;
    }

    function showToast(msg) {
      const box = document.getElementById('toastBox');
      const text = document.getElementById('toastMessage');
      if (!box || !text) return;
      text.textContent = msg;
      box.classList.remove('translate-y-20', 'opacity-0');
      clearTimeout(window._toastTimer);
      window._toastTimer = setTimeout(() => {
        box.classList.add('translate-y-20', 'opacity-0');
      }, 3000);
    }

    window.copyText = function(textToCopy, successMsg) {
      const ta = document.createElement('textarea');
      ta.value = textToCopy;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast(successMsg || 'Copied to clipboard!');
      } catch (e) {
        showToast('Copy unavailable in this browser.');
      } finally {
        document.body.removeChild(ta);
      }
    };

    function initTheme() {
      const saved = localStorage.getItem('nexagen-theme');
      if (saved === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }

    window.toggleTheme = function() {
      const html = document.documentElement;
      const isDark = html.classList.toggle('dark');
      localStorage.setItem('nexagen-theme', isDark ? 'dark' : 'light');
      showToast(isDark ? 'Dark Mode enabled' : 'Light Mode enabled');
    };

    window.toggleMobileMenu = function(open) {
      const drawer = document.getElementById('mobileDrawer');
      if (!drawer) return;
      if (open) {
        drawer.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
      } else {
        drawer.classList.add('hidden');
        document.body.style.overflow = '';
      }
    };

    /* =========================================================================
       3. BOARD MEMBERS (STRICT PRIORITY ORDER: EBAD #1, SULEMAN #2)
    ========================================================================= */
    const BOARD_MEMBERS = [
      {
        priority: '01 · TOP PRIORITY LEADERSHIP',
        name: 'Ebad Ur Rehman',
        role: 'Board Member: Digital Marketing Expert & Brand Growth',
        badge: 'Lead Strategy & Growth',
        initials: 'ER',
        bio: 'Spearheads full-funnel digital marketing architecture, multi-channel paid acquisition, AI-ready SEO/GEO growth systems, and B2B revenue pipelines for high-growth global brands since 2024.',
        specialties: ['SEO / AEO / GEO', 'Multi-Channel PPC', 'Brand Growth Strategy', 'CRM & Funnel Revenue'],
        accent: 'electric'
      },
      {
        priority: '02 · CREATIVE LEADERSHIP',
        name: 'Suleman Ghazi',
        role: 'Board Member: Senior Graphic & Visual Expert',
        badge: 'Creative & Visual Direction',
        initials: 'SG',
        bio: 'Directs visual identity systems, high-converting ad creative production, premium graphic design, and motion storytelling that turn attention into unmistakable brand equity.',
        specialties: ['Brand Identity Systems', 'Senior Graphic Design', 'Ad Creative Direction', 'Visual Storytelling'],
        accent: 'cyan'
      }
    ];

    /* =========================================================================
       4. SERVICE CATEGORIES DATA (3 DEDICATED HUBS)
    ========================================================================= */
    const SERVICE_CATEGORIES = [
      {
        slug: 'growth',
        name: 'Growth & Performance Marketing',
        shortName: 'Growth & Ads',
        tagline: 'Compound organic search authority, paid media ROAS, and verified B2B lead pipelines.',
        heroImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80',
        kpis: [
          { value: '3.8x', label: 'Avg. Blended ROAS' },
          { value: '240%', label: 'Organic Traffic Lift' },
          { value: '98.4%', label: 'Email Deliverability' }
        ],
        pillars: [
          { title: 'Search & AI Visibility', desc: 'Dominate traditional Google SERPs alongside ChatGPT, Perplexity, and AI Overviews.' },
          { title: 'Full-Funnel Paid Media', desc: 'Cross-channel campaigns engineered around net-new revenue rather than vanity clicks.' },
          { title: 'Outbound Pipeline Fuel', desc: 'Verified decision-maker databases paired with authenticated high-inbox email sequences.' }
        ]
      },
      {
        slug: 'web-tech',
        name: 'Web Engineering & Automation',
        shortName: 'Web & Tech',
        tagline: 'High-velocity storefronts, custom web apps, and automated HubSpot/Salesforce revenue engines.',
        heroImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80',
        kpis: [
          { value: '96+', label: 'Core Web Vitals Score' },
          { value: '42%', label: 'Faster Lead Response' },
          { value: '100%', label: 'Client Code Ownership' }
        ],
        pillars: [
          { title: 'Conversion-First Architecture', desc: 'Every Shopify, WordPress, and custom build is designed to maximize checkout and lead conversion.' },
          { title: 'Zero-Friction RevOps', desc: 'Automated HubSpot & Salesforce workflows eliminate manual data entry and leaked deals.' },
          { title: 'Enterprise Reliability', desc: 'Clean codebases, airtight tracking pixels, and continuous technical performance monitoring.' }
        ]
      },
      {
        slug: 'brand-creative',
        name: 'Brand, Social & Visual Studio',
        shortName: 'Brand & Creative',
        tagline: 'Category-defining brand positioning, thumb-stopping design, social growth, and studio video editing.',
        heroImage: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=1400&q=80',
        kpis: [
          { value: '4.2x', label: 'Creative CTR Uplift' },
          { value: '180%', label: 'Social Reach Growth' },
          { value: '48hr', label: 'Agile Creative Turnaround' }
        ],
        pillars: [
          { title: 'Unmistakable Brand Equity', desc: 'Cohesive logos, typography, messaging playbooks, and visual systems led by senior creative direction.' },
          { title: 'Performance-Driven Design', desc: 'Social carousels, ad creatives, and pitch decks crafted to stop the scroll and drive clicks.' },
          { title: 'Retention-Focused Video', desc: 'Short-form Reels, TikToks, paid video ads, and motion graphics engineered for high watch-time.' }
        ]
      }
    ];

    /* =========================================================================
       5. ALL 10 CORE SERVICES DATA (EXACT TITLES + RICH SUBPAGE CONTENT)
    ========================================================================= */
    const SERVICES = [
      {
        slug: 'seo',
        title: 'SEO',
        shortTitle: 'SEO',
        category: 'growth',
        categoryLabel: 'Growth & Ads',
        icon: 'search',
        heroImage: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=1200&q=80',
        mockupImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
        tagline: 'Dominate Google rankings and AI search answers (AEO & GEO) with technical precision and authority content.',
        overview: 'Modern search goes far beyond basic keywords. We engineer technical site architecture, topical content clusters, local Google Business Profiles, and Generative Engine Optimization so your brand wins both organic clicks and AI citations.',
        kpis: [
          { value: '+240%', label: 'Avg. Organic Traffic' },
          { value: 'Top 3', label: 'High-Intent Rankings' },
          { value: 'AEO/GEO', label: 'AI Search Ready' }
        ],
        deliverables: [
          'On-Page, Off-Page & Technical SEO Audits',
          'Answer Engine (AEO) & Generative Engine Optimization (GEO)',
          'Local SEO & Google Business Profile Management',
          'Multi-Cluster Content Strategy & Authority Link Building',
          'Core Web Vitals, Schema Markup & Crawl Optimization',
          'Monthly Looker Studio Ranking & Revenue Reporting'
        ],
        challenges: [
          'Stagnant rankings despite publishing regular blog posts',
          'Technical crawl errors, slow pages, and weak site hierarchy',
          'Invisible in ChatGPT, Perplexity, and Google AI Overviews'
        ],
        advantages: [
          'Revenue-focused keyword clusters mapped to buyer intent',
          'Full technical Screaming Frog & GSC remediation in Month 1',
          'Structured entity & schema signals engineered for AI citations'
        ],
        roadmap: [
          { phase: 'Days 1–30', title: 'Technical Audit & Quick Wins', desc: 'Deep crawl diagnostics, GSC/GA4 calibration, Core Web Vitals fixes, and high-intent keyword mapping.' },
          { phase: 'Days 31–60', title: 'Content Clusters & On-Page', desc: 'Deploy pillar pages, semantic internal linking, local GBP optimization, and schema markup.' },
          { phase: 'Days 61–90', title: 'Authority & AI Search Scale', desc: 'High-DR digital PR backlinks, AEO/GEO citation expansion, and conversion rate refinement.' }
        ],
        tools: ['Semrush', 'Ahrefs', 'Screaming Frog', 'Google Search Console', 'GA4', 'Looker Studio'],
        faqs: [
          { q: 'How long does it take to see measurable SEO results?', a: 'Technical fixes and quick-win keyword optimizations typically lift impressions within 30–45 days, while compounding page-one rankings and revenue growth accelerate between months 3 and 6.' },
          { q: 'What is AEO and GEO optimization?', a: 'Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) structure your content, schema, and brand citations so platforms like ChatGPT, Gemini, and Google AI Overviews recommend your business.' }
        ]
      },
      {
        slug: 'web-development',
        title: 'Web Development ( Shopify , wordpress & Custom )',
        shortTitle: 'Web Development',
        category: 'web-tech',
        categoryLabel: 'Web & Tech',
        icon: 'code-2',
        heroImage: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1200&q=80',
        mockupImage: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1000&q=80',
        tagline: 'Lightning-fast Shopify stores, custom WordPress sites, and bespoke web applications built to convert.',
        overview: 'Your website is your highest-leverage salesperson. We design and engineer conversion-focused Shopify e-commerce stores, scalable WordPress/WooCommerce platforms, and custom full-stack web apps with sub-second speed and clean SEO foundations.',
        kpis: [
          { value: '96+', label: 'PageSpeed Score' },
          { value: '+38%', label: 'Checkout Conversion' },
          { value: '100%', label: 'Mobile Responsive' }
        ],
        deliverables: [
          'Custom High-Converting Shopify & WooCommerce Storefronts',
          'Responsive WordPress Design & Custom Theme Architecture',
          'Full-Stack Custom Web Applications & Landing Pages',
          'Core Web Vitals Speed Optimization & Security Hardening',
          'Payment Gateway, Shipping & CRM API Integrations',
          'Post-Launch Maintenance, QA & Conversion Testing'
        ],
        challenges: [
          'Slow, bloated templates that hurt paid ad ROAS and SEO',
          'Clunky mobile checkout flows causing cart abandonment',
          'Rigid themes that break whenever you try to scale features'
        ],
        advantages: [
          'Bespoke UX wireframes engineered for mobile-first conversions',
          'Clean, modular code with 95+ Lighthouse performance scores',
          'Full 100% ownership of your codebase, store, and hosting'
        ],
        roadmap: [
          { phase: 'Days 1–30', title: 'UX Wireframes & Architecture', desc: 'Information architecture, high-fidelity UI design, and tech stack specification.' },
          { phase: 'Days 31–60', title: 'Development & Integrations', desc: 'Frontend/backend build, Shopify/WordPress catalog setup, payment gateways, and tracking pixels.' },
          { phase: 'Days 61–90', title: 'QA, Launch & CRO Tuning', desc: 'Cross-device testing, speed optimization, zero-downtime launch, and heatmap conversion refinement.' }
        ],
        tools: ['Shopify Plus', 'WordPress', 'WooCommerce', 'React / Tailwind', 'Figma', 'Cloudflare'],
        faqs: [
          { q: 'Should I choose Shopify, WordPress, or a Custom build?', a: 'We recommend Shopify for scaling D2C e-commerce, WordPress for content-heavy service businesses, and Custom React/Node builds for SaaS or unique workflows, and we guide you honestly during discovery.' },
          { q: 'Will my new website be SEO-friendly out of the box?', a: 'Yes. Every site ships with clean semantic HTML, dynamic meta tags, XML sitemaps, schema markup, compressed WebP imagery, and GA4/GTM tracking pre-configured.' }
        ]
      },
      {
        slug: 'ppc',
        title: 'PPC ( Google, Bing, Meta, Chatgpt, Pinterest & Linkedin )',
        shortTitle: 'Multi-Channel PPC',
        category: 'growth',
        categoryLabel: 'Growth & Ads',
        icon: 'trending-up',
        heroImage: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80',
        mockupImage: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1000&q=80',
        tagline: 'Precision-engineered paid acquisition across Search, Social, B2B, and emerging AI ad placements.',
        overview: 'Stop burning ad spend on broad targeting and unverified clicks. We architect segmented campaign structures across Google, Bing, Meta, ChatGPT Ads, Pinterest, and LinkedIn with server-side conversion tracking and ruthless ROAS optimization.',
        kpis: [
          { value: '4.1x', label: 'Target Blended ROAS' },
          { value: '-34%', label: 'Lower Cost Per Lead' },
          { value: '6', label: 'Ad Ecosystems Managed' }
        ],
        deliverables: [
          'Search & Shopping Campaign Architecture (Google & Bing Ads)',
          'Paid Social Funnels (Meta, LinkedIn & Pinterest Ads)',
          'Emerging AI Search Ad Placements (ChatGPT Ads)',
          'Server-Side CAPI, Pixel Setup & Conversion Tracking',
          'Negative Keyword Sculpting & Weekly Bid Optimization',
          'High-Converting Ad Copy & Creative Testing Frameworks'
        ],
        challenges: [
          'Rising CPCs and wasted spend on irrelevant search terms',
          'Broken pixel tracking leading to blind algorithm bidding',
          'Ad fatigue from running the same creatives for months'
        ],
        advantages: [
          'Granular SKAG/STAG ad groups with strict negative keyword lists',
          'Verified server-side CAPI + GTM conversion attribution',
          'Bi-weekly creative testing sprints led by our in-house design studio'
        ],
        roadmap: [
          { phase: 'Days 1–30', title: 'Audit, Tracking & Launch', desc: 'Account restructure, pixel/CAPI verification, audience segmentation, and initial ad launch.' },
          { phase: 'Days 31–60', title: 'Creative & Bid Optimization', desc: 'Cut wasted spend, scale winning ad sets, and launch retargeting & lookalike funnels.' },
          { phase: 'Days 61–90', title: 'Omnichannel Scale', desc: 'Expand winning offers across Bing, LinkedIn, Pinterest, and ChatGPT Ads for maximum share of voice.' }
        ],
        tools: ['Google Ads', 'Meta Ads Manager', 'Microsoft Advertising', 'LinkedIn Campaign Manager', 'Pinterest Ads', 'GTM'],
        faqs: [
          { q: 'Do we pay ad spend directly to the ad platforms?', a: 'Yes. You own your ad accounts 100% and pay Google, Meta, or LinkedIn directly, while NexaGen manages strategy, creatives, and daily optimization.' },
          { q: 'Can you manage both B2B lead gen and D2C e-commerce ads?', a: 'Absolutely. We tailor funnel mechanics, using Google Search + LinkedIn for B2B pipelines and Meta + Google Shopping + Pinterest for e-commerce ROAS.' }
        ]
      },
      {
        slug: 'email-marketing',
        title: 'Email Marketing',
        shortTitle: 'Email Marketing',
        category: 'growth',
        categoryLabel: 'Growth & Ads',
        icon: 'mail',
        heroImage: 'https://images.unsplash.com/photo-1596526131083-e8c633c948d2?auto=format&fit=crop&w=1200&q=80',
        mockupImage: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&w=1000&q=80',
        tagline: 'High-deliverability automated lifecycle flows, retention newsletters, and B2B outbound sequences.',
        overview: 'Turn one-time visitors and cold prospects into repeat buyers. We pair airtight technical authentication (SPF, DKIM, DMARC) with persuasive copywriting and automated Brevo, Mailchimp, and Klaviyo flows that generate predictable revenue on autopilot.',
        kpis: [
          { value: '98.4%', label: 'Primary Inbox Rate' },
          { value: '32%+', label: 'Avg. Open Rate' },
          { value: '28%', label: 'Revenue From Email' }
        ],
        deliverables: [
          'Automated Drip Sequences & Lifecycle Flows (Brevo & Mailchimp)',
          'High-Converting B2B Cold Outreach & Newsletter Campaigns',
          'Full Domain Deliverability Setup (SPF, DKIM & DMARC)',
          'A/B Testing, List Segmentation & Retention Analytics',
          'Custom Responsive HTML Email Templates',
          'Abandoned Cart, Win-Back & VIP Loyalty Automations'
        ],
        challenges: [
          'Campaigns landing in Spam or Promotions tabs',
          'Generic blasts with low open and click-through rates',
          'No automated follow-up for abandoned carts or cold leads'
        ],
        advantages: [
          'Complete DNS authentication & domain warm-up protocols',
          'Behavior-triggered segmentation tailored to buyer stage',
          'Conversion-tested copy paired with sleek branded templates'
        ],
        roadmap: [
          { phase: 'Days 1–30', title: 'Deliverability & Core Flows', desc: 'SPF/DKIM/DMARC setup, list hygiene, and Welcome + Abandoned Cart automations.' },
          { phase: 'Days 31–60', title: 'Campaign Cadence & A/B Tests', desc: 'Weekly newsletter engine, subject-line split testing, and VIP segmentation.' },
          { phase: 'Days 61–90', title: 'LTV Maximization', desc: 'Win-back triggers, cross-sell automations, and deep attribution reporting.' }
        ],
        tools: ['Brevo', 'Mailchimp', 'Klaviyo', 'Instantly', 'MXToolbox', 'Postmark'],
        faqs: [
          { q: 'Can you fix our emails going to spam?', a: 'Yes. We audit your DNS records, configure SPF, DKIM, and DMARC policies, scrub inactive contacts, and warm your sending reputation.' },
          { q: 'Do you write the copy and design the email templates?', a: 'Yes, every campaign includes conversion copywriting, custom branded HTML/visual design, and mobile dark-mode QA.' }
        ]
      },
      {
        slug: 'lead-generation',
        title: 'Lead Generation & Data Hunting',
        shortTitle: 'Lead Gen & Data',
        category: 'growth',
        categoryLabel: 'Growth & Ads',
        icon: 'database',
        heroImage: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80',
        mockupImage: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80',
        tagline: 'Verified B2B decision-maker contact mining, Sales Navigator prospecting, and automated enrichment.',
        overview: 'Your sales team should spend time closing deals, not hunting for outdated phone numbers. We build laser-targeted ICP prospect lists, verify every email through multi-step validation, and automate enrichment workflows via n8n, Make.com, and Hunter.io.',
        kpis: [
          { value: '99%', label: 'Email Verification' },
          { value: '3.5x', label: 'Sales Pipeline Speed' },
          { value: 'Zero', label: 'Bounce Waste' }
        ],
        deliverables: [
          'Targeted B2B Decision-Maker Contact & Email Mining',
          'LinkedIn Sales Navigator Prospecting & Account Lists',
          'Automated Scraping & Enrichment Workflows (n8n, Make & Hunter.io)',
          'Verified, CRM-Ready Lead Databases (CSV / Direct Sync)',
          'Technographic & Firmographic Account Research',
          'Multi-Channel Outbound Prospecting Playbooks'
        ],
        challenges: [
          'High bounce rates from stale, scraped contact lists',
          'Sales reps wasting 15+ hours/week on manual prospecting',
          'Generic outreach missing key C-suite decision makers'
        ],
        advantages: [
          'Triple-verified direct emails and LinkedIn profiles',
          'Custom automated enrichment pipelines built in Make & n8n',
          'Segmented by industry, headcount, tech stack, and buying signals'
        ],
        roadmap: [
          { phase: 'Days 1–30', title: 'ICP Mapping & First List Drop', desc: 'Define ideal buyer personas, build Sales Navigator filters, and deliver verified starter batches.' },
          { phase: 'Days 31–60', title: 'Automated Enrichment Engine', desc: 'Deploy Make.com/n8n workflows syncing fresh leads directly into your CRM or outreach tool.' },
          { phase: 'Days 61–90', title: 'Intent-Driven Pipeline Scale', desc: 'Layer hiring signals, funding alerts, and tech-stack triggers for highest reply rates.' }
        ],
        tools: ['LinkedIn Sales Navigator', 'Hunter.io', 'Apollo.io', 'Make.com', 'n8n', 'ZeroBounce'],
        faqs: [
          { q: 'How do you guarantee lead accuracy?', a: 'Every lead goes through multi-layer SMTP verification and manual QA sampling so your bounce rate stays below 1–2%.' },
          { q: 'Can you push leads straight into our HubSpot or Salesforce CRM?', a: 'Yes! We format and automate direct API syncs so new prospects appear cleanly inside your CRM with custom tags.' }
        ]
      },
      {
        slug: 'crm-automation',
        title: 'CRM Automation ( Hubspot, Salesforce )',
        shortTitle: 'CRM Automation',
        category: 'web-tech',
        categoryLabel: 'Web & Tech',
        icon: 'workflow',
        heroImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
        mockupImage: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?auto=format&fit=crop&w=1000&q=80',
        tagline: 'Automated HubSpot & Salesforce pipelines, AI support chatbots, and zero-leak revenue operations.',
        overview: 'Disconnected tools leak revenue every single day. We architect clean HubSpot and Salesforce deal stages, automated lead scoring, instant follow-up workflows, third-party API syncs, and custom AI chatbots so every inquiry is captured and nurtured.',
        kpis: [
          { value: '75%', label: 'Less Manual Admin' },
          { value: '<2 min', label: 'Automated Lead Reply' },
          { value: '360°', label: 'Pipeline Visibility' }
        ],
        deliverables: [
          'End-to-End Pipeline Architecture & Deal Stage Setup',
          'Automated Lead Routing, Scoring & Follow-Up Workflows',
          'Third-Party Tool Integrations & Webhook/API Syncing',
          'Custom Executive Reporting Dashboards',
          'Custom AI Customer Support & Qualification Chatbots',
          'Team Onboarding, Playbooks & Data Migration'
        ],
        challenges: [
          'Leads slipping through spreadsheets and unmonitored inboxes',
          'Messy CRM data with duplicate contacts and no attribution',
          'Slow manual follow-ups causing hot prospects to go cold'
        ],
        advantages: [
          'Clean HubSpot & Salesforce architecture tailored to your sales cycle',
          'Instant automated routing, Slack/WhatsApp alerts, and follow-up tasks',
          'AI chatbots qualifying visitors 24/7 and booking calls automatically'
        ],
        roadmap: [
          { phase: 'Days 1–30', title: 'Audit & Pipeline Blueprint', desc: 'Map sales stages, clean legacy records, and establish custom properties and lead scoring.' },
          { phase: 'Days 31–60', title: 'Workflow & AI Deployment', desc: 'Launch automated sequences, website-to-CRM webhooks, and AI support/qualification bots.' },
          { phase: 'Days 61–90', title: 'Dashboards & Team Enablement', desc: 'Deliver C-suite revenue dashboards, train sales reps, and optimize conversion bottlenecks.' }
        ],
        tools: ['HubSpot CRM', 'Salesforce', 'Botpress Cloud', 'Make.com', 'n8n', 'Zapier'],
        faqs: [
          { q: 'Can you migrate our existing spreadsheets into HubSpot or Salesforce?', a: 'Yes. We deduplicate, normalize, and import your legacy customer and deal data without interrupting daily operations.' },
          { q: 'Do you build custom AI chatbots connected to our CRM?', a: 'Yes, we build trained AI assistants that answer FAQs, capture lead info, and push qualified prospects straight into your CRM.' }
        ]
      },
      {
        slug: 'social-media',
        title: 'Social Media Management',
        shortTitle: 'Social Media',
        category: 'brand-creative',
        categoryLabel: 'Brand & Creative',
        icon: 'share-2',
        heroImage: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1200&q=80',
        mockupImage: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=1000&q=80',
        tagline: 'Consistent multi-platform storytelling, community building, and organic audience growth.',
        overview: 'Build a loyal audience that trusts your brand before they ever see an ad. We handle content calendars, platform-native copywriting, daily scheduling, community engagement, and monthly analytics across Instagram, LinkedIn, Facebook, TikTok, and Pinterest.',
        kpis: [
          { value: '+185%', label: 'Organic Reach Lift' },
          { value: '4.8%', label: 'Avg. Engagement Rate' },
          { value: '5+', label: 'Platforms Managed' }
        ],
        deliverables: [
          'Multi-Platform Content Calendar & Daily Scheduling',
          'Community Engagement, Group Outreach & Brand Growth',
          'Platform-Specific Copywriting & Trend Integration',
          'Monthly Audience Growth & Engagement Reporting',
          'Hashtag, SEO Caption & Bio Optimization',
          'Coordinated Creative Direction with Design & Video Teams'
        ],
        challenges: [
          'Inconsistent posting schedules that kill algorithmic reach',
          'Generic content that gets zero saves, shares, or DMs',
          'No clear link between social activity and inbound leads'
        ],
        advantages: [
          'Dedicated monthly content pillars engineered for saves & shares',
          'Active community management turning comments into conversations',
          'Seamless collaboration with our graphic design & video editors'
        ],
        roadmap: [
          { phase: 'Days 1–30', title: 'Audit & Content Engine', desc: 'Profile optimization, competitor analysis, visual grid refresh, and Month 1 calendar approval.' },
          { phase: 'Days 31–60', title: 'Momentum & Community', desc: 'Consistent Reels, carousels, LinkedIn thought leadership, and proactive engagement sprints.' },
          { phase: 'Days 61–90', title: 'Viral Hooks & Lead Loops', desc: 'Double down on top-performing formats, DM automation funnels, and monthly KPI scaling.' }
        ],
        tools: ['Meta Business Suite', 'LinkedIn', 'TikTok Studio', 'Buffer', 'Metricool', 'Canva / Adobe'],
        faqs: [
          { q: 'Do I get to approve posts before they go live?', a: 'Always. We share your complete monthly content calendar in advance for easy feedback and one-click approval.' },
          { q: 'Which social platforms do you manage?', a: 'We manage Instagram, Facebook, LinkedIn, TikTok, Pinterest, and X, tailoring every asset to each platform’s native format.' }
        ]
      },
      {
        slug: 'brand-identity',
        title: 'Brand Identity & Strategy',
        shortTitle: 'Brand Identity',
        category: 'brand-creative',
        categoryLabel: 'Brand & Creative',
        icon: 'sparkles',
        heroImage: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=80',
        mockupImage: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=1000&q=80',
        tagline: 'Category-defining brand positioning, custom visual identity systems, and executive brand guidelines.',
        overview: 'Memorable brands command premium pricing. Led jointly by Ebad Ur Rehman (Brand Growth) and Suleman Ghazi (Senior Visual Direction), we craft strategic market positioning, iconic logos, typography systems, and comprehensive brand books.',
        kpis: [
          { value: '100%', label: 'Original Vector IP' },
          { value: '3x', label: 'Brand Recall Lift' },
          { value: 'Full', label: 'Brand Guideline Book' }
        ],
        deliverables: [
          'Brand Positioning, Messaging & Competitive Analysis',
          'Complete Visual Identity Systems (Logo, Typography & Palette)',
          'Comprehensive Brand Guidelines & Tone-of-Voice Playbooks',
          'Go-To-Market & Multi-Channel Growth Roadmaps',
          'Stationery, Social Kits & Branded Presentation Templates',
          'Full Editable Source Files (SVG, AI, EPS, PDF, PNG)'
        ],
        challenges: [
          'Blending in with competitors using generic logos and colors',
          'Inconsistent visuals across website, ads, and pitch decks',
          'Unclear messaging that fails to communicate premium value'
        ],
        advantages: [
          'Strategy-first positioning backed by real market & audience research',
          'Senior visual direction delivering timeless, scalable logo marks',
          'Complete brand book ensuring consistency across every touchpoint'
        ],
        roadmap: [
          { phase: 'Days 1–30', title: 'Discovery & Positioning', desc: 'Stakeholder interviews, competitor whitespace audit, and core brand messaging framework.' },
          { phase: 'Days 31–60', title: 'Visual Identity Craft', desc: 'Logo concepts, color systems, typography pairing, and real-world brand mockups.' },
          { phase: 'Days 61–90', title: 'Brand Book & Rollout', desc: 'Final master guideline book, social & web launch assets, and source file handover.' }
        ],
        tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Figma', 'Adobe InDesign', 'Miro'],
        faqs: [
          { q: 'What files do we receive upon completion?', a: 'You receive all print and digital formats, AI, EPS, SVG, PDF, high-res transparent PNGs, dark/light variations, and your PDF Brand Guidelines Book.' },
          { q: 'Can you refresh our existing brand without losing recognition?', a: 'Yes! We offer both full from-scratch brand builds and strategic brand evolutions that modernize your look while preserving customer equity.' }
        ]
      },
      {
        slug: 'graphic-designing',
        title: 'Graphic Designing',
        shortTitle: 'Graphic Designing',
        category: 'brand-creative',
        categoryLabel: 'Brand & Creative',
        icon: 'pen-tool',
        heroImage: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1200&q=80',
        mockupImage: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1000&q=80',
        tagline: 'Thumb-stopping ad creatives, social carousels, product mockups, and executive marketing collateral.',
        overview: 'Directed by Senior Graphic & Visual Expert Suleman Ghazi, our design studio produces high-converting static ad creatives, scroll-stopping social carousels, realistic product mockups, investor pitch decks, and print-ready marketing assets.',
        kpis: [
          { value: '+64%', label: 'Ad Creative CTR' },
          { value: '48hr', label: 'Avg. Asset Turnaround' },
          { value: '4K+', label: 'Print & Web Ready' }
        ],
        deliverables: [
          'High-Converting Social Media Carousels & Ad Creatives',
          'Product Mockups, Packaging & Marketing Collateral',
          'Custom Pitch Decks, Infographics & Newsletter Graphics',
          'Print & Digital Brand Assets (Adobe Photoshop & Illustrator)',
          'E-Commerce Listing Graphics & A+ Storefront Visuals',
          'AI-Enhanced Concept Visuals & Photo Retouching'
        ],
        challenges: [
          'Low ad CTR caused by cluttered, amateurish visuals',
          'Slow freelancers missing campaign launch deadlines',
          'Off-brand graphics diluting customer trust'
        ],
        advantages: [
          'Performance-psychology layouts engineered to win clicks',
          'Senior creative QA on every pixel before delivery',
          'Fast, reliable turnaround for ongoing campaigns and launches'
        ],
        roadmap: [
          { phase: 'Days 1–30', title: 'Creative Audit & Templates', desc: 'Establish brand visual guardrails, ad creative frameworks, and core social templates.' },
          { phase: 'Days 31–60', title: 'High-Velocity Production', desc: 'Weekly drops of performance ad creatives, carousels, product mockups, and email visuals.' },
          { phase: 'Days 61–90', title: 'Data-Backed Iteration', desc: 'Analyze top-converting designs with the PPC team and iterate winning visual angles.' }
        ],
        tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Figma', 'Adobe InDesign', 'Blender / Mockups'],
        faqs: [
          { q: 'Can we hire you for a monthly graphic design retainer?', a: 'Yes! Most clients bundle ongoing ad creatives, social carousels, and marketing graphics into a predictable monthly retainer.' },
          { q: 'Do you design both digital ads and print packaging?', a: 'Yes, we deliver RGB web/social formats alongside CMYK print-ready files with bleed and die-lines.' }
        ]
      },
      {
        slug: 'video-editing',
        title: 'Video Editing',
        shortTitle: 'Video Editing',
        category: 'brand-creative',
        categoryLabel: 'Brand & Creative',
        icon: 'video',
        heroImage: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80',
        mockupImage: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=1000&q=80',
        tagline: 'Retention-engineered Reels, TikToks, paid video ads, motion graphics, and 3D product animations.',
        overview: 'Video dominates every modern feed. We transform raw footage and product assets into high-retention short-form Reels, UGC ad variations, corporate brand films, kinetic typography, and crisp sound-designed edits built to hold attention past the 3-second hook.',
        kpis: [
          { value: '3.2x', label: 'Watch-Time Retention' },
          { value: '4K', label: 'Cinema-Grade Mastering' },
          { value: '9:16 & 16:9', label: 'Multi-Ratio Exports' }
        ],
        deliverables: [
          'Short-Form Social Reels, TikToks & YouTube Shorts',
          'Promotional Brand Videos & Paid Ad Video Creatives',
          'Motion Graphics, Kinetic Typography & Sound Design',
          '3D Product Animations & AI-Enhanced Visual Storytelling',
          'Hook Variations (3-Second Scroll Stoppers) for Paid Ads',
          'Color Grading, Dynamic Captions & Multi-Ratio Mastering'
        ],
        challenges: [
          'Viewers scrolling past within the first 2 seconds',
          'Flat pacing, dull captions, and mismatched audio levels',
          'Unusable raw footage sitting untouched on hard drives'
        ],
        advantages: [
          'Hook-first storytelling structured for maximum watch retention',
          'Custom motion graphics, crisp SFX, and branded dynamic captions',
          'Multiple hook variations exported ready for Meta/TikTok A/B tests'
        ],
        roadmap: [
          { phase: 'Days 1–30', title: 'Style Guide & Hook Bank', desc: 'Define motion graphics style, caption typography, pacing rules, and initial video edits.' },
          { phase: 'Days 31–60', title: 'Consistent Video Output', desc: 'Weekly short-form Reels, paid ad creatives, and product showcase animations.' },
          { phase: 'Days 61–90', title: 'Retention & ROAS Optimization', desc: 'Analyze thumb-stop ratios and hold rates to double down on top-converting video styles.' }
        ],
        tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'CapCut Pro', 'Blender 3D'],
        faqs: [
          { q: 'How do we send our raw footage?', a: 'Simply drop footage into your dedicated Google Drive or Frame.io folder, we handle ingestion, editing, sound design, and review links.' },
          { q: 'Can you create video ads even if we only have product photos?', a: 'Yes! We combine motion graphics, 3D mockups, kinetic typography, stock B-roll, and AI-assisted scenes to build high-converting video ads.' }
        ]
      }
    ];

    /* =========================================================================
       6. HOMEPAGE INTERACTIVE DATA (PILLARS, CASE STUDIES, WHY, PROCESS, REVIEWS, FAQS)
    ========================================================================= */
    const SOLUTION_PILLARS = [
      {
        title: 'SEO & AI Search',
        short: 'SEO / AEO',
        icon: 'search',
        colorClass: 'from-electric to-blue-600',
        tintClass: 'bg-blue-50 dark:bg-blue-950/50 text-electric dark:text-blue-300 border-blue-200/80 dark:border-blue-800/60',
        desc: 'Capture compounding high-intent traffic across Google Search, Local Maps, and AI answer engines (ChatGPT, Gemini, Perplexity) with technical precision.',
        points: ['Technical & On-Page SEO Audits', 'AEO & Generative Engine Optimization', 'Multi-Cluster Authority Content', 'Local SEO & Google Business Profile'],
        route: 'service/seo'
      },
      {
        title: 'Web & E-Commerce',
        short: 'Web Dev',
        icon: 'code-2',
        colorClass: 'from-indigo-600 to-electric',
        tintClass: 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-300 border-indigo-200/80 dark:border-indigo-800/60',
        desc: 'Launch blazing-fast Shopify stores, custom WordPress platforms, and bespoke full-stack web apps engineered from the ground up for conversions.',
        points: ['Shopify & WooCommerce Storefronts', 'Custom WordPress Architecture', 'Full-Stack Web Apps & Landers', '95+ Core Web Vitals Speed'],
        route: 'service/web-development'
      },
      {
        title: 'Multi-Channel PPC',
        short: 'Paid Ads',
        icon: 'trending-up',
        colorClass: 'from-cyan-600 to-electric',
        tintClass: 'bg-cyan-50 dark:bg-cyan-950/50 text-cyan-700 dark:text-cyan-300 border-cyan-200/80 dark:border-cyan-800/60',
        desc: 'Scale predictable customer acquisition across Google, Bing, Meta, ChatGPT Ads, Pinterest, and LinkedIn with airtight tracking and ROAS focus.',
        points: ['Google & Bing Search/Shopping', 'Meta, LinkedIn & Pinterest Ads', 'Emerging ChatGPT Ad Placements', 'Server-Side CAPI & ROAS Scaling'],
        route: 'service/ppc'
      },
      {
        title: 'CRM & Lead Gen',
        short: 'RevOps',
        icon: 'workflow',
        colorClass: 'from-violet-600 to-indigo-600',
        tintClass: 'bg-violet-50 dark:bg-violet-950/50 text-violet-700 dark:text-violet-300 border-violet-200/80 dark:border-violet-800/60',
        desc: 'Fuel your pipeline with verified B2B decision-maker data, automated HubSpot & Salesforce workflows, and high-deliverability email marketing.',
        points: ['HubSpot & Salesforce Automation', 'Verified B2B Data Hunting', 'Email Deliverability (SPF/DKIM)', 'Custom AI Qualification Chatbots'],
        route: 'service/crm-automation'
      },
      {
        title: 'Brand & Creative',
        short: 'Creative',
        icon: 'sparkles',
        colorClass: 'from-sky-500 to-electric',
        tintClass: 'bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 border-sky-200/80 dark:border-sky-800/60',
        desc: 'Elevate brand authority with cohesive visual identity systems, thumb-stopping ad graphics, social media management, and studio video editing.',
        points: ['Brand Identity & Guidelines', 'Senior Graphic & Ad Design', 'Short-Form Reels & Video Editing', 'Multi-Platform Social Growth'],
        route: 'service/brand-identity'
      }
    ];

    const CASE_STUDIES = [
      {
        tab: 'NovaCart Commerce',
        category: 'SHOPIFY + MULTI-CHANNEL PPC',
        headline: 'Scaling D2C Checkout Velocity & Paid ROAS.',
        summary: 'Rebuilt a sluggish Shopify storefront and restructured Google Shopping + Meta Advantage+ funnels for a fast-growing lifestyle brand.',
        bullets: ['4.6x blended ROAS within 90 days', '+44% mobile checkout conversion lift', '98/100 Core Web Vitals speed score'],
        challenge: 'High cart abandonment (74%) and fragmented Meta/Google ad accounts burning budget without server-side attribution.',
        outcome: 'Launched a custom lightweight Shopify theme paired with CAPI conversion tracking and weekly creative testing sprints.',
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80'
      },
      {
        tab: 'ApexMed Labs',
        category: 'TECHNICAL SEO + AEO/GEO',
        headline: 'Dominating Search & AI Citations Nationwide.',
        summary: 'Executed a complete technical SEO overhaul and 60-page semantic content cluster for a B2B diagnostic equipment supplier.',
        bullets: ['+310% non-branded organic traffic', '42 high-intent #1 Google rankings', 'Featured across ChatGPT & AI Overviews'],
        challenge: 'Legacy website suffered from crawl bloat, thin product pages, and zero visibility for commercial buyer terms.',
        outcome: 'Re-architected site taxonomy, deployed structured product schema, and built authoritative industry backlinks.',
        image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1200&q=80'
      },
      {
        tab: 'CloudScale SaaS',
        category: 'HUBSPOT CRM + LEAD GEN',
        headline: 'Zero-Leak B2B Pipeline & Automated RevOps.',
        summary: 'Built an automated B2B data hunting workflow in n8n synced directly into HubSpot CRM with instant AI lead qualification.',
        bullets: ['3,400+ verified C-suite leads enriched', '68% faster sales response time', '$420K qualified pipeline added in Q1'],
        challenge: 'Sales reps spent 18 hours weekly researching contacts manually while inbound demo requests sat unanswered.',
        outcome: 'Automated enrichment, lead scoring, instant Slack alerts, and multi-touch Brevo nurture sequences.',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80'
      },
      {
        tab: 'Velvet Roast Co.',
        category: 'BRAND IDENTITY + VIDEO',
        headline: 'Category-Defining Rebrand & Viral Short-Form.',
        summary: 'Crafted a complete brand identity book, packaging mockups, and 24 retention-engineered Reels/TikToks for a specialty coffee brand.',
        bullets: ['2.4M organic short-form video views', '3.9x higher paid social CTR', 'Complete packaging & brand guidelines'],
        challenge: 'Generic packaging failed to stand out on shelves or convert cold traffic on Instagram and TikTok.',
        outcome: 'Suleman Ghazi led a bold visual identity overhaul paired with high-retention product video ads.',
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80'
      },
      {
        tab: 'FinBridge Advisory',
        category: 'LINKEDIN ADS + EMAIL',
        headline: 'Executive B2B Demand Generation Engine.',
        summary: 'Paired account-based LinkedIn Ads with authenticated SPF/DKIM/DMARC outbound email sequences for a corporate finance firm.',
        bullets: ['98.9% primary inbox deliverability', '52 C-suite discovery calls booked', '-41% cost per qualified opportunity'],
        challenge: 'Outbound emails were landing in spam and LinkedIn campaigns generated clicks without booked consultations.',
        outcome: 'Repaired domain reputation, launched targeted ABM offers, and built dedicated high-converting landing pages.',
        image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80'
      },
      {
        tab: 'UrbanFit Athletics',
        category: 'SOCIAL MEDIA + GRAPHICS',
        headline: 'Community-Led Social & Creative Sprints.',
        summary: 'Transformed daily Instagram, TikTok, and Pinterest presence with cohesive carousels, creator edits, and seasonal launch graphics.',
        bullets: ['+220% follower growth in 5 months', '5.4% average engagement rate', '35% of monthly revenue via organic social'],
        challenge: 'Inconsistent visuals and sporadic posting left their audience unengaged between product drops.',
        outcome: 'Implemented structured weekly content pillars, kinetic Reels, and rapid 48-hour graphic turnaround.',
        image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80'
      },
      {
        tab: 'SwiftLogix Freight',
        category: 'CUSTOM WEB + SALESFORCE',
        headline: 'Custom Quote Portal Connected to Salesforce.',
        summary: 'Engineered a custom interactive freight quote web app integrated seamlessly with Salesforce deal stages and automated follow-ups.',
        bullets: ['2.8x increase in online quote requests', '100% automated CRM deal creation', 'Zero manual spreadsheet re-entry'],
        challenge: 'Prospects had to call or email for quotes, causing 60% drop-off outside business hours.',
        outcome: 'Delivered a fast custom web portal that estimates rates instantly and routes leads directly to account executives.',
        image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80'
      },
      {
        tab: 'Lumina Skincare',
        category: 'GOOGLE + PINTEREST + EMAIL',
        headline: 'Full-Funnel Retention & Omnichannel Scale.',
        summary: 'Unified Pinterest inspiration ads, Google Shopping, and Klaviyo/Brevo lifecycle email flows to multiply customer lifetime value.',
        bullets: ['34% of total revenue from automated email', '4.3x Pinterest & Google Shopping ROAS', '+51% repeat purchase rate'],
        challenge: 'Heavy reliance on expensive cold Meta traffic with minimal repeat customer retention.',
        outcome: 'Built automated post-purchase, replenishment, and VIP win-back email flows alongside lower-CPC Pinterest discovery ads.',
        image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80'
      }
    ];

    const WHY_NEXAGEN_ITEMS = [
      {
        title: 'Disconnected Agencies Waste Your Budget',
        eyebrow: 'THE NEXAGEN APPROACH',
        headline: 'One Unified Full-Stack Growth Pod.',
        desc: 'Instead of juggling separate SEO freelancers, ad buyers, web developers, and designers who never talk, NexaGen aligns strategy, code, ads, and creative under one roof, eliminating friction and multiplying ROI.'
      },
      {
        title: 'Vanity Metrics Don’t Pay the Bills',
        eyebrow: 'REVENUE-FIRST ATTRIBUTION',
        headline: 'Tracked to Pipeline & Net Revenue.',
        desc: 'Impressions and likes mean nothing without qualified leads and sales. Every campaign ships with server-side tracking, CRM attribution, and transparent Looker Studio dashboards focused on CAC, ROAS, and LTV.'
      },
      {
        title: 'Generic Templates Hurt Conversion Rates',
        eyebrow: 'SENIOR VISUAL & UX CRAFT',
        headline: 'Custom Design Engineered to Convert.',
        desc: 'Led by senior visual direction and modern UX principles, every Shopify store, WordPress site, ad creative, and brand identity is purpose-built to command authority and turn cold traffic into buyers.'
      },
      {
        title: 'Manual Follow-Ups Leak Warm Leads',
        eyebrow: 'AUTOMATED REVOPS SYSTEMS',
        headline: '24/7 CRM, Email & AI Workflows.',
        desc: 'We connect your website forms, HubSpot/Salesforce pipelines, verified lead databases, and automated email flows so every prospect receives an instant, personalized touchpoint.'
      },
      {
        title: 'Unclear Ownership & Long Lock-Ins',
        eyebrow: '100% TRANSPARENCY',
        headline: 'You Own Every Asset From Day One.',
        desc: 'Your ad accounts, website code, domain, CRM records, and editable design source files belong 100% to you. We earn your partnership every month through measurable growth.'
      }
    ];

    const PROCESS_PANELS = [
      { num: '01', short: 'Discovery', title: 'Discovery & Growth Audit', desc: 'We dissect your current analytics, ad accounts, website speed, competitors, and ICP to uncover immediate revenue leaks and quick wins.' },
      { num: '02', short: 'Strategy', title: 'Full-Funnel Growth Blueprint', desc: 'Ebad Ur Rehman’s growth desk maps out your 90-day channel strategy, KPI benchmarks, keyword clusters, and conversion architecture.' },
      { num: '03', short: 'Design', title: 'Brand & UI/UX Direction', desc: 'Suleman Ghazi’s creative studio crafts high-converting wireframes, brand systems, ad creatives, and visual storyboards.' },
      { num: '04', short: 'Build', title: 'Engineering & Campaign Launch', desc: 'We build your Shopify/WordPress/custom site, wire up HubSpot/Salesforce & tracking pixels, and launch segmented ad & SEO campaigns.' },
      { num: '05', short: 'Optimize', title: 'Data-Driven CRO & Testing', desc: 'Weekly creative A/B tests, negative keyword sculpting, heatmap reviews, and funnel refinements continuously push your ROI higher.' },
      { num: '06', short: 'Support', title: 'Scale & Ongoing Partnership', desc: 'After launch, we provide continuous updates, transparent monthly executive reporting, and proactive omnichannel scaling.' }
    ];

    const STEPPER_ITEMS = [
      { num: '01', icon: 'compass', title: 'Audit & Benchmark', desc: 'Deep diagnostic of your website, SEO health, ad accounts, and CRM funnel.', tag: 'nexagen audit --full' },
      { num: '02', icon: 'layers', title: 'Architect Strategy', desc: 'Custom 90-day roadmap aligning channels, creatives, and conversion goals.', tag: 'roadmap.build(90d)' },
      { num: '03', icon: 'rocket', title: 'Launch & Automate', desc: 'Deploy high-speed web builds, campaigns, and CRM automation workflows.', tag: 'deploy --production' },
      { num: '04', icon: 'bar-chart-3', title: 'Monitor & Scale', desc: 'Live KPI dashboards, creative iterations, and compounding revenue scale.', tag: 'roas.optimize(24/7)' }
    ];

    const CLIENT_REVIEWS = [
      {
        name: 'Hamza Tariq',
        role: 'Founder, NovaCart Commerce',
        metric: '4.6x Blended ROAS',
        quote: 'NexaGen completely transformed our Shopify store speed and restructured our Google & Meta campaigns. Ebad and his team operate like an embedded growth department.'
      },
      {
        name: 'Sarah Jenkins',
        role: 'VP Marketing, CloudScale SaaS',
        metric: '$420K Pipeline Added',
        quote: 'Their HubSpot CRM automation and verified B2B lead hunting workflows saved our sales team 15+ hours a week and doubled our qualified demo bookings in 60 days.'
      },
      {
        name: 'Zainab Al-Mansoor',
        role: 'Creative Director, Velvet Roast Co.',
        metric: '2.4M Organic Views',
        quote: 'Suleman Ghazi’s visual direction gave our brand an unmistakable luxury feel. The packaging, social carousels, and short-form video edits outperformed every previous agency.'
      }
    ];

    const HOME_FAQS = [
      { q: 'What industries does NexaGen Digital Agency work with?', a: 'Since 2024, we have partnered with D2C e-commerce brands, B2B SaaS companies, healthcare & labs, logistics, real estate, and professional service firms globally.' },
      { q: 'Can we bundle multiple services into one custom retainer?', a: 'Yes! Most partners combine 2–4 verticals, such as Web Development + SEO + PPC or Brand Identity + Social Media + Video Editing, under one streamlined monthly growth pod.' },
      { q: 'How quickly can we kick off a new campaign or website build?', a: 'After your discovery call and scope approval, onboarding takes 48–72 hours. Technical audits, tracking setups, and initial deliverables begin in Week 1.' },
      { q: 'Do we keep 100% ownership of our website, ad accounts, and design files?', a: 'Always. You retain full ownership of your domain, codebase, Shopify/WordPress admin, Google/Meta ad accounts, CRM data, and editable vector source files.' },
      { q: 'How do you handle pricing for custom projects?', a: 'Because every brand has different goals and market competition, we tailor scopes to your exact ROI targets. Click "Talk to Us" on any service for a transparent proposal within 24 hours.' },
      { q: 'How do you report performance and ROI each month?', a: 'Every partner receives a live Looker Studio attribution dashboard plus concise weekly/monthly strategy reviews tracking qualified leads, blended ROAS, search rankings, and pipeline velocity.' }
    ];

    const WORKFLOW_STEPS_5 = [
      {
        num: '01',
        label: 'Discover',
        title: 'We audit how you grow today.',
        desc: 'We review your current funnel, analytics, competitors, and customer journey to pinpoint the exact bottlenecks holding back revenue.',
        nodes: ['Current Traffic & Funnel', 'Competitor & Gap Audit', 'KPI Baseline Locked']
      },
      {
        num: '02',
        label: 'Strategize',
        title: 'We architect a precision blueprint.',
        desc: 'We design a channel-specific 90-day action plan covering targeting, messaging, technical architecture, and creative hooks.',
        nodes: ['ICP & Offer Positioning', '90-Day Channel Roadmap', 'Tracking & Attribution Plan']
      },
      {
        num: '03',
        label: 'Execute',
        title: 'We build & launch with velocity.',
        desc: 'Our engineers, marketers, and visual designers ship production-ready assets, campaigns, and automations without bloated delays.',
        nodes: ['Design & Dev Sprint', 'QA & Pixel Verification', 'Production Go-Live']
      },
      {
        num: '04',
        label: 'Optimize',
        title: 'We test, refine & cut waste.',
        desc: 'Real-world data guides weekly A/B experiments across landing pages, ad creatives, keywords, and email sequences.',
        nodes: ['Live Telemetry Review', 'Creative & Bid A/B Tests', 'Conversion Rate Lift']
      },
      {
        num: '05',
        label: 'Scale',
        title: 'We compound winning channels.',
        desc: 'Once unit economics are proven, we systematically scale budgets, content velocity, and automation to dominate your category.',
        nodes: ['Winning Angle Expansion', 'Omnichannel Scaling', 'Predictable ROI Growth']
      }
    ];

    /* =========================================================================
       7. REUSABLE SECTION RENDERERS (SPLIT FAQ, BOARD MEMBERS)
    ========================================================================= */
    function renderBoardCards() {
      return `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-7">
          ${BOARD_MEMBERS.map((m, idx) => `
            <article class="card-lift relative rounded-3xl bg-white dark:bg-cardDark border ${idx === 0 ? 'border-electric/50 shadow-electric-glow' : 'border-slate-200 dark:border-slate-800 shadow-soft-card'} p-7 sm:p-8 overflow-hidden">
              <div class="pointer-events-none absolute -right-12 -top-12 w-40 h-40 rounded-full ${idx === 0 ? 'bg-electric/10' : 'bg-cyanAccent/10'} blur-2xl"></div>
              <div class="relative z-10">
                <div class="flex flex-wrap items-center justify-between gap-2 mb-5">
                  <span class="px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider ${idx === 0 ? 'bg-electric text-white' : 'bg-navy dark:bg-slate-800 text-white'}">
                    ${m.priority}
                  </span>
                  <span class="px-3 py-1 rounded-full text-xs font-bold ${idx === 0 ? 'bg-electric/10 text-electric dark:text-cyanAccent' : 'bg-cyanAccent/15 text-cyan-700 dark:text-cyanAccent'}">
                    ${m.badge}
                  </span>
                </div>

                <div class="flex items-center gap-4 mb-5">
                  <div class="w-16 h-16 rounded-2xl ${idx === 0 ? 'bg-gradient-to-br from-electric to-navy' : 'bg-gradient-to-br from-cyanAccent to-navy'} text-white font-display font-extrabold text-xl flex items-center justify-center shadow-lg shrink-0">
                    ${m.initials}
                  </div>
                  <div>
                    <h3 class="font-display font-extrabold text-xl sm:text-2xl text-navy dark:text-white">${m.name}</h3>
                    <p class="text-xs sm:text-sm font-semibold text-electric dark:text-cyanAccent mt-0.5">${m.role}</p>
                  </div>
                </div>

                <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">${m.bio}</p>

                <div class="flex flex-wrap gap-2">
                  ${m.specialties.map(sp => `
                    <span class="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800/90 text-navy dark:text-slate-200 border border-slate-200/70 dark:border-slate-700/70">
                      ${sp}
                    </span>
                  `).join('')}
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      `;
    }

    function renderSplitFaqSection(faqs, title, subtitle, scopeKey) {
      return `
        <section class="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <!-- Left Column: Heading + Electric-Blue Gradient Support Card -->
            <div class="lg:col-span-5 space-y-6">
              <div>
                <span class="text-xs font-bold uppercase tracking-widest text-electric dark:text-cyanAccent">FAQ</span>
                <h2 class="font-display font-extrabold text-3xl sm:text-4xl text-navy dark:text-white tracking-tight mt-2">${title}</h2>
                <p class="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">${subtitle}</p>
              </div>

              <div class="rounded-3xl bg-gradient-to-br from-electric via-blue-600 to-navyDeep p-7 text-white shadow-electric-glow relative overflow-hidden">
                <div class="pointer-events-none absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-cyanAccent/30 blur-2xl"></div>
                <div class="relative z-10 space-y-4">
                  <div class="w-11 h-11 rounded-2xl bg-white/15 backdrop-blur flex items-center justify-center">
                    <i data-lucide="headphones" class="w-5 h-5 text-white"></i>
                  </div>
                  <div>
                    <h3 class="font-display font-extrabold text-xl">Still have questions?</h3>
                    <p class="text-sm text-blue-100 mt-1 leading-relaxed">Our team replies within 24 hours. Reach out directly anytime:</p>
                  </div>
                  <div class="space-y-1.5 text-sm font-semibold">
                    <a href="mailto:${AGENCY_EMAIL}" class="block underline decoration-white/50 hover:decoration-white">${AGENCY_EMAIL}</a>
                    <a href="tel:${AGENCY_PHONE}" class="block text-blue-100 hover:text-white">Phone / WhatsApp: ${AGENCY_PHONE}</a>
                  </div>
                  <button type="button" onclick="openConsultModal('General Agency Inquiry')" class="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-navy hover:bg-slate-100 font-display font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer">
                    <span>Talk to Us</span>
                    <i data-lucide="arrow-right" class="w-4 h-4 text-electric"></i>
                  </button>
                </div>
              </div>
            </div>

            <!-- Right Column: Numbered Smooth Accordion -->
            <div class="lg:col-span-7 space-y-3" id="faqGroup-${scopeKey}">
              ${faqs.map((item, idx) => {
                const isOpen = idx === 0;
                const num = String(idx + 1).padStart(2, '0');
                return `
                  <div class="faq-item rounded-2xl bg-white dark:bg-cardDark border ${isOpen ? 'border-electric shadow-sm' : 'border-slate-200 dark:border-slate-800'} transition-all overflow-hidden">
                    <button type="button" onclick="toggleFaqItem('${scopeKey}', ${idx})" class="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer">
                      <div class="flex items-center gap-3.5">
                        <span class="font-mono text-xs sm:text-sm font-bold ${isOpen ? 'text-electric dark:text-cyanAccent' : 'text-slate-400'}">${num}</span>
                        <span class="font-display font-bold text-sm sm:text-base text-navy dark:text-white">${item.q}</span>
                      </div>
                      <span class="faq-chevron w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${isOpen ? 'bg-electric text-white rotate-180' : 'bg-electric/10 text-electric dark:text-cyanAccent'}">
                        <i data-lucide="chevron-down" class="w-4 h-4"></i>
                      </span>
                    </button>
                    <div class="faq-answer px-5 sm:px-6 pb-5 pl-12 sm:pl-14 text-sm text-slate-600 dark:text-slate-300 leading-relaxed ${isOpen ? '' : 'hidden'}">
                      ${item.a}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </section>
      `;
    }

    window.toggleFaqItem = function(scopeKey, targetIdx) {
      const container = document.getElementById(`faqGroup-${scopeKey}`);
      if (!container) return;
      const items = container.querySelectorAll('.faq-item');
      items.forEach((item, idx) => {
        const ans = item.querySelector('.faq-answer');
        const chev = item.querySelector('.faq-chevron');
        const shouldOpen = idx === targetIdx && ans.classList.contains('hidden');
        if (shouldOpen) {
          ans.classList.remove('hidden');
          item.classList.add('border-electric', 'shadow-sm');
          item.classList.remove('border-slate-200', 'dark:border-slate-800');
          chev.classList.add('bg-electric', 'text-white', 'rotate-180');
          chev.classList.remove('bg-electric/10', 'text-electric', 'dark:text-cyanAccent');
        } else {
          ans.classList.add('hidden');
          item.classList.remove('border-electric', 'shadow-sm');
          item.classList.add('border-slate-200', 'dark:border-slate-800');
          chev.classList.remove('bg-electric', 'text-white', 'rotate-180');
          chev.classList.add('bg-electric/10', 'text-electric', 'dark:text-cyanAccent');
        }
      });
    };

    /* =========================================================================
       8. VIEW 1: HOMEPAGE (#home): ALL 12 SENIOR UI/UX SECTIONS
    ========================================================================= */
    function renderHomePage() {
      const clients = ['NovaCart Commerce', 'ApexMed Labs', 'CloudScale SaaS', 'Velvet Roast Co.', 'FinBridge Advisory', 'UrbanFit Athletics', 'SwiftLogix Freight', 'Lumina Skincare'];

      return `
        <div class="page-transition">
          <!-- 1. ANIMATED HERO SECTION -->
          <section class="relative bg-hero-grid pt-12 sm:pt-16 pb-16 sm:pb-24 overflow-hidden">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <!-- Hero Left Copy -->
                <div class="lg:col-span-6 space-y-6">
                  <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-electric/10 dark:bg-electric/20 border border-electric/20 text-electric dark:text-cyanAccent text-xs font-bold uppercase tracking-wider">
                    <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    Operating Since 2024 &middot; Full-Stack Digital Agency
                  </div>

                  <h1 class="font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.4rem] text-navy dark:text-white tracking-tight leading-[1.1]">
                    SEO, PPC &amp; Web Development Agency for <span class="bg-gradient-to-r from-electric via-blue-500 to-cyanAccent bg-clip-text text-transparent">Predictable Growth</span>
                  </h1>

                  <p class="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                    NexaGen Digital is a full-service digital marketing agency. We combine technical SEO, GEO and AEO, Google Ads and Meta Ads management, Shopify and WordPress development, CRM automation and brand design to turn every channel into measurable revenue.
                  </p>

                  <div class="flex flex-col sm:flex-row gap-3.5 pt-1">
                    <button type="button" onclick="openConsultModal('Full-Stack Growth Strategy')" class="px-7 py-4 rounded-2xl bg-electric hover:bg-electricHover text-white font-display font-bold text-sm sm:text-base shadow-electric-glow inline-flex items-center justify-center gap-2 transition-all cursor-pointer">
                      <span>Talk to Us</span>
                      <i data-lucide="arrow-up-right" class="w-5 h-5"></i>
                    </button>
                    <a href="#services" onclick="navigateTo('services'); return false;" class="px-7 py-4 rounded-2xl bg-white dark:bg-cardDark hover:bg-slate-50 dark:hover:bg-slate-800 text-navy dark:text-white font-display font-bold text-sm sm:text-base border border-slate-200 dark:border-slate-700 inline-flex items-center justify-center gap-2 transition-all">
                      <span>Explore 10 Services</span>
                      <i data-lucide="layers" class="w-4 h-4 text-electric dark:text-cyanAccent"></i>
                    </a>
                  </div>

                  <!-- Animated Hero KPI Strip -->
                  <div class="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200/80 dark:border-slate-800">
                    <div>
                      <p class="font-display font-extrabold text-2xl sm:text-3xl text-navy dark:text-white"><span class="counter" data-target="140">140</span>+</p>
                      <p class="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">Campaigns Scaled</p>
                    </div>
                    <div>
                      <p class="font-display font-extrabold text-2xl sm:text-3xl text-electric dark:text-cyanAccent"><span class="counter" data-target="98">98</span>%</p>
                      <p class="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">Client Retention</p>
                    </div>
                    <div>
                      <p class="font-display font-extrabold text-2xl sm:text-3xl text-navy dark:text-white"><span class="counter" data-target="2024">2024</span></p>
                      <p class="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">Founded &amp; Growing</p>
                    </div>
                  </div>
                </div>

                <!-- Hero Right Visual Hook + Floating KPI Analytics Card -->
                <div class="lg:col-span-6 relative">
                  <div class="relative rounded-[2rem] overflow-hidden border border-slate-200/80 dark:border-slate-800 shadow-2xl bg-navy group">
                    ${renderSafeImage('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80', 'NexaGen Digital Agency Strategy Team', 'w-full h-[360px] sm:h-[440px] object-cover img-zoom opacity-95', 'NexaGen Strategy Studio')}
                    <div class="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-navy/20 to-transparent pointer-events-none"></div>

                    <!-- Top-Right Live Badge -->
                    <div class="absolute top-4 right-4 px-3.5 py-2 rounded-2xl bg-white/90 dark:bg-obsidian/90 backdrop-blur-md border border-white/40 dark:border-slate-700 shadow-lg flex items-center gap-2 animate-float">
                      <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      <span class="text-xs font-display font-bold text-navy dark:text-white">Live ROAS: 4.4x Avg</span>
                    </div>

                    <!-- Bottom Floating Analytics Card -->
                    <div class="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-80 p-4 rounded-2xl bg-white/95 dark:bg-cardDark/95 backdrop-blur-xl border border-slate-200/80 dark:border-slate-700 shadow-2xl animate-float-delayed">
                      <div class="flex items-center justify-between mb-2">
                        <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Growth Velocity</span>
                        <span class="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-[11px] font-bold">+248% YoY</span>
                      </div>
                      <p class="font-display font-extrabold text-sm text-navy dark:text-white mb-3">SEO + PPC + CRM Attribution</p>
                      <div class="flex items-end gap-1.5 h-10">
                        <div class="flex-1 bg-electric/25 rounded-t h-[35%]"></div>
                        <div class="flex-1 bg-electric/40 rounded-t h-[52%]"></div>
                        <div class="flex-1 bg-electric/55 rounded-t h-[64%]"></div>
                        <div class="flex-1 bg-electric/75 rounded-t h-[78%]"></div>
                        <div class="flex-1 bg-electric rounded-t h-[92%]"></div>
                        <div class="flex-1 bg-cyanAccent rounded-t h-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- 2. CLIENT LOGOS INFINITE MARQUEE -->
          <section class="py-8 border-y border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-cardDark/40 overflow-hidden">
            <div class="max-w-7xl mx-auto px-4 mb-4 text-center">
              <p class="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-400">Trusted by High-Growth E-Commerce, SaaS &amp; B2B Brands</p>
            </div>
            <div class="relative overflow-hidden">
              <div class="marquee-track flex items-center gap-6">
                ${[...clients, ...clients].map(c => `
                  <div class="px-6 py-3 rounded-2xl bg-white dark:bg-cardDark border border-slate-200/80 dark:border-slate-800 font-display font-bold text-sm text-navy/80 dark:text-slate-300 shadow-sm shrink-0">
                    ${c}
                  </div>
                `).join('')}
              </div>
            </div>
          </section>

          <!-- 3. INTERACTIVE EXPANDING SOLUTION PILLARS ("What Solution Are You Looking For?") -->
          <section class="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
            <div class="text-center max-w-2xl mx-auto mb-12">
              <span class="inline-block px-3.5 py-1 rounded-full bg-electric/10 dark:bg-electric/20 text-electric dark:text-cyanAccent text-xs font-bold uppercase tracking-wider mb-3">Full-Stack Digital Solutions</span>
              <h2 class="font-display font-extrabold text-3xl sm:text-4xl text-navy dark:text-white tracking-tight">What Solution Are You Looking For?</h2>
              <p class="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-3">Click any pillar to explore how our specialists combine growth marketing, engineering, and visual craft.</p>
            </div>
            <div id="solutionPillarsMount">${renderSolutionPillarsInner()}</div>
          </section>

          <!-- 4. ASYMMETRIC OBSIDIAN BENTO GRID ("See It. Strategize It. Scale It.") -->
          <section class="py-16 sm:py-20 bg-slate-50/80 dark:bg-cardDark/25 border-y border-slate-200/70 dark:border-slate-800/70 reveal">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <div class="max-w-xl">
                  <h2 class="font-display font-extrabold text-3xl sm:text-5xl text-navy dark:text-white tracking-tight leading-tight">
                    See It. Strategize It. <span class="text-electric dark:text-cyanAccent">Scale It.</span>
                  </h2>
                  <p class="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-3">Every campaign, site build, and creative sprint is backed by live performance telemetry, never guesswork.</p>
                </div>
                <a href="#services" onclick="navigateTo('services'); return false;" class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white dark:bg-cardDark border border-slate-200 dark:border-slate-700 font-display font-bold text-sm text-navy dark:text-white hover:border-electric transition-all self-start md:self-auto">
                  <span>See how we work</span>
                  <i data-lucide="arrow-right" class="w-4 h-4 text-electric"></i>
                </a>
              </div>

              <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <!-- Large Left Obsidian Card -->
                <div onclick="navigateTo('service/seo')" class="lg:col-span-7 rounded-3xl bg-[#070B14] border border-slate-800 p-7 sm:p-9 text-white flex flex-col justify-between min-h-[380px] relative overflow-hidden group cursor-pointer hover:border-electric/60 transition-all">
                  <div class="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-electric/20 blur-3xl"></div>
                  <div class="flex items-center justify-between relative z-10">
                    <span class="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold">Organic + AI Search</span>
                    <span class="w-10 h-10 rounded-full bg-white text-navy flex items-center justify-center group-hover:bg-electric group-hover:text-white transition-colors">
                      <i data-lucide="arrow-up-right" class="w-5 h-5"></i>
                    </span>
                  </div>

                  <!-- Animated Mini Visual Chart -->
                  <div class="my-8 p-5 rounded-2xl bg-slate-900/90 border border-slate-800 relative z-10">
                    <div class="flex items-center justify-between text-xs text-slate-400 mb-3">
                      <span class="font-mono">organic_revenue_index.live</span>
                      <span class="text-emerald-400 font-bold">+240% Growth</span>
                    </div>
                    <div class="flex items-end gap-2.5 h-24">
                      <div class="flex-1 bg-slate-700 rounded-t h-[30%] animate-bar"></div>
                      <div class="flex-1 bg-electric/50 rounded-t h-[48%] animate-bar" style="animation-delay:0.2s"></div>
                      <div class="flex-1 bg-electric/70 rounded-t h-[62%] animate-bar" style="animation-delay:0.4s"></div>
                      <div class="flex-1 bg-electric rounded-t h-[78%] animate-bar" style="animation-delay:0.6s"></div>
                      <div class="flex-1 bg-cyanAccent rounded-t h-[95%] animate-bar" style="animation-delay:0.8s"></div>
                    </div>
                  </div>

                  <div class="relative z-10">
                    <h3 class="font-display font-extrabold text-2xl sm:text-3xl mb-2">Prioritize High-Intent Demand</h3>
                    <p class="text-sm text-slate-400 leading-relaxed max-w-lg">Capture buyers actively searching on Google, Bing, and AI answer engines with technical SEO and multi-cluster authority content.</p>
                  </div>
                </div>

                <!-- Right Column: 2 Stacked Obsidian Cards -->
                <div class="lg:col-span-5 flex flex-col gap-6">
                  <div onclick="navigateTo('service/ppc')" class="flex-1 rounded-3xl bg-[#070B14] border border-slate-800 p-7 text-white flex flex-col justify-between relative overflow-hidden group cursor-pointer hover:border-cyanAccent/60 transition-all">
                    <div class="flex items-center justify-between">
                      <span class="px-3 py-1 rounded-full bg-electric/25 text-blue-300 text-xs font-bold">Omnichannel PPC</span>
                      <span class="w-9 h-9 rounded-full bg-white text-navy flex items-center justify-center group-hover:bg-electric group-hover:text-white transition-colors">
                        <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
                      </span>
                    </div>
                    <div class="mt-6">
                      <h3 class="font-display font-extrabold text-xl mb-1.5">Precision Paid Acquisition</h3>
                      <p class="text-xs sm:text-sm text-slate-400 leading-relaxed">Google, Bing, Meta, ChatGPT, Pinterest &amp; LinkedIn campaigns tracked to verified ROAS.</p>
                    </div>
                  </div>

                  <div onclick="navigateTo('service/crm-automation')" class="flex-1 rounded-3xl bg-[#070B14] border border-slate-800 p-7 text-white flex flex-col justify-between relative overflow-hidden group cursor-pointer hover:border-emerald-400/60 transition-all">
                    <div class="flex items-center justify-between">
                      <span class="px-3 py-1 rounded-full bg-cyanAccent/20 text-cyanAccent text-xs font-bold">CRM &amp; AI Automation</span>
                      <span class="w-9 h-9 rounded-full bg-white text-navy flex items-center justify-center group-hover:bg-electric group-hover:text-white transition-colors">
                        <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
                      </span>
                    </div>
                    <div class="mt-6">
                      <h3 class="font-display font-extrabold text-xl mb-1.5">Zero-Leak Revenue Pipelines</h3>
                      <p class="text-xs sm:text-sm text-slate-400 leading-relaxed">HubSpot, Salesforce, verified B2B lead hunting, and instant AI chatbots working 24/7.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- 5. INTERACTIVE 8-TAB CASE STUDIES SHOWCASE -->
          <section class="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
            <div class="text-center max-w-2xl mx-auto mb-10">
              <span class="text-xs font-bold uppercase tracking-widest text-electric dark:text-cyanAccent">Our Growth Work</span>
              <h2 class="font-display font-extrabold text-3xl sm:text-4xl text-navy dark:text-white tracking-tight mt-2">Digital Campaigns Built for Real Business Results</h2>
              <p class="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-3">Explore real-world marketing, engineering, and branding transformations across 8 partner industries.</p>
            </div>
            <div id="caseStudiesMount">${renderCaseStudiesInner()}</div>
          </section>

          <!-- 6. INTERACTIVE "WHY NEXAGEN" SPLIT TABS -->
          <section class="py-16 sm:py-20 bg-slate-50/80 dark:bg-cardDark/25 border-y border-slate-200/70 dark:border-slate-800/70 reveal">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div class="max-w-2xl mb-10">
                <span class="text-xs font-bold uppercase tracking-widest text-electric dark:text-cyanAccent">Why NexaGen</span>
                <h2 class="font-display font-extrabold text-3xl sm:text-4xl text-navy dark:text-white tracking-tight mt-2 leading-tight">
                  Your Growth Challenges.<br />Our Full-Stack Approach.
                </h2>
              </div>
              <div id="whyNexagenMount">${renderWhyNexagenInner()}</div>
            </div>
          </section>

          <!-- 7. LIVE REPORTING DASHBOARD -->
          ${secDashboard()}

          <!-- 8. 4-STEP CONNECTED HORIZONTAL STEPPER -->
          <section class="py-16 sm:py-20 bg-slate-50/80 dark:bg-cardDark/25 border-y border-slate-200/70 dark:border-slate-800/70 reveal">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div class="text-center max-w-2xl mx-auto mb-14">
                <h2 class="font-display font-extrabold text-3xl sm:text-4xl text-navy dark:text-white tracking-tight">
                  From First Discovery Call to <span class="text-electric dark:text-cyanAccent">Ongoing Revenue Visibility</span>
                </h2>
                <p class="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-3">A repeatable, transparent 4-step workflow designed for zero guesswork and rapid execution.</p>
              </div>

              <div class="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                <!-- Connector Line (Desktop) -->
                <div class="hidden lg:block absolute top-10 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-electric/30 via-electric to-cyanAccent/40 z-0"></div>

                ${STEPPER_ITEMS.map(st => `
                  <div class="relative z-10 text-center flex flex-col items-center">
                    <div class="relative mb-5">
                      <div class="w-20 h-20 rounded-full bg-gradient-to-br from-electric to-navyDeep text-white flex items-center justify-center shadow-electric-glow">
                        <i data-lucide="${st.icon}" class="w-8 h-8"></i>
                      </div>
                      <span class="absolute -right-1 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-navy dark:bg-obsidian text-white font-mono text-xs font-bold flex items-center justify-center border-2 border-white dark:border-cardDark">
                        ${st.num}
                      </span>
                    </div>
                    <h3 class="font-display font-extrabold text-lg text-navy dark:text-white mb-2">${st.title}</h3>
                    <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4 max-w-[230px]">${st.desc}</p>
                    <span class="px-3 py-1 rounded-lg bg-white dark:bg-cardDark border border-slate-200 dark:border-slate-700 font-mono text-[11px] font-semibold text-electric dark:text-cyanAccent">
                      ${st.tag}
                    </span>
                  </div>
                `).join('')}
              </div>
            </div>
          </section>

          <!-- 9. BOARD MEMBERS SPOTLIGHT (EBAD #1, SULEMAN #2) -->
          <section class="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
            <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <span class="text-xs font-bold uppercase tracking-widest text-electric dark:text-cyanAccent">Executive Leadership &middot; Est. 2024</span>
                <h2 class="font-display font-extrabold text-3xl sm:text-4xl text-navy dark:text-white tracking-tight mt-2">Meet Our Board Members</h2>
              </div>
              <a href="#about" onclick="navigateTo('about'); return false;" class="inline-flex items-center gap-2 text-sm font-display font-bold text-electric dark:text-cyanAccent hover:underline">
                <span>Read Our Full Story (2024–2026)</span>
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </a>
            </div>
            ${renderBoardCards()}
          </section>

          <!-- 10. CLIENT SPOTLIGHT -->
          ${secSpotlight()}

          <!-- 11. SPLIT FAQ SECTION -->
          ${renderSplitFaqSection(HOME_FAQS, 'Frequently Asked Questions', 'Clear answers about our retainers, timelines, ownership, and full-stack digital growth process.', 'home')}

          <!-- 12. FINAL CONVERSION CTA BANNER -->
          <section class="pb-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
            <div class="relative rounded-[2rem] overflow-hidden bg-gradient-to-br from-navy via-navyDeep to-electric p-8 sm:p-14 text-white shadow-2xl">
              <div class="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-cyanAccent/30 blur-3xl animate-float"></div>
              <div class="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-blue-400/25 blur-3xl animate-float-delayed"></div>
              <div class="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
                <div class="max-w-2xl space-y-3">
                  <span class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 text-cyanAccent text-xs font-bold uppercase tracking-widest">
                    <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    Ready to Scale?
                  </span>
                  <h2 class="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight">
                    Turn Your Digital Channels Into a Predictable Growth Engine.
                  </h2>
                  <p class="text-sm sm:text-base text-blue-100 leading-relaxed">
                    Book a complimentary 20-minute strategy audit with Ebad Ur Rehman’s growth desk and receive a clear, zero-fluff roadmap within 24 hours.
                  </p>
                </div>
                <div class="flex flex-col sm:flex-row gap-3 w-full lg:w-auto shrink-0">
                  <button type="button" onclick="openConsultModal('Full-Stack Growth Audit')" class="px-8 py-4 rounded-2xl bg-white text-navy hover:bg-slate-100 font-display font-extrabold text-sm sm:text-base shadow-xl inline-flex items-center justify-center gap-2 transition-all cursor-pointer">
                    <span>Talk to Us</span>
                    <i data-lucide="arrow-up-right" class="w-5 h-5 text-electric"></i>
                  </button>
                  <a href="#pricing" onclick="navigateTo('pricing'); return false;" class="px-7 py-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-display font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-all">
                    <span>View Pricing</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        </div>
      `;
    }

    /* Interactive Sub-Renderers for Homepage Modules */
    function renderSolutionPillarsInner() {
      const current = SOLUTION_PILLARS[activePillarIdx] || SOLUTION_PILLARS[0];
      return `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-7 flex flex-col sm:flex-row gap-3 h-auto sm:h-[360px]">
            ${SOLUTION_PILLARS.map((p, idx) => {
              const isActive = idx === activePillarIdx;
              const panelClasses = isActive
                ? `sm:flex-[3.2] bg-gradient-to-br ${p.colorClass} text-white shadow-electric-glow border-transparent`
                : `sm:flex-1 ${p.tintClass} border hover:border-electric/50`;
              return `
                <button type="button" onclick="selectSolutionPillar(${idx})" class="pillar-panel rounded-3xl p-5 flex sm:flex-col items-center sm:items-start justify-between text-left cursor-pointer ${panelClasses}">
                  <div class="w-11 h-11 rounded-2xl ${isActive ? 'bg-white/20 text-white' : 'bg-white dark:bg-cardDark shadow-sm'} flex items-center justify-center shrink-0">
                    <i data-lucide="${p.icon}" class="w-5 h-5"></i>
                  </div>
                  <div class="sm:mt-auto pl-3 sm:pl-0">
                    <p class="font-display font-extrabold text-sm sm:text-base ${isActive ? 'text-white' : ''}">${isActive ? p.title : p.short}</p>
                    ${isActive ? `<p class="hidden sm:block text-xs text-blue-100 mt-1">Active Pillar &middot; 0${idx + 1}</p>` : ''}
                  </div>
                </button>
              `;
            }).join('')}
          </div>

          <div class="lg:col-span-5 space-y-5 p-2 sm:p-4">
            <h3 class="font-display font-extrabold text-2xl sm:text-3xl text-navy dark:text-white">${current.title}</h3>
            <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">${current.desc}</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              ${current.points.map(pt => `
                <div class="flex items-start gap-2 text-xs sm:text-sm font-semibold text-navy dark:text-slate-200">
                  <i data-lucide="arrow-right-circle" class="w-4 h-4 text-electric dark:text-cyanAccent shrink-0 mt-0.5"></i>
                  <span>${pt}</span>
                </div>
              `).join('')}
            </div>
            <div class="pt-3 flex flex-wrap gap-3">
              <a href="#${current.route}" onclick="navigateTo('${current.route}'); return false;" class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-electric hover:bg-electricHover text-white font-display font-bold text-sm shadow-electric-glow transition-all">
                <span>View Service Page</span>
                <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
              </a>
              <button type="button" onclick="openConsultModal('${current.title}')" class="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-slate-100 dark:bg-slate-800 text-navy dark:text-white font-display font-bold text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-all cursor-pointer">
                <span>Talk to Us</span>
              </button>
            </div>
          </div>
        </div>
      `;
    }

    window.selectSolutionPillar = function(idx) {
      activePillarIdx = idx;
      const mount = document.getElementById('solutionPillarsMount');
      if (mount) {
        mount.innerHTML = renderSolutionPillarsInner();
        refreshIcons();
      }
    };

    function renderCaseStudiesInner() {
      const cs = CASE_STUDIES[activeCaseStudyIdx] || CASE_STUDIES[0];
      return `
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          ${CASE_STUDIES.map((item, idx) => `
            <button type="button" onclick="selectCaseStudy(${idx})" class="px-4 py-3.5 rounded-2xl text-xs sm:text-sm font-display font-bold transition-all cursor-pointer border ${idx === activeCaseStudyIdx ? 'bg-electric text-white border-electric shadow-electric-glow' : 'bg-white dark:bg-cardDark text-navy dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-electric/50'}">
              ${item.tab}
            </button>
          `).join('')}
        </div>

        <div class="relative rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl min-h-[420px] flex items-center p-5 sm:p-10 bg-navy group">
          ${renderSafeImage(cs.image, cs.tab, 'absolute inset-0 w-full h-full object-cover img-zoom opacity-80', cs.tab)}
          <div class="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/55 to-transparent pointer-events-none"></div>

          <div class="relative z-10 w-full max-w-md rounded-3xl bg-white/95 dark:bg-cardDark/95 backdrop-blur-xl border border-slate-200/80 dark:border-slate-700 p-6 sm:p-8 shadow-2xl">
            <span class="text-[11px] font-mono font-bold uppercase tracking-widest text-electric dark:text-cyanAccent">${cs.category}</span>
            <h3 class="font-display font-extrabold text-xl sm:text-2xl text-navy dark:text-white mt-2 mb-3 leading-snug">${cs.headline}</h3>
            <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">${cs.summary}</p>
            <ul class="space-y-2 mb-6">
              ${cs.bullets.map(b => `
                <li class="flex items-start gap-2 text-xs sm:text-sm font-semibold text-navy dark:text-slate-200">
                  <i data-lucide="check" class="w-4 h-4 text-electric dark:text-cyanAccent shrink-0 mt-0.5"></i>
                  <span>${b}</span>
                </li>
              `).join('')}
            </ul>
            <button type="button" onclick="openCaseStudyModal(${activeCaseStudyIdx})" class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-electric hover:bg-electricHover text-white font-display font-bold text-xs sm:text-sm shadow-electric-glow transition-all cursor-pointer">
              <span>View Case Study</span>
              <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
            </button>
          </div>
        </div>
      `;
    }

    window.selectCaseStudy = function(idx) {
      activeCaseStudyIdx = idx;
      const mount = document.getElementById('caseStudiesMount');
      if (mount) {
        mount.innerHTML = renderCaseStudiesInner();
        refreshIcons();
      }
    };

    function renderWhyNexagenInner() {
      const active = WHY_NEXAGEN_ITEMS[activeWhyIdx] || WHY_NEXAGEN_ITEMS[0];
      return `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div class="lg:col-span-6 space-y-3">
            ${WHY_NEXAGEN_ITEMS.map((item, idx) => {
              const isAct = idx === activeWhyIdx;
              return `
                <button type="button" onclick="selectWhyTab(${idx})" class="w-full px-5 py-4 rounded-2xl flex items-center justify-between gap-4 text-left transition-all cursor-pointer border ${isAct ? 'bg-electric/[0.08] dark:bg-electric/20 border-electric border-l-4 text-navy dark:text-white shadow-sm' : 'bg-white dark:bg-cardDark border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-electric/40'}">
                  <span class="font-display font-bold text-sm sm:text-base">${item.title}</span>
                  <i data-lucide="arrow-up-right" class="w-4 h-4 shrink-0 ${isAct ? 'text-electric dark:text-cyanAccent' : 'text-slate-400'}"></i>
                </button>
              `;
            }).join('')}
          </div>

          <div class="lg:col-span-6 rounded-3xl bg-navyDeep text-white p-8 sm:p-10 flex flex-col justify-center shadow-2xl relative overflow-hidden">
            <div class="pointer-events-none absolute -right-16 -bottom-16 w-56 h-56 rounded-full bg-electric/35 blur-3xl"></div>
            <div class="relative z-10 space-y-4">
              <div class="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center">
                <i data-lucide="check-circle-2" class="w-6 h-6 text-cyanAccent"></i>
              </div>
              <p class="text-[11px] font-mono font-bold uppercase tracking-widest text-cyanAccent">${active.eyebrow}</p>
              <h3 class="font-display font-extrabold text-2xl sm:text-3xl leading-snug">${active.headline}</h3>
              <p class="text-sm sm:text-base text-blue-100 leading-relaxed">${active.desc}</p>
              <div class="pt-2">
                <a href="#about" onclick="navigateTo('about'); return false;" class="inline-flex items-center gap-2 text-xs sm:text-sm font-display font-bold text-white hover:text-cyanAccent transition-colors">
                  <span>Learn More About NexaGen</span>
                  <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    window.selectWhyTab = function(idx) {
      activeWhyIdx = idx;
      const mount = document.getElementById('whyNexagenMount');
      if (mount) {
        mount.innerHTML = renderWhyNexagenInner();
        refreshIcons();
      }
    };

    function renderProcessAccordionInner() {
      return `
        <div class="flex flex-col lg:flex-row gap-3 min-h-[340px]">
          ${PROCESS_PANELS.map((p, idx) => {
            const isAct = idx === activeProcessIdx;
            return `
              <button type="button" onclick="selectProcessPanel(${idx})" class="process-panel rounded-3xl p-6 text-left text-white bg-gradient-to-b from-navyDeep via-navy to-[#030712] border ${isAct ? 'lg:flex-[3.4] border-electric shadow-electric-glow' : 'lg:flex-1 border-slate-800 hover:border-electric/50'} flex flex-col justify-between cursor-pointer overflow-hidden">
                <div class="flex items-center justify-between w-full">
                  <span class="font-display font-extrabold text-2xl ${isAct ? 'text-cyanAccent' : 'text-white/80'}">${p.num}</span>
                  ${isAct ? `<span class="px-2.5 py-0.5 rounded-full bg-electric/30 text-blue-200 text-[11px] font-bold uppercase">Active Stage</span>` : ''}
                </div>

                ${isAct ? `
                  <div class="mt-8 space-y-3">
                    <h3 class="font-display font-extrabold text-2xl text-white">${p.title}</h3>
                    <p class="text-sm text-blue-100/90 leading-relaxed max-w-md">${p.desc}</p>
                  </div>
                ` : `
                  <div class="mt-6 lg:mt-auto flex items-center lg:justify-start">
                    <span class="font-display font-bold text-base text-slate-300 lg:vertical-text">${p.short}</span>
                  </div>
                `}
              </button>
            `;
          }).join('')}
        </div>
      `;
    }

    window.selectProcessPanel = function(idx) {
      activeProcessIdx = idx;
      const mount = document.getElementById('processAccordionMount');
      if (mount) {
        mount.innerHTML = renderProcessAccordionInner();
        refreshIcons();
      }
    };

    /* =========================================================================
       9. VIEW 2: ALL SERVICES OVERVIEW (#services)
    ========================================================================= */
    function renderServicesPage(filterKey) {
      activeServicesFilter = filterKey || 'all';
      const filtered = activeServicesFilter === 'all' ? SERVICES : SERVICES.filter(s => s.category === activeServicesFilter);
      const filters = [
        { id: 'all', label: 'All Services', count: SERVICES.length },
        { id: 'growth', label: 'Growth & Ads', count: SERVICES.filter(s => s.category === 'growth').length },
        { id: 'web-tech', label: 'Web & Tech', count: SERVICES.filter(s => s.category === 'web-tech').length },
        { id: 'brand-creative', label: 'Brand & Creative', count: SERVICES.filter(s => s.category === 'brand-creative').length }
      ];

      return `
        <div class="page-transition">
          <section class="pt-12 pb-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-electric/10 dark:bg-electric/20 text-electric dark:text-cyanAccent text-xs font-bold uppercase tracking-widest mb-4">
              10 Core Digital Capabilities
            </span>
            <h1 class="font-display font-extrabold text-3xl sm:text-5xl text-navy dark:text-white tracking-tight">
              Full-Stack <span class="text-electric dark:text-cyanAccent">Agency Services</span>
            </h1>
            <p class="text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mt-3">
              Explore our 3 specialized category hubs or dive into any of our 10 dedicated service pages below.
            </p>

            <!-- 3 Category Hub Quick Cards -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 text-left">
              ${SERVICE_CATEGORIES.map(c => `
                <a href="#category/${c.slug}" onclick="navigateTo('category/${c.slug}'); return false;" class="card-lift p-5 rounded-2xl bg-white dark:bg-cardDark border border-slate-200 dark:border-slate-800 hover:border-electric flex items-center justify-between gap-4 shadow-sm">
                  <div>
                    <p class="text-[11px] font-bold uppercase tracking-wider text-electric dark:text-cyanAccent">Category Hub</p>
                    <h2 class="font-display font-extrabold text-base text-navy dark:text-white mt-0.5">${c.name}</h2>
                  </div>
                  <span class="w-9 h-9 rounded-full bg-electric/10 text-electric dark:text-cyanAccent flex items-center justify-center shrink-0">
                    <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
                  </span>
                </a>
              `).join('')}
            </div>

            <!-- Filter Tabs -->
            <div class="flex flex-wrap items-center justify-center gap-2.5 mt-10">
              ${filters.map(f => `
                <button type="button" onclick="filterServicesOverview('${f.id}')" class="px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-display font-bold transition-all cursor-pointer border ${activeServicesFilter === f.id ? 'bg-electric text-white border-electric shadow-electric-glow' : 'bg-white dark:bg-cardDark text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-electric/50'}">
                  ${f.label} <span class="ml-1 opacity-75">(${f.count})</span>
                </button>
              `).join('')}
            </div>
          </section>

          <section class="pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              ${filtered.map(s => {
                const safeTitle = s.title.replace(/'/g, "\\'");
                return `
                  <article class="card-lift group rounded-3xl bg-white dark:bg-cardDark border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col justify-between shadow-sm hover:border-electric/60">
                    <div>
                      <div class="relative h-44 overflow-hidden bg-navy">
                        ${renderSafeImage(s.heroImage, s.title, 'w-full h-full object-cover img-zoom opacity-90', s.shortTitle)}
                        <div class="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent"></div>
                        <span class="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-white/90 dark:bg-obsidian/90 text-[11px] font-bold text-navy dark:text-cyanAccent">${s.categoryLabel}</span>
                      </div>
                      <div class="p-6">
                        <div class="w-10 h-10 rounded-xl bg-electric/10 dark:bg-electric/20 text-electric dark:text-cyanAccent flex items-center justify-center mb-4">
                          <i data-lucide="${s.icon}" class="w-5 h-5"></i>
                        </div>
                        <h3 class="font-display font-extrabold text-lg text-navy dark:text-white leading-snug mb-2">${s.title}</h3>
                        <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">${s.tagline}</p>
                      </div>
                    </div>
                    <div class="px-6 pb-6 pt-0 flex items-center gap-2.5">
                      <a href="#service/${s.slug}" onclick="navigateTo('service/${s.slug}'); return false;" class="flex-1 py-2.5 px-4 rounded-xl bg-electric hover:bg-electricHover text-white font-display font-bold text-xs text-center transition-all">
                        Explore Service &rarr;
                      </a>
                      <button type="button" onclick="openConsultModal('${safeTitle}')" class="py-2.5 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-navy dark:text-white font-display font-bold text-xs cursor-pointer">
                        Talk to Us
                      </button>
                    </div>
                  </article>
                `;
              }).join('')}
            </div>
          </section>
        </div>
      `;
    }

    window.filterServicesOverview = function(filterId) {
      document.getElementById('appRoot').innerHTML = renderServicesPage(filterId);
      refreshIcons();
      initScrollReveal();
    };

    /* =========================================================================
       10. VIEW 3: DEDICATED SERVICE CATEGORY PAGE (#category/{slug})
    ========================================================================= */
    function renderServiceCategoryPage(catSlug) {
      const cat = SERVICE_CATEGORIES.find(c => c.slug === catSlug) || SERVICE_CATEGORIES[0];
      const catServices = SERVICES.filter(s => s.category === cat.slug);
      const otherCats = SERVICE_CATEGORIES.filter(c => c.slug !== cat.slug);

      return `
        <div class="page-transition">
          <!-- Category Hero -->
          <section class="relative bg-navy text-white overflow-hidden">
            ${renderSafeImage(cat.heroImage, cat.name, 'absolute inset-0 w-full h-full object-cover opacity-30', cat.name)}
            <div class="absolute inset-0 bg-gradient-to-r from-obsidian via-navy/90 to-navy/60"></div>
            <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
              <nav class="flex items-center gap-2 text-xs font-semibold text-blue-200 mb-5">
                <a href="#home" onclick="navigateTo('home'); return false;" class="hover:text-white">Home</a>
                <span>/</span>
                <a href="#services" onclick="navigateTo('services'); return false;" class="hover:text-white">Services</a>
                <span>/</span>
                <span class="text-cyanAccent">${cat.shortName}</span>
              </nav>

              <div class="max-w-3xl space-y-4">
                <span class="inline-block px-3 py-1 rounded-full bg-electric/30 border border-electric/50 text-cyanAccent text-xs font-bold uppercase tracking-widest">Service Category Hub</span>
                <h1 class="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-tight">${cat.name}</h1>
                <p class="text-base sm:text-lg text-blue-100 leading-relaxed">${cat.tagline}</p>
              </div>

              <div class="grid grid-cols-3 gap-4 max-w-2xl mt-8 pt-8 border-t border-white/15">
                ${cat.kpis.map(k => `
                  <div>
                    <p class="font-display font-extrabold text-2xl sm:text-3xl text-cyanAccent">${k.value}</p>
                    <p class="text-xs text-blue-200 mt-0.5">${k.label}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          </section>

          <!-- 3 Strategic Pillars -->
          <section class="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              ${cat.pillars.map((p, i) => `
                <div class="rounded-3xl bg-white dark:bg-cardDark border border-slate-200 dark:border-slate-800 p-7 shadow-sm">
                  <span class="font-mono text-xs font-bold text-electric dark:text-cyanAccent">0${i + 1} &middot; PILLAR</span>
                  <h2 class="font-display font-extrabold text-xl text-navy dark:text-white mt-2 mb-2">${p.title}</h2>
                  <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">${p.desc}</p>
                </div>
              `).join('')}
            </div>
          </section>

          <!-- Included Core Services -->
          <section class="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="mb-8">
              <span class="text-xs font-bold uppercase tracking-widest text-electric dark:text-cyanAccent">Included Capabilities</span>
              <h2 class="font-display font-extrabold text-2xl sm:text-4xl text-navy dark:text-white mt-1">Services Inside ${cat.shortName}</h2>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              ${catServices.map(s => {
                const safeTitle = s.title.replace(/'/g, "\\'");
                return `
                  <article class="card-lift rounded-3xl bg-white dark:bg-cardDark border border-slate-200 dark:border-slate-800 p-7 flex flex-col justify-between shadow-sm">
                    <div>
                      <div class="flex items-center gap-3 mb-4">
                        <div class="w-11 h-11 rounded-2xl bg-electric/10 dark:bg-electric/20 text-electric dark:text-cyanAccent flex items-center justify-center">
                          <i data-lucide="${s.icon}" class="w-5 h-5"></i>
                        </div>
                        <h3 class="font-display font-extrabold text-xl text-navy dark:text-white">${s.title}</h3>
                      </div>
                      <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">${s.overview}</p>
                      <ul class="space-y-2 mb-6">
                        ${s.deliverables.slice(0, 4).map(d => `
                          <li class="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                            <i data-lucide="check" class="w-4 h-4 text-electric dark:text-cyanAccent shrink-0 mt-0.5"></i>
                            <span>${d}</span>
                          </li>
                        `).join('')}
                      </ul>
                    </div>
                    <div class="flex flex-wrap gap-3 pt-2">
                      <a href="#service/${s.slug}" onclick="navigateTo('service/${s.slug}'); return false;" class="flex-1 py-3 px-5 rounded-xl bg-electric hover:bg-electricHover text-white font-display font-bold text-xs sm:text-sm text-center shadow-electric-glow">
                        View Full Service Page &rarr;
                      </a>
                      <button type="button" onclick="openConsultModal('${safeTitle}')" class="py-3 px-5 rounded-xl bg-slate-100 dark:bg-slate-800 text-navy dark:text-white font-display font-bold text-xs sm:text-sm cursor-pointer">
                        Talk to Us
                      </button>
                    </div>
                  </article>
                `;
              }).join('')}
            </div>
          </section>

          <!-- Cross-Category Navigation -->
          <section class="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 class="font-display font-extrabold text-xl text-navy dark:text-white mb-4">Explore Other Service Categories</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
              ${otherCats.map(oc => `
                <a href="#category/${oc.slug}" onclick="navigateTo('category/${oc.slug}'); return false;" class="card-lift p-6 rounded-3xl bg-slate-50 dark:bg-cardDark border border-slate-200 dark:border-slate-800 hover:border-electric flex items-center justify-between gap-4">
                  <div>
                    <p class="text-xs font-bold uppercase tracking-wider text-electric dark:text-cyanAccent">${oc.shortName}</p>
                    <p class="font-display font-extrabold text-lg text-navy dark:text-white mt-0.5">${oc.name}</p>
                    <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">${oc.tagline}</p>
                  </div>
                  <i data-lucide="arrow-up-right" class="w-5 h-5 text-electric shrink-0"></i>
                </a>
              `).join('')}
            </div>
          </section>
        </div>
      `;
    }

    /* =========================================================================
       11. VIEW 4: INDIVIDUAL SERVICE SUBPAGE (#service/{slug}): ALL 10 SERVICES
    ========================================================================= */
    function renderServiceDetailPage(slug) {
      const s = SERVICES.find(item => item.slug === slug) || SERVICES[0];
      const cat = SERVICE_CATEGORIES.find(c => c.slug === s.category) || SERVICE_CATEGORIES[0];
      const related = SERVICES.filter(item => item.slug !== s.slug).slice(0, 3);
      const safeTitle = s.title.replace(/'/g, "\\'");

      return `
        <div class="page-transition">
          <!-- 1. Breadcrumb & Hero Banner -->
          <section class="relative bg-navy text-white overflow-hidden">
            ${renderSafeImage(s.heroImage, s.title, 'absolute inset-0 w-full h-full object-cover opacity-25', s.shortTitle)}
            <div class="absolute inset-0 bg-gradient-to-r from-obsidian via-navy/92 to-navy/65"></div>
            <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
              <nav class="flex flex-wrap items-center gap-2 text-xs font-semibold text-blue-200 mb-6">
                <a href="#home" onclick="navigateTo('home'); return false;" class="hover:text-white">Home</a>
                <span>/</span>
                <a href="#services" onclick="navigateTo('services'); return false;" class="hover:text-white">Services</a>
                <span>/</span>
                <a href="#category/${cat.slug}" onclick="navigateTo('category/${cat.slug}'); return false;" class="hover:text-white">${cat.shortName}</a>
                <span>/</span>
                <span class="text-cyanAccent">${s.shortTitle}</span>
              </nav>

              <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div class="lg:col-span-8 space-y-5">
                  <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-electric/30 border border-electric/50 text-cyanAccent text-xs font-bold uppercase tracking-wider">
                    <i data-lucide="${s.icon}" class="w-3.5 h-3.5"></i>
                    <span>${s.categoryLabel}</span>
                  </div>
                  <h1 class="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-tight">${s.title}</h1>
                  <p class="text-base sm:text-lg text-blue-100 leading-relaxed max-w-2xl">${s.tagline}</p>
                  <div class="flex flex-wrap gap-3 pt-2">
                    <button type="button" onclick="openConsultModal('${safeTitle}')" class="px-7 py-3.5 rounded-2xl bg-electric hover:bg-electricHover text-white font-display font-bold text-sm shadow-electric-glow inline-flex items-center gap-2 cursor-pointer">
                      <span>Talk to Us</span>
                      <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
                    </button>
                    <a href="#pricing" onclick="navigateTo('pricing'); return false;" class="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-display font-bold text-sm inline-flex items-center gap-2">
                      <span>View Pricing Menu</span>
                    </a>
                  </div>
                </div>

                <!-- 3 Performance KPIs -->
                <div class="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-3">
                  ${s.kpis.map(k => `
                    <div class="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
                      <p class="font-display font-extrabold text-2xl sm:text-3xl text-cyanAccent">${k.value}</p>
                      <p class="text-xs text-blue-100 mt-0.5">${k.label}</p>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          </section>

          <!-- 2. Split Deliverables Showcase -->
          <section class="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div class="lg:col-span-6 space-y-5">
                <span class="text-xs font-bold uppercase tracking-widest text-electric dark:text-cyanAccent">Scope &amp; Deliverables</span>
                <h2 class="font-display font-extrabold text-2xl sm:text-4xl text-navy dark:text-white tracking-tight">${s.shortTitle} Built for Measurable ROI</h2>
                <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">${s.overview}</p>

                <div class="rounded-3xl bg-slate-50 dark:bg-cardDark border border-slate-200 dark:border-slate-800 p-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  ${s.deliverables.map(d => `
                    <div class="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-navy dark:text-slate-200">
                      <i data-lucide="check-circle-2" class="w-4 h-4 text-electric dark:text-cyanAccent shrink-0 mt-0.5"></i>
                      <span>${d}</span>
                    </div>
                  `).join('')}
                </div>

                <div class="pt-2">
                  <button type="button" onclick="openConsultModal('${safeTitle}')" class="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-electric text-electric dark:text-cyanAccent hover:bg-electric hover:text-white font-display font-bold text-sm transition-all cursor-pointer">
                    <span>Request Custom ${s.shortTitle} Scope</span>
                    <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
                  </button>
                </div>
              </div>

              <div class="lg:col-span-6">
                <div class="rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl group">
                  ${renderSafeImage(s.mockupImage, s.title + ' Visual Preview', 'w-full h-[340px] sm:h-[400px] object-cover img-zoom', s.shortTitle)}
                </div>
              </div>
            </div>
          </section>

          <!-- 3. Common Challenges vs. The NexaGen Advantage -->
          <section class="py-14 bg-slate-50/80 dark:bg-cardDark/25 border-y border-slate-200/80 dark:border-slate-800/80 reveal">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div class="text-center max-w-2xl mx-auto mb-10">
                <span class="text-xs font-bold uppercase tracking-widest text-electric dark:text-cyanAccent">Why Switch to NexaGen</span>
                <h2 class="font-display font-extrabold text-2xl sm:text-4xl text-navy dark:text-white mt-2">Common Bottlenecks vs. Our Solution</h2>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="rounded-3xl bg-white dark:bg-cardDark border border-rose-200 dark:border-rose-900/50 p-7">
                  <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 text-xs font-bold uppercase mb-5">
                    <i data-lucide="alert-triangle" class="w-3.5 h-3.5"></i>
                    <span>Common Challenges</span>
                  </div>
                  <ul class="space-y-3.5">
                    ${s.challenges.map(c => `
                      <li class="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
                        <i data-lucide="x-circle" class="w-5 h-5 text-rose-500 shrink-0 mt-0.5"></i>
                        <span>${c}</span>
                      </li>
                    `).join('')}
                  </ul>
                </div>

                <div class="rounded-3xl bg-white dark:bg-cardDark border border-emerald-200 dark:border-emerald-900/50 p-7">
                  <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase mb-5">
                    <i data-lucide="shield-check" class="w-3.5 h-3.5"></i>
                    <span>The NexaGen Advantage</span>
                  </div>
                  <ul class="space-y-3.5">
                    ${s.advantages.map(a => `
                      <li class="flex items-start gap-3 text-sm font-medium text-navy dark:text-slate-200">
                        <i data-lucide="check-circle-2" class="w-5 h-5 text-emerald-500 shrink-0 mt-0.5"></i>
                        <span>${a}</span>
                      </li>
                    `).join('')}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <!-- 4. Interactive 5-Step Pill Workflow Diagram (Graph-Paper Style) -->
          <section class="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
            <div class="text-center max-w-2xl mx-auto mb-10">
              <span class="text-xs font-bold uppercase tracking-widest text-electric dark:text-cyanAccent">Execution Architecture</span>
              <h2 class="font-display font-extrabold text-2xl sm:text-4xl text-navy dark:text-white mt-2">Our 5-Stage ${s.shortTitle} Workflow</h2>
            </div>
            <div id="serviceWorkflowMount">${renderServiceWorkflowInner()}</div>
          </section>

          <!-- 5. 3-Stage 90-Day Growth Roadmap -->
          <section class="py-14 bg-slate-50/80 dark:bg-cardDark/25 border-y border-slate-200/80 dark:border-slate-800/80 reveal">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div class="text-center max-w-2xl mx-auto mb-10">
                <span class="text-xs font-bold uppercase tracking-widest text-electric dark:text-cyanAccent">90-Day Execution Plan</span>
                <h2 class="font-display font-extrabold text-2xl sm:text-4xl text-navy dark:text-white mt-2">What Happens After You Partner With Us</h2>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                ${s.roadmap.map((r, i) => `
                  <div class="rounded-3xl bg-white dark:bg-cardDark border border-slate-200 dark:border-slate-800 p-7 shadow-sm relative">
                    <span class="inline-block px-3 py-1 rounded-full bg-electric/10 text-electric dark:text-cyanAccent font-mono text-xs font-bold mb-4">${r.phase}</span>
                    <h3 class="font-display font-extrabold text-xl text-navy dark:text-white mb-2">${r.title}</h3>
                    <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">${r.desc}</p>
                    <span class="absolute top-6 right-6 font-display font-extrabold text-3xl text-slate-100 dark:text-slate-800">0${i + 1}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </section>

          <!-- 6. Tools & Tech Stack Badges -->
          <section class="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center reveal">
            <span class="text-xs font-bold uppercase tracking-widest text-electric dark:text-cyanAccent">Enterprise Stack</span>
            <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-navy dark:text-white mt-2 mb-6">Tools &amp; Platforms We Use</h2>
            <div class="flex flex-wrap items-center justify-center gap-3">
              ${s.tools.map(t => `
                <span class="px-5 py-2.5 rounded-2xl bg-white dark:bg-cardDark border border-slate-200 dark:border-slate-800 font-display font-bold text-sm text-navy dark:text-slate-200 shadow-sm">
                  ${t}
                </span>
              `).join('')}
            </div>
          </section>

          <!-- Service-Specific FAQ Accordion -->
          ${renderSplitFaqSection(s.faqs, `${s.shortTitle} FAQs`, `Common questions about our ${s.shortTitle} process, timelines, and deliverables.`, `svc-${s.slug}`)}

          <!-- Related Services -->
          <section class="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 class="font-display font-extrabold text-2xl text-navy dark:text-white mb-6">Related NexaGen Services</h3>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
              ${related.map(rel => `
                <a href="#service/${rel.slug}" onclick="navigateTo('service/${rel.slug}'); return false;" class="card-lift p-6 rounded-3xl bg-white dark:bg-cardDark border border-slate-200 dark:border-slate-800 hover:border-electric transition-all">
                  <div class="w-10 h-10 rounded-xl bg-electric/10 text-electric dark:text-cyanAccent flex items-center justify-center mb-3">
                    <i data-lucide="${rel.icon}" class="w-5 h-5"></i>
                  </div>
                  <h4 class="font-display font-extrabold text-base text-navy dark:text-white mb-1">${rel.title}</h4>
                  <p class="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">${rel.tagline}</p>
                </a>
              `).join('')}
            </div>
          </section>
        </div>
      `;
    }

    function renderServiceWorkflowInner() {
      const st = WORKFLOW_STEPS_5[activeWorkflowStep] || WORKFLOW_STEPS_5[0];
      return `
        <div class="rounded-3xl bg-white dark:bg-cardDark border border-slate-200 dark:border-slate-800 p-6 sm:p-10 shadow-soft-card">
          <!-- Top Pill Tabs -->
          <div class="flex flex-wrap items-center justify-center gap-2 p-2 rounded-full bg-slate-100 dark:bg-slate-900/90 max-w-2xl mx-auto mb-10">
            ${WORKFLOW_STEPS_5.map((w, idx) => `
              <button type="button" onclick="selectWorkflowStep(${idx})" class="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-display font-bold transition-all cursor-pointer ${idx === activeWorkflowStep ? 'bg-navy dark:bg-electric text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:text-navy dark:hover:text-white'}">
                <span class="w-5 h-5 rounded-full text-[11px] flex items-center justify-center ${idx === activeWorkflowStep ? 'bg-electric dark:bg-white dark:text-navy text-white' : 'bg-slate-200 dark:bg-slate-800'}">${idx + 1}</span>
                <span>${w.label}</span>
              </button>
            `).join('')}
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <!-- Left Step Number & Narrative -->
            <div class="lg:col-span-5 space-y-4">
              <div class="font-display font-extrabold text-6xl sm:text-7xl text-electric dark:text-cyanAccent leading-none">${st.num}</div>
              <h3 class="font-display font-extrabold text-2xl sm:text-3xl text-navy dark:text-white leading-tight">${st.title}</h3>
              <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">${st.desc}</p>
            </div>

            <!-- Right Graph-Paper Interactive Flowchart Diagram -->
            <div class="lg:col-span-7 graph-paper rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-cardDark border border-slate-200 dark:border-slate-700 text-xs font-mono font-bold text-navy dark:text-cyanAccent mb-6">
                <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
                Workflow &middot; Stage ${st.num}
              </div>

              <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
                ${st.nodes.map((node, nIdx) => `
                  <div class="w-full sm:flex-1 p-4 rounded-2xl bg-white dark:bg-cardDark border-2 ${nIdx === 2 ? 'border-electric shadow-electric-glow' : 'border-slate-300 dark:border-slate-700'} text-center">
                    <span class="font-mono text-[10px] uppercase tracking-widest text-slate-400">Step ${st.num}.${nIdx + 1}</span>
                    <p class="font-display font-bold text-xs sm:text-sm text-navy dark:text-white mt-1">${node}</p>
                  </div>
                  ${nIdx < 2 ? `<i data-lucide="arrow-right" class="w-5 h-5 text-electric dark:text-cyanAccent rotate-90 sm:rotate-0 shrink-0"></i>` : ''}
                `).join('')}
              </div>

              <!-- Progress Bars -->
              <div class="flex items-center justify-center gap-2 mt-8">
                ${WORKFLOW_STEPS_5.map((_, i) => `
                  <button type="button" onclick="selectWorkflowStep(${i})" aria-label="Step ${i + 1}" class="h-1.5 rounded-full transition-all cursor-pointer ${i === activeWorkflowStep ? 'w-10 bg-electric' : 'w-5 bg-slate-300 dark:bg-slate-700'}"></button>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    }

    window.selectWorkflowStep = function(idx) {
      activeWorkflowStep = idx;
      const mount = document.getElementById('serviceWorkflowMount');
      if (mount) {
        mount.innerHTML = renderServiceWorkflowInner();
        refreshIcons();
      }
    };

    /* =========================================================================
       12. VIEW 5: PRICING PAGE (#pricing): EXACT 10 TITLES + "TALK TO US" CTA
    ========================================================================= */
    function renderPricingPage(filterKey) {
      activePricingFilter = filterKey || 'all';
      const filteredPricing = activePricingFilter === 'all' ? SERVICES : SERVICES.filter(s => s.category === activePricingFilter);
      const pricingFilters = [
        { id: 'all', label: 'All Services', count: SERVICES.length },
        { id: 'growth', label: 'Growth & Ads', count: SERVICES.filter(s => s.category === 'growth').length },
        { id: 'web-tech', label: 'Web & Tech', count: SERVICES.filter(s => s.category === 'web-tech').length },
        { id: 'brand-creative', label: 'Brand & Creative', count: SERVICES.filter(s => s.category === 'brand-creative').length }
      ];
      const models = [
        { title: 'Monthly Growth Retainer', badge: 'Most Popular', desc: 'Dedicated ongoing execution for compounding SEO, Paid Media, Social Media, Email, and Video Editing.' },
        { title: 'Fixed-Scope Project Build', badge: 'One-Time Sprint', desc: 'Ideal for Shopify/WordPress/Custom Web Development, Brand Identity Books, and HubSpot/Salesforce CRM setups.' },
        { title: 'Full-Stack Dedicated Pod', badge: 'Enterprise Scale', desc: 'Bundle 3+ verticals under one unified growth pod led directly by Ebad Ur Rehman and Suleman Ghazi.' }
      ];

      return `
        <div class="page-transition">
          <section class="pt-12 pb-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-electric/10 dark:bg-electric/20 text-electric dark:text-cyanAccent text-xs font-bold uppercase tracking-widest mb-4">
              Custom Scopes &middot; Transparent Deliverables
            </span>
            <h1 class="font-display font-extrabold text-3xl sm:text-5xl text-navy dark:text-white tracking-tight">
              NexaGen Service &amp; <span class="text-electric dark:text-cyanAccent">Pricing Menu</span>
            </h1>
            <p class="text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mt-3">
              Every service is tailored to your market, goals, and growth stage. Explore our 10 core service scopes below and click <strong>Talk to Us</strong> for a custom proposal.
            </p>

            <div class="flex flex-wrap items-center justify-center gap-2.5 mt-8">
              ${pricingFilters.map(f => `
                <button type="button" onclick="filterPricingCards('${f.id}')" class="px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-display font-bold transition-all cursor-pointer border ${activePricingFilter === f.id ? 'bg-electric text-white border-electric shadow-electric-glow' : 'bg-white dark:bg-cardDark text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-electric/50'}">
                  ${f.label} <span class="ml-1 opacity-75">(${f.count})</span>
                </button>
              `).join('')}
            </div>
          </section>

          <section class="pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              ${filteredPricing.map((s, idx) => {
                const safeTitle = s.title.replace(/'/g, "\\'");
                return `
                  <article class="card-lift rounded-3xl bg-white dark:bg-cardDark border border-slate-200 dark:border-slate-800 p-7 flex flex-col justify-between shadow-sm hover:border-electric/60">
                    <div>
                      <div class="flex items-center justify-between gap-3 mb-5">
                        <div class="w-11 h-11 rounded-2xl bg-electric/10 dark:bg-electric/20 text-electric dark:text-cyanAccent flex items-center justify-center">
                          <i data-lucide="${s.icon}" class="w-5 h-5"></i>
                        </div>
                        <span class="font-mono text-xs font-bold text-slate-400">#${String(idx + 1).padStart(2, '0')}</span>
                      </div>

                      <h2 class="font-display font-extrabold text-xl text-navy dark:text-white leading-snug mb-4">${s.title}</h2>
                      <div class="h-px bg-slate-100 dark:bg-slate-800 mb-5"></div>

                      <ul class="space-y-2.5 mb-7">
                        ${s.deliverables.map(d => `
                          <li class="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            <i data-lucide="check" class="w-4 h-4 text-electric dark:text-cyanAccent shrink-0 mt-0.5"></i>
                            <span>${d}</span>
                          </li>
                        `).join('')}
                      </ul>
                    </div>

                    <div class="space-y-2.5 pt-2">
                      <button type="button" onclick="openConsultModal('${safeTitle}')" class="w-full py-3.5 px-5 rounded-xl font-display font-bold text-sm text-white bg-electric hover:bg-electricHover shadow-electric-glow inline-flex items-center justify-center gap-2 transition-all cursor-pointer">
                        <span>Talk to Us</span>
                        <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
                      </button>
                      <a href="#service/${s.slug}" onclick="navigateTo('service/${s.slug}'); return false;" class="block text-center text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-electric dark:hover:text-cyanAccent py-1">
                        View Full Service Details &rarr;
                      </a>
                    </div>
                  </article>
                `;
              }).join('')}
            </div>
          </section>

          <section class="py-14 bg-slate-50/80 dark:bg-cardDark/25 border-y border-slate-200/80 dark:border-slate-800/80 reveal">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div class="text-center max-w-2xl mx-auto mb-10">
                <span class="text-xs font-bold uppercase tracking-widest text-electric dark:text-cyanAccent">Flexible Engagement</span>
                <h2 class="font-display font-extrabold text-2xl sm:text-4xl text-navy dark:text-white mt-2">Choose How You Scale With Us</h2>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                ${models.map(m => `
                  <div class="rounded-3xl bg-white dark:bg-cardDark border border-slate-200 dark:border-slate-800 p-7 shadow-sm">
                    <span class="inline-block px-3 py-1 rounded-full bg-electric/10 text-electric dark:text-cyanAccent text-xs font-bold uppercase tracking-wider mb-4">${m.badge}</span>
                    <h3 class="font-display font-extrabold text-xl text-navy dark:text-white mb-2.5">${m.title}</h3>
                    <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">${m.desc}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          </section>

          ${renderSplitFaqSection(HOME_FAQS, 'Pricing & Scope FAQs', 'Have questions about custom retainers, timelines, or bundled discounts? Talk to our team.', 'pricing')}
        </div>
      `;
    }

    window.filterPricingCards = function(filterId) {
      document.getElementById('appRoot').innerHTML = renderPricingPage(filterId);
      refreshIcons();
      initScrollReveal();
    };

    /* =========================================================================
       13. VIEW 6: ABOUT PAGE (#about): OPERATING SINCE 2024 + BOARD MEMBERS
    ========================================================================= */
    function renderAboutPage() {
      const timeline = [
        { year: '2024', title: 'NexaGen Digital Agency Founded', desc: 'Launched with a focused mission: unite performance digital marketing, modern web engineering, and senior visual design under one roof.' },
        { year: '2025', title: 'Full-Stack Expansion & CRM Automation', desc: 'Expanded into Shopify/WordPress custom builds, HubSpot & Salesforce RevOps, verified B2B lead hunting, and AI-assisted search (AEO/GEO).' },
        { year: '2026', title: 'Omnichannel Growth & AI Search Leaders', desc: 'Managing 10 core digital verticals including emerging ChatGPT Ads, studio video production, and global multi-channel brand retainers.' }
      ];

      return `
        <div class="page-transition">
          <section class="pt-12 pb-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="max-w-3xl">
              <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-electric/10 dark:bg-electric/20 text-electric dark:text-cyanAccent text-xs font-bold uppercase tracking-widest mb-4">
                Operating Since 2024
              </span>
              <h1 class="font-display font-extrabold text-3xl sm:text-5xl text-navy dark:text-white tracking-tight leading-tight">
                Built to Scale Ambitious Brands Through <span class="text-electric dark:text-cyanAccent">Strategy, Code &amp; Craft.</span>
              </h1>
              <p class="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mt-4">
                Since 2024, NexaGen Digital Agency has helped e-commerce stores, B2B startups, and enterprise teams replace fragmented freelancers with one accountable, high-velocity digital growth partner.
              </p>
            </div>
          </section>

          <!-- Mission, Vision & Values -->
          <section class="py-12 bg-slate-50/80 dark:bg-cardDark/25 border-y border-slate-200/80 dark:border-slate-800/80">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div class="rounded-3xl bg-white dark:bg-cardDark border border-slate-200 dark:border-slate-800 p-7">
                <div class="w-11 h-11 rounded-2xl bg-electric/10 text-electric dark:text-cyanAccent flex items-center justify-center mb-4">
                  <i data-lucide="target" class="w-5 h-5"></i>
                </div>
                <h2 class="font-display font-extrabold text-xl text-navy dark:text-white mb-2">Our Mission</h2>
                <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">Deliver transparent, revenue-attributed digital growth by fusing technical SEO, omnichannel ads, automated CRMs, and unforgettable creative.</p>
              </div>

              <div class="rounded-3xl bg-white dark:bg-cardDark border border-slate-200 dark:border-slate-800 p-7">
                <div class="w-11 h-11 rounded-2xl bg-electric/10 text-electric dark:text-cyanAccent flex items-center justify-center mb-4">
                  <i data-lucide="eye" class="w-5 h-5"></i>
                </div>
                <h2 class="font-display font-extrabold text-xl text-navy dark:text-white mb-2">Our Vision</h2>
                <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">To be the most trusted full-stack growth partner for modern brands navigating AI search, paid media evolution, and visual storytelling.</p>
              </div>

              <div class="rounded-3xl bg-white dark:bg-cardDark border border-slate-200 dark:border-slate-800 p-7">
                <div class="w-11 h-11 rounded-2xl bg-electric/10 text-electric dark:text-cyanAccent flex items-center justify-center mb-4">
                  <i data-lucide="award" class="w-5 h-5"></i>
                </div>
                <h2 class="font-display font-extrabold text-xl text-navy dark:text-white mb-2">Our Core Values</h2>
                <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">Radical transparency, 100% client asset ownership, speed of execution, and relentless obsession with measurable ROI.</p>
              </div>
            </div>
          </section>

          <!-- Board Members Section (STRICT PRIORITY: EBAD #1, SULEMAN #2) -->
          <section class="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
            <div class="max-w-2xl mb-10">
              <span class="text-xs font-bold uppercase tracking-widest text-electric dark:text-cyanAccent">Agency Governance &amp; Direction</span>
              <h2 class="font-display font-extrabold text-3xl sm:text-4xl text-navy dark:text-white tracking-tight mt-2">Board Members</h2>
              <p class="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2">Every client partnership is guided directly by our executive leadership across brand growth and senior visual direction.</p>
            </div>
            ${renderBoardCards()}
          </section>

          <!-- 2024–2026 Agency Timeline -->
          <section class="py-14 bg-slate-50/80 dark:bg-cardDark/25 border-t border-slate-200/80 dark:border-slate-800/80 reveal">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div class="text-center max-w-xl mx-auto mb-10">
                <span class="text-xs font-bold uppercase tracking-widest text-electric dark:text-cyanAccent">Our Journey</span>
                <h2 class="font-display font-extrabold text-3xl text-navy dark:text-white mt-2">Growing Strong Since 2024</h2>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                ${timeline.map(t => `
                  <div class="rounded-3xl bg-white dark:bg-cardDark border border-slate-200 dark:border-slate-800 p-7 shadow-sm">
                    <span class="inline-block px-3.5 py-1 rounded-full bg-electric text-white font-mono text-xs font-bold mb-4">${t.year}</span>
                    <h3 class="font-display font-extrabold text-xl text-navy dark:text-white mb-2">${t.title}</h3>
                    <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">${t.desc}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          </section>
        </div>
      `;
    }

    /* =========================================================================
       14. VIEW 7: CONTACT PAGE (#contact): FORMSUBMIT.CO CONNECTED
    ========================================================================= */
    function renderContactPage() {
      return `
        <div class="page-transition">
          <section class="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <!-- Left Contact Details -->
              <div class="lg:col-span-5 space-y-6">
                <div>
                  <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-electric/10 dark:bg-electric/20 text-electric dark:text-cyanAccent text-xs font-bold uppercase tracking-widest mb-3">
                    Direct Access
                  </span>
                  <h1 class="font-display font-extrabold text-3xl sm:text-5xl text-navy dark:text-white tracking-tight">Let’s Build Your Growth Roadmap.</h1>
                  <p class="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                    Share your goals and our team will reply within 24 hours with a tailored scope and next steps.
                  </p>
                </div>

                <!-- Email Card -->
                <div class="p-5 rounded-2xl bg-white dark:bg-cardDark border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shadow-sm">
                  <div class="flex items-center gap-3.5 min-w-0">
                    <div class="w-11 h-11 rounded-xl bg-electric/10 text-electric dark:text-cyanAccent flex items-center justify-center shrink-0">
                      <i data-lucide="mail" class="w-5 h-5"></i>
                    </div>
                    <div class="min-w-0">
                      <p class="text-xs font-bold uppercase tracking-wider text-slate-400">Email Us</p>
                      <a href="mailto:${AGENCY_EMAIL}" class="font-display font-bold text-sm text-navy dark:text-white hover:text-electric truncate block">${AGENCY_EMAIL}</a>
                    </div>
                  </div>
                  <button type="button" onclick="copyText('${AGENCY_EMAIL}', 'Email copied!')" class="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-electric cursor-pointer" title="Copy Email">
                    <i data-lucide="copy" class="w-4 h-4"></i>
                  </button>
                </div>

                <!-- Phone / WhatsApp Card -->
                <div class="p-5 rounded-2xl bg-white dark:bg-cardDark border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shadow-sm">
                  <div class="flex items-center gap-3.5">
                    <div class="w-11 h-11 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                      <i data-lucide="phone" class="w-5 h-5"></i>
                    </div>
                    <div>
                      <p class="text-xs font-bold uppercase tracking-wider text-slate-400">Phone / WhatsApp</p>
                      <a href="tel:${AGENCY_PHONE}" class="font-display font-bold text-sm text-navy dark:text-white hover:text-electric block">${AGENCY_PHONE}</a>
                    </div>
                  </div>
                  <button type="button" onclick="copyText('${AGENCY_PHONE}', 'Phone number copied!')" class="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-electric cursor-pointer" title="Copy Phone">
                    <i data-lucide="copy" class="w-4 h-4"></i>
                  </button>
                </div>

                <!-- Business Hours -->
                <div class="p-5 rounded-2xl bg-slate-50 dark:bg-cardDark/60 border border-slate-200 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-300 space-y-1">
                  <p class="font-display font-bold text-navy dark:text-white">Agency Response Hours</p>
                  <p>Monday – Saturday: 9:00 AM – 8:00 PM (PKT / Global Remote)</p>
                  <p class="text-xs text-electric dark:text-cyanAccent font-semibold pt-1">Average proposal turnaround: Under 24 hours</p>
                </div>
              </div>

              <!-- Right Contact Form -->
              <div class="lg:col-span-7 rounded-3xl bg-white dark:bg-cardDark border border-slate-200 dark:border-slate-800 p-7 sm:p-10 shadow-soft-card">
                <h2 class="font-display font-extrabold text-2xl text-navy dark:text-white mb-6">Send Us a Message</h2>
                <form id="pageContactForm" onsubmit="handlePageContactSubmit(event)" class="space-y-4">
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label for="contactName" class="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Full Name *</label>
                      <input id="contactName" type="text" required placeholder="Alex Morgan" class="w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-navy dark:text-white focus:outline-none focus:border-electric focus:ring-2 focus:ring-electric/20" />
                    </div>
                    <div>
                      <label for="contactEmail" class="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Work Email *</label>
                      <input id="contactEmail" type="email" required placeholder="alex@company.com" class="w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-navy dark:text-white focus:outline-none focus:border-electric focus:ring-2 focus:ring-electric/20" />
                    </div>
                  </div>

                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label for="contactPhone" class="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Phone / WhatsApp</label>
                      <input id="contactPhone" type="tel" placeholder="+92 3XX XXXXXXX" class="w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-navy dark:text-white focus:outline-none focus:border-electric focus:ring-2 focus:ring-electric/20" />
                    </div>
                    <div>
                      <label for="contactService" class="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Primary Service *</label>
                      <select id="contactService" required class="w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-navy dark:text-white focus:outline-none focus:border-electric focus:ring-2 focus:ring-electric/20">
                        <option value="Full-Stack Digital Growth">Full-Stack Digital Growth</option>
                        ${SERVICES.map(s => `<option value="${s.title}">${s.title}</option>`).join('')}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label for="contactDetails" class="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Project Details &amp; Goals *</label>
                    <textarea id="contactDetails" rows="4" required placeholder="Tell us about your website, target audience, timeline, and goals..." class="w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-navy dark:text-white focus:outline-none focus:border-electric focus:ring-2 focus:ring-electric/20 resize-none"></textarea>
                  </div>

                  <div class="pt-2 flex flex-col sm:flex-row gap-3">
                    <button id="pageContactSubmitBtn" type="submit" class="flex-1 py-4 px-6 rounded-xl bg-electric hover:bg-electricHover text-white font-display font-bold text-sm shadow-electric-glow inline-flex items-center justify-center gap-2 transition-all cursor-pointer">
                      <span>Send Inquiry</span>
                      <i data-lucide="send" class="w-4 h-4"></i>
                    </button>
                    <button type="button" onclick="copyContactBrief()" class="py-4 px-5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-navy dark:text-white font-display font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer">
                      <i data-lucide="copy" class="w-4 h-4 text-electric dark:text-cyanAccent"></i>
                      <span>Copy Brief</span>
                    </button>
                  </div>
                </form>
                <div id="pageContactFeedback" class="hidden mt-4"></div>
              </div>
            </div>
          </section>
        </div>
      `;
    }

    window.copyContactBrief = function() {
      const name = (document.getElementById('contactName')?.value || '').trim() || '[Your Name]';
      const email = (document.getElementById('contactEmail')?.value || '').trim() || '[Your Email]';
      const phone = (document.getElementById('contactPhone')?.value || '').trim() || '[Your Phone]';
      const service = document.getElementById('contactService')?.value || 'Digital Marketing';
      const details = (document.getElementById('contactDetails')?.value || '').trim() || 'Looking to discuss scope and proposal.';
      copyText(`Hi NexaGen Digital Agency,\n\nService: ${service}\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nDetails: ${details}`, 'Contact brief copied!');
    };

    /* =========================================================================
       15. ROUTER, SCROLL REVEAL & COUNTER ANIMATIONS
    ========================================================================= */
    const SERVICE_SLUG_ALIASES = {
      'web-dev': 'web-development',
      'lead-gen': 'lead-generation',
      'graphic-design': 'graphic-designing'
    };


    const WK_SRC = {"asraderm":"assets/img/asraderm.webp","black-adgroups":"assets/img/black-adgroups.webp","black-campaigns":"assets/img/black-campaigns.webp","black-ga":"assets/img/black-ga.webp","black-gads":"assets/img/black-gads.webp","black-gsc":"assets/img/black-gsc.webp","d-book-library":"assets/img/d-book-library.webp","d-caps-apparel":"assets/img/d-caps-apparel.webp","d-debating-invite":"assets/img/d-debating-invite.webp","d-eid-prayer":"assets/img/d-eid-prayer.webp","d-friday-schedule":"assets/img/d-friday-schedule.webp","d-government-sector":"assets/img/d-government-sector.webp","d-gtech-courses":"assets/img/d-gtech-courses.webp","d-media-orientation":"assets/img/d-media-orientation.webp","d-moringa-tea":"assets/img/d-moringa-tea.webp","d-new-year":"assets/img/d-new-year.webp","d-pakistan-day":"assets/img/d-pakistan-day.webp","d-paris-vlog":"assets/img/d-paris-vlog.webp","d-private-sector":"assets/img/d-private-sector.webp","d-quaid-e-azam":"assets/img/d-quaid-e-azam.webp","d-ramadan":"assets/img/d-ramadan.webp","d-school-banner":"assets/img/d-school-banner.webp","d-watch-offer":"assets/img/d-watch-offer.webp","d-welcome-drive":"assets/img/d-welcome-drive.webp","datamining":"assets/img/datamining.webp","email":"assets/img/email.webp","gads-table":"assets/img/gads-table.webp","hitech-gads":"assets/img/hitech-gads.webp","hitech-meta":"assets/img/hitech-meta.webp","hitech-search":"assets/img/hitech-search.webp","makkahtour":"assets/img/makkahtour.webp","navicosoft":"assets/img/navicosoft.webp","premier":"assets/img/premier.webp","royalbathrooms":"assets/img/royalbathrooms.webp","weartofit":"assets/img/weartofit.webp"};
    const WK_PROJECTS = [
      {id:'black',name:'blackcareverywhere.com',url:'https://blackcareverywhere.com',role:'SEO and Google Ads',stats:[['56.3K','Search clicks'],['10.2M','Search impressions'],['1.06K','Ad conversions'],['$6.27','Cost per conversion']],shots:[['black-gads','Google Ads report for blackcareverywhere.com showing 3.73K clicks and 1.06K conversions at $6.27 each','Google Ads, 3.73K clicks'],['black-gsc','Google Search Console report for blackcareverywhere.com showing 56.3K clicks and 10.2M impressions','Search Console, 56.3K clicks'],['black-ga','Google Analytics home dashboard for blackcareverywhere.com','Google Analytics home'],['black-campaigns','Google Ads campaigns overview for blackcareverywhere.com','Google Ads campaigns'],['black-adgroups','Google Ads ad groups report for blackcareverywhere.com','Google Ads ad groups']]},
      {id:'wear',name:'weartofit.com',url:'https://weartofit.com',role:'SEO',stats:[['113K','Total clicks'],['1.84M','Total impressions'],['6.1%','Average CTR'],['17.2','Average position']],shots:[['weartofit','Google Search Console performance for weartofit.com showing 113K clicks and 1.84M impressions','Search Console performance']]},
      {id:'hitech',name:'hitech-machinery.com',url:'https://hitech-machinery.com',role:'SEO, Google Ads and Meta Ads',stats:[['6.85K','Search clicks'],['280K','Search impressions'],['25.1K','Google Ads clicks'],['143','Meta conversations']],shots:[['hitech-search','Google Search Console report for hitech-machinery.com with 6.85K clicks over 3 months','Search Console, 3 months'],['hitech-gads','Google Ads report for hitech-machinery.com with 1.03M impressions and 25.1K clicks','Google Ads, 1.03M impressions'],['hitech-meta','Meta Ads report for hitech-machinery.com showing 143 messaging conversations','Meta Ads, 143 conversations']]},
      {id:'asra',name:'asraderm.pk',url:'https://asraderm.pk',role:'SEO',stats:[['506','Conversions'],['288.51','From organic search']],shots:[['asraderm','Google Analytics conversions by channel for asraderm.pk, 506 total with 288.51 from organic search','Google Analytics conversions by channel']]},
      {id:'makkah',name:'makkahtour.co.uk',url:'https://makkahtour.co.uk',role:'SEO',stats:[['7.64K','Total clicks'],['137K','Total impressions'],['12.2','Average position']],shots:[['makkahtour','Search Console performance for makkahtour.co.uk, 7.64K clicks in the last 28 days','Search results, last 28 days']]},
      {id:'navico',name:'navicosoft.com',url:'https://navicosoft.com',role:'SEO',stats:[['39','Authority Score'],['76.8K','Organic traffic'],['13.3K','Organic keywords'],['577.9K','Backlinks']],shots:[['navicosoft','SEO overview for navicosoft.com: authority score 39, 76.8K organic traffic, 577.9K backlinks','Authority, traffic, keywords, backlinks']]},
      {id:'royal',name:'royalbathrooms.co.uk',url:'https://royalbathrooms.co.uk',role:'SEO',stats:[['35','Authority Score'],['54.8K','Organic traffic'],['16K','Organic keywords'],['29.3K','Backlinks']],shots:[['royalbathrooms','SEO overview for royalbathrooms.co.uk: 54.8K organic traffic and 16K organic keywords','Authority, traffic, keywords, backlinks']]},
      {id:'premier',name:'premieraccountservices.com',url:'https://www.premieraccountservices.com',role:'Google Ads',stats:[['299','Clicks'],['6.1K','Impressions'],['$6.78','Average CPC'],['$2.03K','Cost']],shots:[['premier','Google Ads performance for premieraccountservices.com, 299 clicks from June to September 2026','Google Ads, Jun 7 to Sep 6, 2026']]},
      {id:'email',name:'Email marketing',url:'',role:'Mailchimp and Brevo campaigns',stats:[['13K','Emails sent']],shots:[['email','Mailchimp campaign report showing recipients, opens and clicks for an email marketing campaign','Campaign reports']]},
      {id:'ads',name:'Google Ads campaigns',url:'',role:'Google Ads management',stats:[['Multi-campaign','Search, display and video']],shots:[['gads-table','Google Ads campaigns table with budgets, clicks, conversions and cost per conversion','Campaigns table']]},
      {id:'data',name:'Data mining',url:'',role:'Lead generation and data mining',stats:[['10','Manufacturer industry lists']],shots:[['datamining','Folders of manufacturer lead lists by industry built through data mining for B2B outreach','Industry data folders']]}
    ];
    const WK_DESIGNS = [
      ['d-quaid-e-azam','Quaid-e-Azam Day 25 December social media post','Social media'],
      ['d-media-orientation','Digital media team orientation event poster','Event design'],
      ['d-pakistan-day','23 March Pakistan Day commemorative poster','Social media'],
      ['d-book-library','Ramadan special library book club event poster','Event design'],
      ['d-gtech-courses','G-Tech computer courses promotional flyer','Social media'],
      ['d-moringa-tea','Moringa tea product social media advert','Social media'],
      ['d-debating-invite','All Pakistan parliamentary debating championship invitation','Event design'],
      ['d-new-year','New Year 2026 greeting post for a university directorate','Social media'],
      ['d-private-sector','Private sector careers guide social media post','Social media'],
      ['d-government-sector','Government sector careers guide social media post','Social media'],
      ['d-welcome-drive','Orientation drive welcome graphic','Event design'],
      ['d-ramadan','Ramadan Mubarak greeting design','Social media'],
      ['d-eid-prayer','Eid ul Fitr prayer time announcement design','Social media'],
      ['d-friday-schedule','Friday prayer timetable announcement in Urdu','Social media'],
      ['d-watch-offer','Watch offer social media advert with discount','Social media'],
      ['d-school-banner','School promotional banner design','Print & apparel'],
      ['d-caps-apparel','Branded cap and apparel mockup design','Print & apparel'],
      ['d-paris-vlog','Paris travel vlog thumbnail design','Digital graphics']
    ];
    const WK_G = {}; const WK_IDX = {}; let WK_TAB = 'perf'; let wkLbState = {g:null,i:0};
    function wkCard(p, i) {
      WK_G[p.id] = p.shots.map(s => ({src:WK_SRC[s[0]], alt:s[1], cap:`${p.name}: ${s[2]}`}));
      WK_IDX[p.id] = 0;
      const s0 = p.shots[0];
      const thumbs = p.shots.length > 1 ? `<div class="wk-thumbs">${p.shots.map((s,k) => `<button type="button" class="wk-thumb" aria-label="Show ${s[2]}" aria-current="${k===0}" onclick="wkSwap('${p.id}',${k})"><img src="${WK_SRC[s[0]]}" alt="" loading="lazy" decoding="async"></button>`).join('')}</div>` : '';
      const link = p.url ? `<a class="wk-link" href="${p.url}" target="_blank" rel="noopener noreferrer">${p.url.replace(/^https?:\/\/(www\.)?/,'')}</a>` : '';
      return `
      <article class="wk-card wk-anim" style="--d:${Math.min(i,5)*90}ms">
        <div>
          <p class="wk-role">${p.role}</p>
          <h3 class="wk-name">${p.name}</h3>${link}
          <div class="wk-stats">${p.stats.map(s => `<div class="wk-stat" ${p.stats.length===1?'style="grid-column:1/-1"':''}><b>${s[0]}</b><span>${s[1]}</span></div>`).join('')}</div>
        </div>
        <div>
          <div class="wk-frame">
            <div class="wk-bar"><i></i><i></i><i></i><b id="wkcap-${p.id}">${s0[2]}</b></div>
            <button type="button" class="wk-shotbtn" onclick="wkOpen('${p.id}')" aria-label="Enlarge screenshot of ${p.name}"><img id="wkimg-${p.id}" src="${WK_SRC[s0[0]]}" alt="${s0[1]}" loading="lazy" decoding="async"></button>
          </div>${thumbs}
        </div>
      </article>`;
    }
    function wkTile(d, i, k) {
      WK_G.designs = WK_G.designs || [];
      WK_G.designs[k] = {src:WK_SRC[d[0]], alt:d[1], cap:`${d[1]} (${d[2]})`};
      return `<button type="button" class="wk-tile wk-anim" style="--d:${(i%4)*80}ms" onclick="wkOpen('designs',${k})" aria-label="Enlarge: ${d[1]}"><img src="${WK_SRC[d[0]]}" alt="${d[1]}" loading="lazy" decoding="async"><span>${d[2]}</span></button>`;
    }
    function wkPerf() {
      const first = WK_PROJECTS.slice(0,4).map((p,i) => wkCard(p,i)).join('');
      const rest = WK_PROJECTS.slice(4).map((p,i) => wkCard(p,i+4)).join('');
      const now = ['shrmtaxadvisors.com','agentbest.ai','stattyai.com','labzila.com','eye4tech.com'];
      return `
        <div class="wk-list">${first}</div>
        <div class="wk-more" id="wkMoreP"><div><div class="wk-list" style="padding-top:1.5rem">${rest}</div></div></div>
        <div class="text-center mt-8"><button type="button" class="wk-btn" id="wkBtnP" aria-expanded="false" aria-controls="wkMoreP" onclick="wkToggle('P',${WK_PROJECTS.length})">View all ${WK_PROJECTS.length} projects</button></div>
        <div class="mt-12 text-center"><h3 class="font-display font-bold text-xl text-navy dark:text-white">Currently working on</h3><div class="flex flex-wrap justify-center gap-2 mt-4">${now.map(n => `<span class="wk-chip">${n}</span>`).join('')}</div></div>`;
    }
    function wkDesign() {
      const first = WK_DESIGNS.slice(0,8).map((d,i) => wkTile(d,i,i)).join('');
      const rest = WK_DESIGNS.slice(8).map((d,i) => wkTile(d,i,i+8)).join('');
      return `
        <div class="wk-grid">${first}</div>
        <div class="wk-more" id="wkMoreD"><div><div class="wk-grid" style="padding-top:1rem">${rest}</div></div></div>
        <div class="text-center mt-8 flex flex-wrap justify-center gap-3"><button type="button" class="wk-btn" id="wkBtnD" aria-expanded="false" aria-controls="wkMoreD" onclick="wkToggle('D',${WK_DESIGNS.length})">View all ${WK_DESIGNS.length} designs</button><a class="wk-btn" href="https://suleman-ghazi-portfolio-lf4j.vercel.app/" target="_blank" rel="noopener noreferrer">Browse the full archive of 61 designs</a></div>`;
    }
    function wkMountHtml() { return WK_TAB === 'perf' ? wkPerf() : wkDesign(); }
    window.wkSetTab = function(t) {
      WK_TAB = t; WK_G.designs = [];
      document.querySelectorAll('.wk-tab').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === t)));
      const m = document.getElementById('wkMount'); m.innerHTML = wkMountHtml(); m.classList.remove('wk-fade'); void m.offsetWidth; m.classList.add('wk-fade');
      const intro = document.getElementById('wkIntro');
      if (intro) intro.textContent = t === 'perf' ? 'Search, paid media, email and lead-generation results, each backed by a screenshot from the live account.' : 'Brand, social media, event and print design. Click any piece to enlarge it.';
    };
    window.wkToggle = function(k, n) {
      const box = document.getElementById('wkMore' + k), btn = document.getElementById('wkBtn' + k);
      const open = box.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'Show less' : `View all ${n} ${k === 'P' ? 'projects' : 'designs'}`;
      if (!open) btn.scrollIntoView({behavior:'smooth', block:'center'});
    };
    window.wkSwap = function(id, k) {
      WK_IDX[id] = k; const s = WK_G[id][k];
      const img = document.getElementById('wkimg-' + id); img.src = s.src; img.alt = s.alt;
      document.getElementById('wkcap-' + id).textContent = s.cap.split(': ').slice(1).join(': ');
      img.closest('article').querySelectorAll('.wk-thumb').forEach((b, j) => b.setAttribute('aria-current', String(j === k)));
    };
    function wkLbEl() {
      let el = document.getElementById('wkLb');
      if (!el) {
        el = document.createElement('div'); el.id = 'wkLb'; el.className = 'wk-lb'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
        el.innerHTML = '<button type="button" class="wk-x" aria-label="Close" onclick="wkClose()">&times;</button><button type="button" class="wk-prev" aria-label="Previous" onclick="wkStep(-1)">&#8249;</button><button type="button" class="wk-next" aria-label="Next" onclick="wkStep(1)">&#8250;</button><img alt=""><p></p>';
        el.addEventListener('click', e => { if (e.target === el) wkClose(); });
        document.body.appendChild(el);
        document.addEventListener('keydown', e => {
          if (!el.classList.contains('show')) return;
          if (e.key === 'Escape') wkClose(); if (e.key === 'ArrowLeft') wkStep(-1); if (e.key === 'ArrowRight') wkStep(1);
        });
      }
      return el;
    }
    function wkShow() {
      const el = wkLbEl(), s = WK_G[wkLbState.g][wkLbState.i], multi = WK_G[wkLbState.g].length > 1;
      el.querySelector('img').src = s.src; el.querySelector('img').alt = s.alt; el.querySelector('p').textContent = s.cap;
      el.querySelector('.wk-prev').style.display = el.querySelector('.wk-next').style.display = multi ? '' : 'none';
    }
    window.wkOpen = function(g, i) {
      wkLbState = {g, i: i === undefined ? (WK_IDX[g] || 0) : i}; wkShow();
      wkLbEl().classList.add('show'); document.body.style.overflow = 'hidden';
    };
    window.wkStep = function(d) { const n = WK_G[wkLbState.g].length; wkLbState.i = (wkLbState.i + d + n) % n; wkShow(); };
    window.wkClose = function() { wkLbEl().classList.remove('show'); document.body.style.overflow = ''; };
    function renderWorkPage() {
      WK_TAB = 'perf'; WK_G.designs = [];
      const kpi = [[11,'client projects'],[17,'proof screenshots'],[61,'designs delivered']];
      return `
      <div class="page-transition">
        <section class="bg-hero-grid pt-16 pb-10"><div class="max-w-7xl mx-auto px-4 sm:px-6">
          <div class="max-w-3xl">
            <h1 class="font-display font-extrabold text-navy dark:text-white text-4xl sm:text-5xl">Our work: growth you can verify</h1>
            <p class="mt-4 text-slate-600 dark:text-slate-300 text-lg">Every result below comes from a live account. Search growth and paid media led by Ebad Ur Rehman, brand and graphic design led by Suleman Ghazi.</p>
          </div>
          <div class="grid grid-cols-3 gap-3 sm:gap-4 mt-8 max-w-2xl">${kpi.map(k => `<div class="rounded-2xl p-4 bg-white dark:bg-cardDark border border-slate-200 dark:border-slate-800"><p class="font-display font-extrabold text-2xl sm:text-3xl text-electric"><span class="counter" data-target="${k[0]}">0</span></p><p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">${k[1]}</p></div>`).join('')}</div>
        </div></section>
        <section class="pb-16"><div class="max-w-7xl mx-auto px-4 sm:px-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div class="wk-tabs" role="tablist" aria-label="Work categories">
              <button type="button" role="tab" class="wk-tab" data-tab="perf" aria-selected="true" onclick="wkSetTab('perf')">Performance marketing</button>
              <button type="button" role="tab" class="wk-tab" data-tab="design" aria-selected="false" onclick="wkSetTab('design')">Design</button>
            </div>
            <p id="wkIntro" class="text-sm text-slate-600 dark:text-slate-300 sm:max-w-md sm:text-right">Search, paid media, email and lead-generation results, each backed by a screenshot from the live account.</p>
          </div>
          <div id="wkMount">${wkPerf()}</div>
          <p class="mt-10 text-sm text-slate-500 dark:text-slate-400">Full portfolios: <a class="text-electric font-semibold hover:underline" href="https://ebad-ur-rehman-digital-marketing-ex.vercel.app/" target="_blank" rel="noopener noreferrer">Ebad Ur Rehman</a> and <a class="text-electric font-semibold hover:underline" href="https://suleman-ghazi-portfolio-lf4j.vercel.app/" target="_blank" rel="noopener noreferrer">Suleman Ghazi</a>.</p>
        </div></section>
        ${secBars()}${secAudit()}${renderIntentBlock()}
        <section class="py-16"><div class="max-w-4xl mx-auto px-4 text-center">
          <h2 class="font-display font-extrabold text-3xl text-navy dark:text-white">Want results like these?</h2>
          <button type="button" onclick="openConsultModal('Free Growth Audit')" class="mt-6 px-8 py-4 rounded-2xl bg-electric text-white font-bold shadow-electric-glow">Get a free growth audit</button>
        </div></section>
      </div>`;
    }
    const NX_LOGO = 'assets/img/logo.png';
    function nxIll(label) {
      const t = (label || '').toLowerCase();
      const k = /seo|search|rank|aeo|geo|keyword/.test(t) ? 's' : /ads|ppc|paid|campaign|google|meta|lead/.test(t) ? 'a' : /web|shop|wordpress|develop|site|code|engineer|crm|automation/.test(t) ? 'w' : /brand|design|graphic|logo|creative|identity/.test(t) ? 'b' : /video|reel|motion|edit/.test(t) ? 'v' : 'g';
      const W = 'fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"';
      const bg = '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#061844"/><stop offset="1" stop-color="#0052FF"/></linearGradient></defs><rect width="1200" height="750" fill="url(#g)"/><circle cx="1020" cy="140" r="260" fill="#06B6D4" opacity=".16"/><circle cx="140" cy="680" r="220" fill="#fff" opacity=".07"/>';
      const s = {
        g: `<path d="M240 520 L430 360 L560 450 L840 220" ${W}/><path d="M740 220 H840 V320" ${W}/><rect x="240" y="545" width="720" height="14" rx="7" fill="#fff" opacity=".35"/>`,
        s: `<circle cx="520" cy="340" r="130" ${W}/><path d="M615 435 L760 580" ${W}/><path d="M450 350 L500 300 L550 360 L600 290" ${W}/>`,
        a: `<circle cx="600" cy="375" r="190" ${W}/><circle cx="600" cy="375" r="110" ${W}/><circle cx="600" cy="375" r="30" fill="#fff"/><path d="M600 375 L860 160" ${W}/>`,
        w: `<rect x="260" y="200" width="680" height="400" rx="28" ${W}/><path d="M260 280 H940" ${W}/><path d="M420 400 L360 450 L420 500 M780 400 L840 450 L780 500 M590 520 L640 380" ${W}/>`,
        b: `<circle cx="500" cy="360" r="150" ${W}/><circle cx="700" cy="360" r="150" ${W}/><circle cx="600" cy="375" r="26" fill="#fff"/>`,
        v: `<rect x="260" y="210" width="680" height="380" rx="36" ${W}/><path d="M545 300 L685 400 L545 500 Z" fill="#fff"/>`
      }[k];
      return 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750">${bg}${s}</svg>`);
    }
    function nxHead(kicker, title, sub, center) {
      return `<div class="${center ? 'text-center mx-auto ' : ''}max-w-2xl mb-10"><span class="text-xs font-bold uppercase tracking-widest text-electric dark:text-cyanAccent">${kicker}</span><h2 class="font-display font-extrabold text-3xl sm:text-4xl text-navy dark:text-white tracking-tight mt-2">${title}</h2>${sub ? `<p class="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-3">${sub}</p>` : ''}</div>`;
    }
    const NX_WRAP = 'py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal';
    function secStats() {
      const S = [['113', 'K+', '', 'Search clicks for one SEO client', 'weartofit.com'], ['10', '.2M', '', 'Search impressions earned', 'blackcareverywhere.com'], ['506', '', '', 'Tracked conversions in one account', 'asraderm.pk'], ['6', '.27', '$', 'Cost per Google Ads conversion', 'blackcareverywhere.com']];
      return `<section class="${NX_WRAP}">${nxHead('Proven Results', 'SEO and Google Ads results you can verify', 'Numbers pulled from live Search Console, Analytics and Google Ads accounts.', true)}
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">${S.map((s, i) => `<div><div class="nx-bar h-1 rounded-full bg-gradient-to-r from-electric to-cyanAccent" style="transition-delay:${i * 150}ms"></div><p class="font-display font-extrabold text-4xl sm:text-5xl text-navy dark:text-white mt-4">${s[2]}<span class="counter" data-target="${s[0]}">${s[0]}</span>${s[1]}</p><p class="text-sm text-slate-600 dark:text-slate-400 mt-2">${s[3]}</p><p class="text-xs font-semibold text-electric mt-1">${s[4]}</p></div>`).join('')}</div>
        <div class="text-center mt-10"><a href="#work" onclick="navigateTo('work'); return false;" class="inline-flex items-center gap-2 font-bold text-electric hover:underline">See the screenshots and case studies<i data-lucide="arrow-right" class="w-4 h-4"></i></a></div></section>`;
    }
    function secDashboard() {
      const bars = [38, 52, 44, 63, 58, 72, 66, 81, 77, 90, 84, 96];
      return `<section class="${NX_WRAP}">${nxHead('Live Reporting', 'One dashboard for SEO, ads and leads', 'Every client gets clear reporting on traffic, leads and cost per result. Sample view with illustrative data.', true)}
        <div class="rounded-3xl bg-obsidian text-white p-4 sm:p-6 border border-white/10 shadow-electric-glow">
          <div class="flex items-center gap-2 mb-5"><span class="w-3 h-3 rounded-full bg-red-400"></span><span class="w-3 h-3 rounded-full bg-amber-400"></span><span class="w-3 h-3 rounded-full bg-emerald-400"></span><span class="ml-3 text-xs text-slate-400">Sample growth dashboard</span></div>
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">${[['Organic clicks', '+38%'], ['Qualified leads', '+62%'], ['Return on ad spend', '4.6x'], ['Cost per lead', '-29%']].map(k => `<div class="rounded-2xl bg-white/5 border border-white/10 p-4"><p class="text-xs text-slate-400">${k[0]}</p><p class="font-display font-extrabold text-2xl text-cyanAccent mt-1">${k[1]}</p></div>`).join('')}</div>
          <div class="grid lg:grid-cols-2 gap-3 mt-3">
            <div class="rounded-2xl bg-white/5 border border-white/10 p-4"><p class="text-xs text-slate-400 mb-3">Monthly leads</p><div class="flex items-end gap-1.5 h-40">${bars.map((v, i) => `<div class="nx-b flex-1 rounded-t-md bg-gradient-to-t from-electric to-cyanAccent" style="height:${v}%;--i:${i}"></div>`).join('')}</div></div>
            <div class="rounded-2xl bg-white/5 border border-white/10 p-4"><p class="text-xs text-slate-400 mb-3">Organic traffic trend</p><svg viewBox="0 0 400 160" class="w-full h-40" preserveAspectRatio="none"><path class="nx-line" pathLength="1" d="M0 140 C40 130 60 110 100 112 S160 80 200 78 S270 50 310 40 S370 20 400 12" fill="none" stroke="#06B6D4" stroke-width="4" stroke-linecap="round"/><path d="M0 150 H400" stroke="rgba(255,255,255,.15)"/></svg></div>
          </div></div></section>`;
    }
    function secOrbit() {
      const inner = ['Search Console', 'GA4', 'Semrush', 'Ahrefs', 'Looker Studio'], outer = ['Google Ads', 'Meta Ads', 'Shopify', 'WordPress', 'Mailchimp', 'Brevo', 'Figma', 'Canva'];
      const ring = (arr, r, t, cls) => `<div class="nx-spin ${cls}" style="--t:${t}s">${arr.map((n, i) => `<div class="nx-slot" style="--a:${Math.round(360 / arr.length * i)}deg;--r:calc(var(--s)*${r})"><div class="nx-pill" style="--t:${t}s">${n}</div></div>`).join('')}</div>`;
      return `<section class="${NX_WRAP}"><div class="grid lg:grid-cols-2 gap-12 items-center"><div>${nxHead('Our Tech Stack', 'The tools behind your SEO, ads and web growth', 'We work inside the platforms the best digital marketing agencies trust, so your data stays accurate and your accounts stay yours.')}<ul class="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300">${['Technical SEO audits and rank tracking', 'Google Ads and Meta Ads campaign management', 'Shopify and WordPress development', 'Email automation with Mailchimp and Brevo'].map(t => `<li class="flex gap-3"><i data-lucide="check" class="w-5 h-5 text-electric shrink-0 mt-0.5"></i>${t}</li>`).join('')}</ul></div>
        <div class="nx-orbit" role="img" aria-label="Marketing tools used by NexaGen Digital orbiting around the brand logo"><div class="nx-or" style="--i:20%"></div><div class="nx-or" style="--i:3%"></div>${ring(inner, .3, 38, '')}${ring(outer, .47, 60, 'rev')}<div class="nx-core"><img src="${NX_LOGO}" alt="NexaGen Digital logo"></div></div></div></section>`;
    }
    function secCompare() {
      const R = [['Reporting', 'Live dashboards, open any day', 'Monthly PDF reports'], ['Team', 'Specialists who plan and execute', 'Account managers passing tickets'], ['Channels', 'SEO, ads, web and design in one plan', 'Separate vendors with separate goals'], ['Contracts', 'Flexible retainers, no lock-in', 'Long contracts with exit fees'], ['Ownership', 'You own every account and asset', 'Agency owned accounts'], ['Pricing', 'Clear packages with defined scope', 'Vague hourly estimates']];
      return `<section class="${NX_WRAP}">${nxHead('Why Choose Us', 'NexaGen Digital vs a typical digital marketing agency', 'See what changes when SEO, paid media and web development sit under one roof.', true)}
        <div class="overflow-x-auto rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-cardDark"><table class="w-full text-sm min-w-[560px]"><thead><tr class="text-left bg-slate-50 dark:bg-slate-900/60"><th class="p-4 font-semibold text-slate-500">What matters</th><th class="p-4 font-display font-bold text-electric">NexaGen Digital</th><th class="p-4 font-semibold text-slate-500">Typical agency</th></tr></thead><tbody>${R.map((r, i) => `<tr class="border-t border-slate-100 dark:border-slate-800 nx-fade" style="animation-delay:${i * 80}ms"><td class="p-4 font-semibold text-navy dark:text-white">${r[0]}</td><td class="p-4 text-slate-700 dark:text-slate-200"><span class="inline-flex gap-2"><i data-lucide="check" class="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"></i>${r[1]}</span></td><td class="p-4 text-slate-500"><span class="inline-flex gap-2"><i data-lucide="x" class="w-4 h-4 text-red-400 shrink-0 mt-0.5"></i>${r[2]}</span></td></tr>`).join('')}</tbody></table></div></section>`;
    }
    function secMarkets() {
      const M = [['Pakistan', 'SEO, web development and lead generation for local and export brands.', 265, 118], ['Australia', 'Ecommerce growth and local service marketing.', 335, 205], ['United States', 'B2B lead generation and Google Ads management.', 85, 98], ['United Kingdom', 'Travel and retail SEO campaigns.', 188, 68]];
      return `<section class="${NX_WRAP}"><div class="grid lg:grid-cols-2 gap-10 items-center"><div>${nxHead('Markets We Serve', 'Digital marketing for brands in Pakistan, Australia, the US and the UK', 'We run SEO, Google Ads and web projects across four markets, with local keyword research for each one.')}<div class="space-y-4">${M.map(m => `<div class="flex gap-3"><i data-lucide="map-pin" class="w-5 h-5 text-electric shrink-0 mt-1"></i><div><p class="font-display font-bold text-navy dark:text-white">${m[0]}</p><p class="text-sm text-slate-600 dark:text-slate-400">${m[1]}</p></div></div>`).join('')}</div></div>
        <div class="rounded-3xl bg-gradient-to-br from-navy to-navyDeep p-4 border border-white/10"><svg viewBox="0 0 400 260" class="w-full" role="img" aria-label="Network map linking Pakistan with Australia, the United States and the United Kingdom"><defs><pattern id="nxdots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="rgba(255,255,255,.18)"/></pattern></defs><rect width="400" height="260" fill="url(#nxdots)"/>${[2, 1, 3].map(i => `<path class="nx-flow" d="M265 118 Q${(265 + M[i][2]) / 2} ${Math.min(118, M[i][3]) - 45} ${M[i][2]} ${M[i][3]}" fill="none" stroke="#06B6D4" stroke-width="2"/>`).join('')}${M.map((m, i) => `<circle class="nx-pulse" style="--d:${i * .5}s" cx="${m[2]}" cy="${m[3]}" r="8" fill="#06B6D4"/><circle cx="${m[2]}" cy="${m[3]}" r="5" fill="#fff"/><text x="${m[2]}" y="${m[3] + 22}" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">${m[0]}</text>`).join('')}</svg></div></div></section>`;
    }
    function secAudit() {
      return `<section class="${NX_WRAP}"><div class="rounded-[2rem] bg-gradient-to-br from-navy via-navyDeep to-electric p-6 sm:p-12 text-white grid lg:grid-cols-2 gap-10 items-center"><div><span class="text-xs font-bold uppercase tracking-widest text-cyanAccent">Free Website Audit</span><h2 class="font-display font-extrabold text-3xl sm:text-4xl mt-2">Get a free SEO and Google Ads audit</h2><p class="mt-3 text-white/80">Send your website and we will email a clear action plan covering rankings, speed and ad waste.</p><ul class="mt-6 space-y-2 text-sm">${['Technical SEO crawl and Core Web Vitals check', 'Keyword gaps against your top competitors', 'Google Ads and Meta Ads wasted spend review', 'Tracking and conversion setup review'].map(t => `<li class="flex gap-2"><i data-lucide="check" class="w-4 h-4 text-cyanAccent mt-0.5 shrink-0"></i>${t}</li>`).join('')}</ul></div>
        <div><form onsubmit="handleAuditSubmit(event)" class="rounded-3xl bg-white text-navy p-5 sm:p-6 space-y-3"><label class="block text-xs font-semibold">Website address<input name="website" type="text" required placeholder="https://yourwebsite.com" class="mt-1 w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-electric"></label><label class="block text-xs font-semibold">Work email<input name="email" type="email" required placeholder="you@company.com" class="mt-1 w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-electric"></label><label class="block text-xs font-semibold">Your name<input name="name" type="text" placeholder="Alex Morgan" class="mt-1 w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-electric"></label><button type="submit" class="btn-sheen w-full py-3.5 rounded-xl bg-electric text-white font-bold flex items-center justify-center gap-2">Send my free audit request</button><div class="nx-fb hidden"></div></form></div></div></section>`;
    }
    window.handleAuditSubmit = function(e) {
      e.preventDefault(); const f = e.target, v = n => f.querySelector(`[name=${n}]`).value.trim();
      submitToFormSubmit({name: v('name') || 'Not provided', email: v('email'), website: v('website'), service: 'Free SEO and Ads Audit', message: 'Audit request for ' + v('website'), source: 'NexaGen Free Audit Form'}, f.querySelector('button[type=submit]'), f.querySelector('.nx-fb'), f);
    };
    function secIndustries() {
      const I = [['shopping-cart', 'Ecommerce'], ['heart-pulse', 'Healthcare and clinics'], ['factory', 'B2B manufacturing'], ['laptop', 'SaaS and software'], ['house', 'Real estate'], ['plane', 'Travel and tourism'], ['scale', 'Legal and accounting'], ['graduation-cap', 'Education'], ['utensils', 'Restaurants'], ['car', 'Transport and limo'], ['shirt', 'Fashion and apparel'], ['building-2', 'Home and bathroom retail']];
      return `<section class="${NX_WRAP}">${nxHead('Industries', 'SEO and digital marketing for every industry we serve', 'Sector specific keyword research, landing pages and ad creative, built around how your buyers search.', true)}<div class="flex flex-wrap justify-center gap-3">${I.map((x, i) => `<a href="#contact" onclick="navigateTo('contact'); return false;" class="nx-chip nx-fade inline-flex items-center gap-2 px-5 py-3 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-cardDark text-sm font-semibold text-navy dark:text-white" style="animation-delay:${i * 60}ms"><i data-lucide="${x[0]}" class="w-4 h-4"></i>${x[1]}</a>`).join('')}</div></section>`;
    }
    function secTimeline() {
      const T = [['Within 24 hours', 'We reply', 'A strategist reads your goals and sends clarifying questions.'], ['Days 1 to 3', 'Free audit', 'We review your site, search visibility, ads and tracking.'], ['Day 5', 'Strategy call', 'We walk through the findings and a prioritised plan.'], ['Week 2', 'Launch', 'You approve the scope and work starts, with reporting live from day one.']];
      return `<section class="${NX_WRAP}">${nxHead('What Happens Next', 'How your project starts after you contact us', '', false)}<div class="nx-tl space-y-8 max-w-2xl">${T.map(t => `<div class="flex gap-5"><span class="relative z-10 w-9 h-9 shrink-0 rounded-full bg-electric text-white flex items-center justify-center"><i data-lucide="check" class="w-4 h-4"></i></span><div><p class="text-xs font-bold text-electric">${t[0]}</p><h3 class="font-display font-bold text-lg text-navy dark:text-white">${t[1]}</h3><p class="text-sm text-slate-600 dark:text-slate-400">${t[2]}</p></div></div>`).join('')}</div></section>`;
    }
    function secBars() {
      const D = [['Organic Search', 288.51], ['Direct', 104], ['Organic Social', 52], ['Cross-network', 36.49], ['Organic Video', 22], ['Email', 2], ['Referral', 1]], mx = 288.51;
      return `<section class="${NX_WRAP}"><div class="grid lg:grid-cols-5 gap-10 items-center"><div class="lg:col-span-2">${nxHead('Channel Proof', 'Where 506 conversions came from', 'Google Analytics conversions by channel for asraderm.pk. Organic search is the biggest source, which is why we lead with SEO.')}</div><div class="lg:col-span-3 space-y-3">${D.map((d, i) => `<div><div class="flex justify-between text-sm mb-1"><span class="font-semibold text-navy dark:text-white">${d[0]}</span><span class="text-slate-500">${d[1]}</span></div><div class="h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"><div class="nx-bar h-full rounded-full bg-gradient-to-r from-electric to-cyanAccent" style="width:${(d[1] / mx * 100).toFixed(1)}%;transition-delay:${i * 120}ms"></div></div></div>`).join('')}</div></div></section>`;
    }
    let nxSpotI = 0;
    function nxSpotBody(i) { const r = CLIENT_REVIEWS[i]; return `<div class="nx-fade"><p class="font-display font-bold text-2xl sm:text-3xl text-navy dark:text-white leading-snug">&ldquo;${r.quote}&rdquo;</p><p class="mt-6 font-semibold text-navy dark:text-white">${r.name}</p><p class="text-sm text-slate-500">${r.role}</p><p class="mt-3 inline-block px-3 py-1 rounded-full bg-electric/10 text-electric text-xs font-bold">${r.metric}</p></div>`; }
    function secSpotlight() {
      nxSpotI = 0;
      return `<section class="py-16 sm:py-24 bg-slate-50/80 dark:bg-cardDark/25 border-y border-slate-200/70 dark:border-slate-800/70 reveal"><div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">${nxHead('Verified Partner Feedback', 'What Our Clients Say', '')}<div class="grid lg:grid-cols-5 gap-10 items-center"><div class="lg:col-span-3" id="nxSpot" aria-live="polite">${nxSpotBody(0)}</div><div class="lg:col-span-2 space-y-3">${CLIENT_REVIEWS.map((r, i) => `<button type="button" data-i="${i}" onclick="nxSpotSet(${i},true)" class="nx-spotbtn w-full text-left rounded-2xl p-4 border transition-all ${i === 0 ? 'border-electric bg-white dark:bg-cardDark shadow-soft-card' : 'border-slate-200 dark:border-slate-800'}"><p class="font-semibold text-navy dark:text-white text-sm">${r.name}</p><p class="text-xs text-slate-500">${r.role}</p></button>`).join('')}</div></div></div></section>`;
    }
    window.nxSpotSet = function(i, manual) {
      nxSpotI = i; const box = document.getElementById('nxSpot'); if (!box) return;
      box.innerHTML = nxSpotBody(i);
      document.querySelectorAll('.nx-spotbtn').forEach((b, j) => { const on = j === i; b.classList.toggle('border-electric', on); b.classList.toggle('bg-white', on); b.classList.toggle('shadow-soft-card', on); });
      if (manual) clearInterval(window._nxSpot);
    };
    function renderIntentBlock() {
      const L = [['service/seo', 'SEO services and GEO / AEO optimization', 'Rank on Google and get cited by AI answers.'], ['category/growth', 'Google Ads and Meta Ads management', 'Paid media built around cost per lead.'], ['services', 'Web development, CRM automation and design', 'Shopify, WordPress and custom builds.'], ['pricing', 'Digital marketing pricing and packages', 'Clear scope for every stage of growth.'], ['work', 'Case studies and portfolio', 'Screenshots and numbers from live accounts.'], ['contact', 'Book a free growth audit', 'Talk to a strategist this week.']];
      const X = (u, t) => `<a href="${u}" target="_blank" rel="noopener" class="text-electric hover:underline font-semibold">${t}</a>`;
      return `<section class="${NX_WRAP}"><div class="grid lg:grid-cols-3 gap-10"><div>${nxHead('Explore', 'Find the right digital marketing service', 'Jump straight to the service that fits your goal.')}</div><div class="lg:col-span-2"><div class="nx-dir divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">${L.map(l => `<a href="#${l[0]}" onclick="navigateTo('${l[0]}'); return false;" class="flex items-center justify-between gap-4 py-4 px-2"><span><span class="block font-display font-bold text-navy dark:text-white">${l[1]}</span><span class="block text-sm text-slate-600 dark:text-slate-400">${l[2]}</span></span><i data-lucide="arrow-up-right" class="w-5 h-5 text-electric shrink-0"></i></a>`).join('')}</div><p class="mt-5 text-sm text-slate-600 dark:text-slate-300">Learn more from ${X('https://developers.google.com/search/docs/fundamentals/seo-starter-guide', 'Google Search Central')}, ${X('https://support.google.com/google-ads', 'Google Ads Help')} and ${X('https://web.dev/articles/vitals', 'web.dev Core Web Vitals')}.</p></div></div></section>`;
    }
    const ROUTE_META = {
      home:'SEO, PPC, web development and brand design from one growth team. Get a free audit.',
      services:'Explore NexaGen Digital services: SEO, GEO and AEO, PPC, web development, CRM automation, branding and video.',
      pricing:'Clear digital marketing pricing and packages for SEO, ads, web and design.',
      about:'Meet the NexaGen Digital team and board, and how we run growth projects.',
      work:'NexaGen Digital case studies and portfolio: SEO and ads results plus brand, social and print design.',
      contact:'Contact NexaGen Digital for a free growth audit. Your enquiry is emailed straight to our team.'
    };
    const SERVICES_FAQS = [
      {q: 'What does a digital marketing agency like NexaGen Digital do?', a: 'We plan and run SEO, Google Ads, Meta Ads, email marketing, web development and brand design so every channel works toward leads and sales.'},
      {q: 'How long does SEO take to show results?', a: 'Most sites see early ranking and traffic movement in 8 to 12 weeks, with stronger lead growth after 4 to 6 months depending on competition.'},
      {q: 'Do you offer GEO and AEO for AI search?', a: 'Yes. We structure content, schema and entities so your brand can be cited in AI answers as well as ranking in Google.'},
      {q: 'Can you build and market my website together?', a: 'Yes. Shopify, WordPress and custom builds are planned with SEO and tracking from day one, so launch day is not a restart.'},
      {q: 'Do you work with clients outside Pakistan?', a: 'Yes. We run campaigns for brands in Pakistan, Australia, the United States and the United Kingdom.'}
    ];
    const CONTACT_FAQS = [
      {q: 'Is the website audit really free?', a: 'Yes. We review your site, rankings, ads and tracking and send a clear action plan with no obligation.'},
      {q: 'How fast will I hear back?', a: 'A strategist replies within one working day, usually sooner.'},
      {q: 'What do I need to share for a quote?', a: 'Your website address, your main goal and your monthly budget range are enough to start.'},
      {q: 'Will I get regular reports?', a: 'Yes. Every retainer includes a live dashboard and a monthly review call.'}
    ];
    const NX_TITLES = {
      home: 'NexaGen Digital | SEO, PPC, Web Development & Brand Growth Agency',
      services: 'Digital Marketing Services: SEO, PPC, Web Development | NexaGen Digital',
      pricing: 'Digital Marketing Pricing and Packages | NexaGen Digital',
      about: 'About NexaGen Digital | Full-Service Digital Marketing Agency',
      work: 'Case Studies and Portfolio: SEO and Google Ads Results | NexaGen Digital',
      contact: 'Contact NexaGen Digital | Free SEO and Ads Audit'
    };
    function nxLd(route, key) {
      const names = {services: 'Services', pricing: 'Pricing', about: 'About', work: 'Work', contact: 'Contact'};
      const items = [['Home', '#home']];
      if (names[key]) items.push([names[key], '#' + key]); else if (key === 'service' || key === 'category') items.push(['Services', '#services'], [document.title.split(' | ')[0], '#' + route]);
      const g = [{'@type': 'BreadcrumbList', itemListElement: items.map((x, i) => ({'@type': 'ListItem', position: i + 1, name: x[0], item: location.href.split('#')[0] + x[1]}))}];
      let faqs = null;
      if (route === 'home' || route === 'pricing') faqs = HOME_FAQS; else if (route === 'contact') faqs = CONTACT_FAQS; else if (route === 'services') faqs = SERVICES_FAQS; else if (key === 'service') { const sl = route.split('/')[1]; const sv = SERVICES.find(s => s.slug === (SERVICE_SLUG_ALIASES[sl] || sl)); faqs = sv && sv.faqs; }
      if (faqs && faqs.length) g.push({'@type': 'FAQPage', mainEntity: faqs.map(f => ({'@type': 'Question', name: f.q, acceptedAnswer: {'@type': 'Answer', text: f.a}}))});
      let el = document.getElementById('ld-route');
      if (!el) { el = document.createElement('script'); el.type = 'application/ld+json'; el.id = 'ld-route'; document.head.appendChild(el); }
      el.textContent = JSON.stringify({'@context': 'https://schema.org', '@graph': g});
    }
    function enhancePage(route) {
      const root = document.getElementById('appRoot'), key = route.split('/')[0];
      clearInterval(window._nxSpot);
      const meta = document.querySelector('meta[name="description"]');
      if (meta && ROUTE_META[key]) meta.setAttribute('content', ROUTE_META[key]);
      if (NX_TITLES[route]) document.title = NX_TITLES[route];
      const S = () => Array.from(root.querySelectorAll('section'));
      const addEnd = h => { const a = S(), l = a[a.length - 1]; if (l) l.insertAdjacentHTML('beforebegin', h); };
      const addTail = h => { const a = S(), l = a[a.length - 1]; if (l) l.insertAdjacentHTML('afterend', h); };
      const after = (sec, h) => { if (sec) sec.insertAdjacentHTML('afterend', h); else addEnd(h); };
      const byText = t => S().find(s => s.textContent.includes(t));
      const plan = {
        home: () => { const bd = byText('Meet Our Board Members'); after(S()[1], secStats()); after(bd && bd.previousElementSibling, secOrbit()); after(bd, secCompare()); after(byText('What Our Clients Say'), secMarkets()); const f = byText('Frequently Asked Questions'); if (f) f.insertAdjacentHTML('beforebegin', secAudit()); else addEnd(secAudit()); addEnd(renderIntentBlock()); },
        services: () => { addEnd(secIndustries()); addEnd(secStats()); addEnd(renderSplitFaqSection(SERVICES_FAQS, 'Digital Marketing Services FAQs', 'Answers about SEO, PPC, web development and design projects.', 'services')); addEnd(renderIntentBlock()); },
        pricing: () => { addEnd(secCompare()); addEnd(secAudit()); addEnd(renderIntentBlock()); },
        about: () => { addTail(secStats() + secMarkets() + secOrbit() + renderIntentBlock()); },
        contact: () => { addTail(secTimeline() + renderSplitFaqSection(CONTACT_FAQS, 'Before You Contact Us', 'Quick answers on audits, onboarding and reporting.', 'contact') + secMarkets()); },
        category: () => { addEnd(secAudit()); addEnd(renderIntentBlock()); },
        service: () => { addEnd(secAudit()); addEnd(renderIntentBlock()); }
      };
      if (key === 'service') { const sl = route.split('/')[1], sv = SERVICES.find(s => s.slug === (SERVICE_SLUG_ALIASES[sl] || sl)); if (sv) { document.title = sv.title.replace(/\s*\(.*\)\s*$/, '') + ' Services | NexaGen Digital Agency'; if (meta && sv.overview) meta.setAttribute('content', sv.overview.slice(0, 155)); } }
      if (plan[key]) plan[key]();
      root.querySelectorAll('section').forEach((sec, si) => {
        if (si === 0) return;
        Array.from(sec.firstElementChild ? sec.firstElementChild.children : []).forEach((el, i) => {
          if (!el.classList.contains('reveal')) { el.classList.add('reveal', 'reveal-stagger'); el.style.setProperty('--d', Math.min(i, 5) * 90 + 'ms'); }
        });
      });
      root.querySelectorAll('a.bg-electric, button.bg-electric').forEach(b => b.classList.add('btn-sheen'));
      if (route === 'home' && document.getElementById('nxSpot')) window._nxSpot = setInterval(() => nxSpotSet((nxSpotI + 1) % CLIENT_REVIEWS.length), 7000);
      nxLd(route, key);
      if (!document.getElementById('nxProg')) {
        const pb = document.createElement('div'); pb.id = 'nxProg'; document.body.appendChild(pb);
        window.addEventListener('scroll', () => { const d = document.documentElement; pb.style.width = (d.scrollTop / Math.max(1, d.scrollHeight - d.clientHeight) * 100) + '%'; }, {passive: true});
      }
    }
    function addWorkNavLinks() {
      document.querySelectorAll('a[data-nav="pricing"]').forEach(a => {
        const c = a.cloneNode(true);
        c.setAttribute('href', '#work'); c.setAttribute('data-nav', 'work');
        c.setAttribute('onclick', "navigateTo('work'); if (typeof toggleMobileMenu==='function') toggleMobileMenu(false); return false;");
        c.textContent = 'Work';
        a.parentNode.insertBefore(c, a);
      });
    }

    function renderCurrentRoute() {
      const hash = (window.location.hash || '#home').replace(/^#/, '');
      currentRoute = hash || 'home';
      const appRoot = document.getElementById('appRoot');
      let activeNavKey = 'home';
      let pageTitle = 'NexaGen Digital Agency | Digital Marketing & Brand Growth';

      if (currentRoute === 'home') {
        appRoot.innerHTML = renderHomePage();
        activeNavKey = 'home';
      } else if (currentRoute === 'services') {
        appRoot.innerHTML = renderServicesPage('all');
        activeNavKey = 'services';
        pageTitle = 'All Services | NexaGen Digital Agency';
      } else if (currentRoute.startsWith('category/')) {
        const catSlug = currentRoute.split('/')[1] || 'growth';
        const catObj = SERVICE_CATEGORIES.find(c => c.slug === catSlug) || SERVICE_CATEGORIES[0];
        appRoot.innerHTML = renderServiceCategoryPage(catObj.slug);
        activeNavKey = 'services';
        pageTitle = `${catObj.name} | NexaGen Digital Agency`;
      } else if (currentRoute.startsWith('service/')) {
        const rawSlug = currentRoute.split('/')[1] || 'seo';
        const resolvedSlug = SERVICE_SLUG_ALIASES[rawSlug] || rawSlug;
        const svcObj = SERVICES.find(s => s.slug === resolvedSlug) || SERVICES[0];
        activeWorkflowStep = 0;
        appRoot.innerHTML = renderServiceDetailPage(svcObj.slug);
        activeNavKey = 'services';
        pageTitle = `${svcObj.title} | NexaGen Digital Agency`;
      } else if (currentRoute === 'pricing') {
        appRoot.innerHTML = renderPricingPage('all');
        activeNavKey = 'pricing';
        pageTitle = 'Pricing & Packages | NexaGen Digital Agency';
      } else if (currentRoute === 'about') {
        appRoot.innerHTML = renderAboutPage();
        activeNavKey = 'about';
        pageTitle = 'About & Board Leadership | NexaGen Digital Agency';
      } else if (currentRoute === 'work') {
        appRoot.innerHTML = renderWorkPage();
        activeNavKey = 'work';
        pageTitle = 'Our Work & Case Studies | NexaGen Digital';
      } else if (currentRoute === 'contact') {
        appRoot.innerHTML = renderContactPage();
        activeNavKey = 'contact';
        pageTitle = 'Contact Us | NexaGen Digital Agency';
      } else {
        appRoot.innerHTML = renderHomePage();
        activeNavKey = 'home';
      }

      document.title = pageTitle;
      enhancePage(currentRoute);
      updateActiveNavLinks(activeNavKey);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      refreshIcons();
      initScrollReveal();
      initCounters();
    }

    window.navigateTo = function(route) {
      const targetHash = '#' + route.replace(/^#/, '');
      if (window.location.hash === targetHash) {
        renderCurrentRoute();
      } else {
        window.location.hash = targetHash;
      }
    };

    function updateActiveNavLinks(activeKey) {
      document.querySelectorAll('.nav-link').forEach(link => {
        const key = link.getAttribute('data-nav');
        if (key === activeKey) {
          link.classList.add('text-electric', 'dark:text-cyanAccent', 'bg-electric/[0.08]', 'dark:bg-electric/15');
          link.classList.remove('text-slate-600', 'dark:text-slate-300');
        } else {
          link.classList.remove('text-electric', 'dark:text-cyanAccent', 'bg-electric/[0.08]', 'dark:bg-electric/15');
          link.classList.add('text-slate-600', 'dark:text-slate-300');
        }
      });
    }

    function initScrollReveal() {
      const els = document.querySelectorAll('.reveal');
      if (!('IntersectionObserver' in window)) {
        els.forEach(el => el.classList.add('visible'));
        return;
      }
      const obs = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
      els.forEach(el => obs.observe(el));
    }

    function initCounters() {
      const counters = document.querySelectorAll('.counter');
      if (!counters.length) return;
      const runCounter = (el) => {
        if (el.dataset.done === '1') return;
        el.dataset.done = '1';
        const target = parseInt(el.getAttribute('data-target'), 10);
        if (isNaN(target)) return;
        const start = target > 1000 ? target - 20 : 0;
        const duration = 850;
        const t0 = performance.now();
        function step(now) {
          const p = Math.min((now - t0) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = String(Math.round(start + (target - start) * eased));
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      };
      counters.forEach(runCounter);
    }

    /* =========================================================================
       16. NAVIGATION MENUS, MODALS & FORMSUBMIT.CO AJAX SUBMISSION
    ========================================================================= */
    function populateNavMenus() {
      const desktopGrid = document.getElementById('desktopServicesDropdownGrid');
      const mobileList = document.getElementById('mobileServicesList');
      const modalSelect = document.getElementById('modalServiceSelect');

      if (desktopGrid) {
        desktopGrid.innerHTML = SERVICES.map(s => `
          <a href="#service/${s.slug}" onclick="navigateTo('service/${s.slug}'); return false;" class="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors group/item">
            <span class="w-8 h-8 rounded-lg bg-electric/10 dark:bg-electric/20 text-electric dark:text-cyanAccent flex items-center justify-center shrink-0 group-hover/item:bg-electric group-hover/item:text-white transition-colors">
              <i data-lucide="${s.icon}" class="w-4 h-4"></i>
            </span>
            <div class="min-w-0">
              <p class="font-display font-bold text-xs text-navy dark:text-white truncate">${s.shortTitle}</p>
              <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate">${s.categoryLabel}</p>
            </div>
          </a>
        `).join('');
      }

      if (mobileList) {
        mobileList.innerHTML = SERVICES.map(s => `
          <a href="#service/${s.slug}" onclick="navigateTo('service/${s.slug}'); toggleMobileMenu(false); return false;" class="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
            <i data-lucide="${s.icon}" class="w-3.5 h-3.5 text-electric dark:text-cyanAccent shrink-0"></i>
            <span class="truncate">${s.title}</span>
          </a>
        `).join('');
      }

      if (modalSelect) {
        const defaults = ['Full-Stack Digital Growth', 'Growth & Performance Marketing', 'Web Engineering & Automation', 'Brand, Social & Visual Studio'];
        modalSelect.innerHTML = [
          ...defaults.map(d => `<option value="${d}">${d}</option>`),
          ...SERVICES.map(s => `<option value="${s.title}">${s.title}</option>`)
        ].join('');
      }
    }

    window.openConsultModal = function(preselected) {
      const modal = document.getElementById('consultModal');
      const select = document.getElementById('modalServiceSelect');
      const feedback = document.getElementById('modalFeedbackBox');
      if (!modal) return;

      if (feedback) {
        feedback.classList.add('hidden');
        feedback.innerHTML = '';
      }

      if (select && preselected) {
        let found = false;
        for (let i = 0; i < select.options.length; i++) {
          if (select.options[i].value.toLowerCase() === preselected.toLowerCase()) {
            select.selectedIndex = i;
            found = true;
            break;
          }
        }
        if (!found) {
          const opt = document.createElement('option');
          opt.value = preselected;
          opt.textContent = preselected;
          select.insertBefore(opt, select.firstChild);
          select.selectedIndex = 0;
        }
      }

      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.body.style.overflow = 'hidden';
      refreshIcons();
    };

    window.closeConsultModal = function() {
      const modal = document.getElementById('consultModal');
      if (!modal) return;
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      document.body.style.overflow = '';
    };

    window.copyModalBrief = function() {
      const name = (document.getElementById('modalName')?.value || '').trim() || '[Your Name]';
      const email = (document.getElementById('modalEmail')?.value || '').trim() || '[Your Email]';
      const phone = (document.getElementById('modalPhone')?.value || '').trim() || '[Your Phone]';
      const service = document.getElementById('modalServiceSelect')?.value || 'Digital Marketing';
      const msg = (document.getElementById('modalMessage')?.value || '').trim() || 'Interested in discussing scope & proposal.';
      copyText(`Hi NexaGen Digital Agency,\n\nService: ${service}\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nGoals: ${msg}`, 'Inquiry brief copied!');
    };

    async function submitToFormSubmit(payload, btn, feedbackBox, formEl) {
      const origHtml = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = `<span class="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin-fast"></span><span>Sending...</span>`;
      const bodyData = Object.assign({
        _subject: `New NexaGen Inquiry: ${payload.service || 'Digital Growth'}`,
        _template: 'table',
        _captcha: 'false',
        _cc: FORM_CC,
        _replyto: payload.email || '',
        _honey: ''
      }, payload);
      const show = (cls, html) => {
        if (!feedbackBox) return;
        feedbackBox.className = 'nx-fb mt-4 p-4 rounded-2xl border text-xs sm:text-sm ' + cls;
        feedbackBox.innerHTML = html;
        feedbackBox.classList.remove('hidden');
      };
      try {
        const res = await fetch(FORMSUBMIT_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(bodyData)
        });
        let data = {};
        try { data = await res.json(); } catch (e) { /* non JSON reply */ }
        if (!res.ok || String(data.success) === 'false') throw new Error(data.message || ('HTTP ' + res.status));
        if (/activat/i.test(String(data.message || ''))) console.warn('FormSubmit: ' + data.message);
        show('bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300', `<p class="font-display font-bold">Inquiry Sent Successfully!</p><p class="mt-1">Thank you, ${payload.name}! Your request for <strong>${payload.service}</strong> has reached our team. We reply within one working day.</p>`);
        showToast('Proposal request sent!');
        if (formEl) formEl.reset();
      } catch (err) {
        console.warn('FormSubmit delivery issue:', err && err.message);
        window._nxLast = bodyData;
        const why = (location.protocol === 'file:' ? 'This page is opened as a local file, and FormSubmit only works from a live website address (https). ' : '') + String((err && err.message) || 'Unknown error');
        const whySafe = why.replace(/[<>&]/g, c => ({'<':'&lt;','>':'&gt;','&':'&amp;'}[c]));
        const lines = Object.keys(payload).map(k => k + ': ' + payload[k]).join('\n');
        const mail = `mailto:${AGENCY_EMAIL}?subject=${encodeURIComponent('Inquiry: ' + (payload.service || 'Digital Growth'))}&body=${encodeURIComponent(lines)}`;
        show('bg-amber-500/10 border-amber-500/30 text-amber-800 dark:text-amber-300', `<p class="font-display font-bold">One more step to deliver your request</p><p class="mt-1">We could not send this automatically. Use the secure send page below, or <a class="underline font-semibold" href="${mail}">email us directly</a>.</p><button type="button" onclick="nxNativeSend()" class="mt-3 inline-block px-4 py-2 rounded-xl bg-electric text-white font-bold">Send via secure page</button><p style="font-size:11px;opacity:.8;margin-top:.6rem">Reason: ${whySafe}</p>`);
        showToast('Tap "Send via secure page" to finish');
      } finally {
        btn.disabled = false;
        btn.innerHTML = origHtml;
        refreshIcons();
      }
    }
    window.nxNativeSend = function() {
      const d = Object.assign({}, window._nxLast || {});
      delete d._captcha;
      const f = document.createElement('form');
      f.method = 'POST'; f.action = FORMSUBMIT_PAGE; f.target = '_blank'; f.style.display = 'none';
      Object.keys(d).forEach(k => { const i = document.createElement('input'); i.type = 'hidden'; i.name = k; i.value = d[k]; f.appendChild(i); });
      document.body.appendChild(f); f.submit(); f.remove();
    };

    window.handlePageContactSubmit = function(e) {
      e.preventDefault();
      const form = document.getElementById('pageContactForm');
      const btn = document.getElementById('pageContactSubmitBtn');
      const feedback = document.getElementById('pageContactFeedback');
      submitToFormSubmit({
        name: document.getElementById('contactName').value.trim(),
        email: document.getElementById('contactEmail').value.trim(),
        phone: document.getElementById('contactPhone').value.trim() || 'Not provided',
        service: document.getElementById('contactService').value,
        message: document.getElementById('contactDetails').value.trim(),
        source: 'NexaGen Contact Page'
      }, btn, feedback, form);
    };

    window.openCaseStudyModal = function(idx) {
      const cs = CASE_STUDIES[idx] || CASE_STUDIES[0];
      const modal = document.getElementById('caseStudyModal');
      const body = document.getElementById('caseStudyModalBody');
      if (!modal || !body) return;
      const safeTitle = cs.tab.replace(/'/g, "\\'");
      body.innerHTML = `
        <div class="relative h-52 sm:h-60 bg-navy overflow-hidden">
          ${renderSafeImage(cs.image, cs.tab, 'w-full h-full object-cover opacity-75', cs.tab)}
          <div class="absolute inset-0 bg-gradient-to-t from-obsidian via-navy/50 to-transparent"></div>
          <button type="button" onclick="closeCaseStudyModal()" aria-label="Close Case Study" class="absolute top-4 right-4 w-9 h-9 rounded-full bg-obsidian/70 hover:bg-electric text-white flex items-center justify-center cursor-pointer">
            <i data-lucide="x" class="w-4 h-4"></i>
          </button>
          <div class="absolute bottom-5 left-6 right-6 text-white">
            <span class="text-[11px] font-mono font-bold uppercase tracking-widest text-cyanAccent">${cs.category}</span>
            <h3 class="font-display font-extrabold text-2xl sm:text-3xl mt-1">${cs.tab}</h3>
          </div>
        </div>
        <div class="p-6 sm:p-8 space-y-5">
          <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">${cs.summary}</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="p-4 rounded-2xl bg-rose-500/[0.05] border border-rose-500/20">
              <p class="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-1">The Challenge</p>
              <p class="text-xs sm:text-sm text-slate-700 dark:text-slate-300">${cs.challenge}</p>
            </div>
            <div class="p-4 rounded-2xl bg-emerald-500/[0.06] border border-emerald-500/25">
              <p class="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">The NexaGen Outcome</p>
              <p class="text-xs sm:text-sm text-slate-700 dark:text-slate-300">${cs.outcome}</p>
            </div>
          </div>
          <ul class="space-y-2">
            ${cs.bullets.map(b => `
              <li class="flex items-start gap-2.5 text-sm font-semibold text-navy dark:text-slate-200">
                <i data-lucide="check-circle-2" class="w-4 h-4 text-electric dark:text-cyanAccent shrink-0 mt-0.5"></i>
                <span>${b}</span>
              </li>
            `).join('')}
          </ul>
          <div class="pt-2 flex flex-col sm:flex-row gap-3">
            <button type="button" onclick="closeCaseStudyModal(); openConsultModal('${safeTitle} Strategy');" class="flex-1 py-3.5 px-6 rounded-xl bg-electric hover:bg-electricHover text-white font-display font-bold text-sm shadow-electric-glow inline-flex items-center justify-center gap-2 cursor-pointer">
              <span>Talk to Us About Similar Results</span>
              <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
            </button>
            <button type="button" onclick="closeCaseStudyModal()" class="py-3.5 px-5 rounded-xl bg-slate-100 dark:bg-slate-800 text-navy dark:text-white font-display font-bold text-sm cursor-pointer">
              Close
            </button>
          </div>
        </div>
      `;
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.body.style.overflow = 'hidden';
      refreshIcons();
    };

    window.closeCaseStudyModal = function() {
      const modal = document.getElementById('caseStudyModal');
      if (!modal) return;
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      document.body.style.overflow = '';
    };

    /* =========================================================================
       17. INITIALIZATION
    ========================================================================= */
    document.addEventListener('DOMContentLoaded', () => {
      initTheme();
      populateNavMenus();
      addWorkNavLinks();

      const modalForm = document.getElementById('modalConsultForm');
      if (modalForm) {
        modalForm.addEventListener('submit', (e) => {
          e.preventDefault();
          submitToFormSubmit({
            name: document.getElementById('modalName').value.trim(),
            email: document.getElementById('modalEmail').value.trim(),
            phone: document.getElementById('modalPhone').value.trim() || 'Not provided',
            service: document.getElementById('modalServiceSelect').value,
            message: document.getElementById('modalMessage').value.trim(),
            source: 'NexaGen Talk-to-Us Modal'
          }, document.getElementById('modalSubmitBtn'), document.getElementById('modalFeedbackBox'), modalForm);
        });
      }

      document.getElementById('consultModal')?.addEventListener('click', (e) => {
        if (e.target.id === 'consultModal') closeConsultModal();
      });
      document.getElementById('caseStudyModal')?.addEventListener('click', (e) => {
        if (e.target.id === 'caseStudyModal') closeCaseStudyModal();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          closeConsultModal();
          closeCaseStudyModal();
        }
      });

      const fy = document.getElementById('footerYear');
      if (fy) fy.textContent = String(new Date().getFullYear());

      window.addEventListener('hashchange', renderCurrentRoute);
      renderCurrentRoute();
    });
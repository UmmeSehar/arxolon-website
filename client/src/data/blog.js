// Arxolon Technologies — blog articles (SEO content)
export const posts = [
  {
    slug: "website-cost-in-pakistan",
    title: "How Much Does a Website Cost in Pakistan? An Honest Guide for Small Businesses",
    metaTitle: "Website Cost in Pakistan — Honest Price Guide | Arxolon Technologies",
    metaDescription:
      "What does a business website really cost in Pakistan? Arxolon Technologies explains the factors behind website prices, hidden costs to watch for, and how to choose the right package.",
    date: "2026-12-30",
    readTime: "5 min read",
    img: "/web-dev.jpg",
    imgAlt: "Website development cost guide for small businesses in Pakistan",
    excerpt:
      "Website prices in Pakistan vary wildly. Here is what actually decides the cost, what hidden charges to watch for, and how to get a website that earns its money back.",
    sections: [
      {
        h: "Why website prices in Pakistan vary so much",
        p: [
          "Ask five agencies in Lahore for a website quote and you may get five very different numbers. That is not always because someone is cheating — a website is not one fixed product. A five-page company profile, an online store with two hundred products and a custom booking system are three different projects, even though all of them are called 'a website'.",
          "The main factors are the number of pages, whether the design is custom or template-based, features like online payments or booking, how much content writing is included, and whether SEO setup and training are part of the package. When comparing quotes, compare what is included, not just the final number.",
        ],
      },
      {
        h: "The hidden costs nobody mentions",
        p: [
          "A domain name and hosting are yearly costs, and they should be registered in your own name — not the developer's. Ask who owns the domain, what the renewal price is, and whether SSL security is included. Also ask about maintenance: who updates the site when you change a price, add a product or need a new page?",
          "The cheapest quote often becomes expensive later when every small change costs extra, or when you discover the website cannot be found on Google because titles, descriptions and a sitemap were never set up.",
        ],
      },
      {
        h: "What a small business actually needs",
        p: [
          "Most small businesses in Pakistan do not need a complicated website. They need a fast, mobile-friendly site that clearly explains their services, shows real work, displays prices or a way to ask for them, and makes WhatsApp contact one tap away. Add basic on-page SEO so Google can index every page, and you have a website that supports your Instagram and Facebook instead of sitting separate from them.",
          "At Arxolon Technologies we quote after understanding your requirements, explain what is included in simple words, and build in milestones so you see progress. If you are unsure what your business needs, message us on WhatsApp — we will advise honestly, even if the right answer is a smaller website than you expected.",
        ],
      },
    ],
  },
  {
    slug: "social-media-marketing-small-business-pakistan",
    title: "Social Media Marketing for Small Businesses in Pakistan: Where to Start",
    metaTitle: "Social Media Marketing for Small Businesses in Pakistan | Arxolon Technologies",
    metaDescription:
      "A practical starting guide to social media marketing for small businesses in Pakistan — choosing platforms, posting consistently, and running ads that bring WhatsApp enquiries.",
    date: "2026-12-30",
    readTime: "5 min read",
    img: "/social-marketing.jpg",
    imgAlt: "Social media marketing guide for small businesses in Pakistan",
    excerpt:
      "You do not need to be on every platform or post every day. Here is a realistic starting plan for Pakistani small businesses that want enquiries, not just likes.",
    sections: [
      {
        h: "Start where your customers already are",
        p: [
          "For most local businesses in Pakistan, Facebook and Instagram are still where buying decisions happen, with TikTok growing fast for younger audiences. Pick one or two platforms your customers actually use and do them properly, instead of opening accounts everywhere and abandoning them. An active, tidy page builds more trust than five empty ones.",
          "Complete your profile before posting anything: clear logo, a bio that says what you sell and where, WhatsApp button, location and opening hours. Many customers check the page only to confirm you are real and reachable.",
        ],
      },
      {
        h: "Consistency beats daily posting",
        p: [
          "Three good posts a week, every week, will outperform a burst of daily posts followed by silence. Plan a simple monthly calendar around your products, offers and common customer questions. Mix product posts with useful tips and behind-the-scenes content so your page feels like a real business, not a price list.",
          "Short video deserves special attention: a clear 20-second Reel showing your product, shop or process usually reaches more people than a static image, and it can be filmed on a phone with good light.",
        ],
      },
      {
        h: "Ads: small tests, clear goals",
        p: [
          "When you are ready for paid ads, start small with one clear goal — WhatsApp messages are usually the easiest to measure for local businesses. Target your city and the age group that buys from you, run the ad for a week, and look at the cost per enquiry before increasing the budget.",
          "If managing all this alongside your business feels heavy, that is exactly what our social media management and marketing services at Arxolon Technologies are for: planned content, regular posting and ad campaigns with simple weekly reporting, so you always know what your money is doing.",
        ],
      },
    ],
  },
  {
    slug: "why-your-business-needs-a-website",
    title: "Instagram Page vs Website: Why Pakistani Businesses Need Both",
    metaTitle: "Instagram Page vs Website for Businesses in Pakistan | Arxolon Technologies",
    metaDescription:
      "Many Pakistani businesses rely only on Instagram or Facebook. Arxolon Technologies explains why a website still matters for Google search, trust and long-term growth.",
    date: "2026-12-30",
    readTime: "4 min read",
    img: "/web-design.jpg",
    imgAlt: "Why businesses in Pakistan need a website alongside Instagram",
    excerpt:
      "Your Instagram page is rented space. A website is property you own — and it is where Google sends customers who are ready to buy.",
    sections: [
      {
        h: "Social media is rented, your website is owned",
        p: [
          "Your Instagram and Facebook pages exist at the mercy of the platform: reach can drop, accounts can be restricted, and rules change without asking you. Your website and domain belong to you. Nobody can take your address away, and every post, ad and business card can point people to a place you control.",
          "That control also means structure. On a website, services, prices, FAQs and contact options sit in fixed, easy places instead of being buried under months of posts that new visitors will never scroll through.",
        ],
      },
      {
        h: "Google customers are ready to buy",
        p: [
          "People scrolling Instagram are relaxing; people searching Google for 'laptop shop in Kurla' or 'web design agency in Lahore' are looking to buy. Without a website, your business is invisible to that second, more valuable group. A properly built website with service pages and local keywords is how you appear in those searches.",
          "A website also builds trust before the first message. Customers check your site to confirm you are established, see your work and find your number — especially for higher-value services where nobody wants to risk money on an unknown page.",
        ],
      },
      {
        h: "The two work best together",
        p: [
          "This is not website versus Instagram. Social media creates demand and keeps your brand visible; your website captures searches, explains your offer properly and converts visitors into WhatsApp enquiries and orders. Link them both ways and each makes the other stronger.",
          "Arxolon Technologies builds websites and manages social media under one roof in Lahore, so your pages, posts and Google presence all tell the same story. Message us on WhatsApp if you want an honest review of what your business needs first.",
        ],
      },
    ],
  },
];

export const postBySlug = (slug) => posts.find((p) => p.slug === slug);

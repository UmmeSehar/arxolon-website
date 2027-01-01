import React from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { CheckSquare, MessageCircle, ArrowRight } from "lucide-react";
import Seo from "../components/Seo";
import { services, serviceBySlug } from "../data/services";
import { posts } from "../data/blog";

const SITE = "https://www.arxolontechnologies.com";

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = serviceBySlug(slug);
  if (!service) return <Navigate to="/services" replace />;

  const others = services.filter((s) => s.slug !== slug).slice(0, 3);
  // Curated related guides per service so every page shows articles that
  // actually match the service (never a generic fallback like the newest posts).
  const RELATED_GUIDES = {
    "website-development": ["website-cost-in-pakistan", "website-for-jewellery-shop-guide", "website-for-laptop-computer-shop-guide", "google-business-profile-pakistan-guide"],
    "social-media-marketing": ["social-media-marketing-small-business-pakistan", "social-media-marketing-agency-pakistan", "digital-marketing-agency-lahore-how-to-choose"],
    "mobile-app-development": ["mobile-app-development-pakistan-guide", "why-your-business-needs-a-website"],
    "graphic-design": ["graphic-design-services-pakistan-guide", "logo-design-guide-small-business"],
    "web-design": ["website-design-company-lahore-guide", "why-your-business-needs-a-website"],
    "social-media-management": ["social-media-management-pakistan-guide", "social-media-marketing-small-business-pakistan"],
    "video-editing": ["video-editing-for-brands-reels-guide", "social-media-marketing-small-business-pakistan"],
    "ecommerce-fashion-retail": ["start-online-store-pakistan-guide", "ecommerce-fashion-store-pakistan-guide"],
    "logos-brand-identity": ["logo-design-guide-small-business", "graphic-design-services-pakistan-guide"],
    "seo-services": ["local-seo-lahore-small-business-guide", "google-business-profile-pakistan-guide"],
    "ai-video-generation": ["ai-video-generation-business-marketing-guide", "video-editing-for-brands-reels-guide", "social-media-marketing-small-business-pakistan"],
    "ai-chatbot-whatsapp-automation": ["ai-chatbot-whatsapp-automation-business-guide", "whatsapp-business-website-pakistan-guide", "why-your-business-needs-a-website"],
  };
  const curated = (RELATED_GUIDES[slug] || [])
    .map((postSlug) => posts.find((p) => p.slug === postSlug))
    .filter(Boolean);
  const tagged = posts.filter((p) => p.relatedService === slug);
  const relatedArticles = (curated.length > 0 ? curated : tagged).slice(0, 4);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.name,
        description: service.metaDescription,
        provider: {
          "@type": "LocalBusiness",
          name: "Arxolon Technologies",
          url: SITE,
          telephone: "+92-324-1282633",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Lahore",
            addressCountry: "PK",
          },
        },
        areaServed: "Pakistan",
        url: `${SITE}/services/${service.slug}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "Services", item: SITE + "/services" },
          { "@type": "ListItem", position: 3, name: service.name, item: `${SITE}/services/${service.slug}` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [...service.faqs, ...(service.extraFaqs || [])].map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="pt-20 bg-[#F8FAFC] text-[#051836] min-h-screen">
      <Seo
        title={service.metaTitle}
        description={service.metaDescription}
        path={`/services/${service.slug}`}
        image={service.img}
        schema={schema}
      />
      <section className="py-16 bg-gradient-to-r from-[#051836] via-[#082A5E] to-[#0B428A] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sky-300 text-xs sm:text-sm font-extrabold uppercase tracking-widest mb-3">
            Arxolon Technologies · Lahore, Pakistan
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            {service.name} in Lahore, Pakistan
          </h1>
          <p className="mt-4 text-blue-100 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            {service.intro}
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <a
              href={`https://wa.me/923241282633?text=${encodeURIComponent(
                `Hello Arxolon Technologies! I am interested in your ${service.name} service.`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-extrabold text-sm shadow-md transition"
            >
              <MessageCircle className="w-4 h-4" /> Discuss on WhatsApp
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-sky-200/50 text-white hover:bg-white/10 font-bold text-sm transition"
            >
              Get a Quote <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <nav aria-label="Breadcrumb" className="text-xs sm:text-sm font-bold text-slate-500 mb-6">
          <Link to="/" className="text-[#0B5ED7]">Home</Link> {" / "}
          <Link to="/services" className="text-[#0B5ED7]">Services</Link> {" / "}
          <span>{service.name}</span>
        </nav>
        <div className="rounded-3xl overflow-hidden border border-blue-100 shadow-lg mb-10">
          <img src={service.img} alt={service.imgAlt} width="1280" height="853" decoding="async" className="w-full aspect-[3/2] object-cover" loading="lazy" />
        </div>

        {service.body.map((para, i) => (
          <p key={i} className="text-sm sm:text-base text-slate-700 leading-relaxed mb-5">
            {para}
          </p>
        ))}

        {(service.sections || []).map((sec) => (
          <section key={sec.h} className="mt-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">{sec.h}</h2>
            {sec.p.map((para, i) => (
              <p key={i} className="text-sm sm:text-base text-slate-700 leading-relaxed mb-5">{para}</p>
            ))}
          </section>
        ))}

        <h2 className="text-2xl sm:text-3xl font-extrabold mt-10 mb-5">
          What is included in our {service.name} service
        </h2>
        <div className="grid sm:grid-cols-2 gap-3.5 mb-12">
          {service.deliverables.map((pt) => (
            <div
              key={pt}
              className="flex items-center gap-2.5 text-xs sm:text-sm font-bold bg-white px-4 py-3 rounded-xl border border-blue-100"
            >
              <CheckSquare className="w-4 h-4 text-[#0B5ED7] shrink-0" />
              <span>{pt}</span>
            </div>
          ))}
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold mt-10 mb-5">
          How we work
        </h2>
        <ol className="space-y-3 mb-12 text-sm sm:text-base text-slate-700 leading-relaxed list-none">
          <li><strong>1. Free consultation:</strong> Message us on WhatsApp and tell us about your business and goals.</li>
          <li><strong>2. Clear quote:</strong> We explain exactly what is included, the timeline and the price — before any work starts.</li>
          <li><strong>3. Work in milestones:</strong> You see progress at every step and give feedback along the way.</li>
          <li><strong>4. Delivery & support:</strong> Final delivery with guidance, plus ongoing support after launch.</li>
        </ol>

        <h2 className="text-2xl sm:text-3xl font-extrabold mt-10 mb-5">
          {service.name} — common questions
        </h2>
        <div className="space-y-4 mb-14">
          {[...service.faqs, ...(service.extraFaqs || [])].map((f) => (
            <div key={f.q} className="bg-white rounded-2xl border border-blue-100 p-5 sm:p-6">
              <h3 className="font-extrabold text-base sm:text-lg mb-2">{f.q}</h3>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>

        <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-12">
          Planning your next step? Read practical guides on our{" "}
          <Link to="/blog" className="text-[#0B5ED7] font-extrabold">digital marketing blog</Link>, learn more{" "}
          <Link to="/about" className="text-[#0B5ED7] font-extrabold">about Arxolon Technologies</Link>, or{" "}
          <Link to="/contact" className="text-[#0B5ED7] font-extrabold">contact our Lahore team</Link>{" "}
          for a clear quote on {service.name} for your business in Pakistan or anywhere in the world.
        </p>

        <h2 className="text-2xl sm:text-3xl font-extrabold mb-5">
          Related articles on {service.name} in Pakistan
        </h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-14">
          {relatedArticles.map((post) => (
            <article
              key={post.slug}
              className="bg-white rounded-2xl border border-blue-100 overflow-hidden hover:border-[#0B5ED7] transition"
            >
              <Link to={`/blog/${post.slug}`} className="block">
                <img src={post.img} alt={post.imgAlt} width="640" height="352" decoding="async" className="w-full h-44 object-cover" loading="lazy" />
              </Link>
              <div className="p-5">
                <p className="text-xs font-bold text-slate-500 mb-2">
                  {post.date} · {post.readTime}
                </p>
                <h3 className="font-extrabold text-base sm:text-lg leading-snug mb-2">
                  <Link to={`/blog/${post.slug}`} className="hover:text-[#0B5ED7] transition">
                    {post.title}
                  </Link>
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed mb-3">{post.excerpt}</p>
                <Link
                  to={`/blog/${post.slug}`}
                  className="text-sm font-extrabold text-[#0B5ED7] hover:underline"
                >
                  Read this guide for businesses in Pakistan →
                </Link>
              </div>
            </article>
          ))}
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold mb-5">Explore more services</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {others.map((s) => (
            <Link
              key={s.slug}
              to={`/services/${s.slug}`}
              className="bg-white rounded-2xl border border-blue-100 p-5 font-extrabold text-sm hover:border-[#0B5ED7] hover:text-[#0B5ED7] transition"
            >
              {s.name} in Lahore
              <span className="block mt-2 text-xs font-bold text-slate-500">View service →</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

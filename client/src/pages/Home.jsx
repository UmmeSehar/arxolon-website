import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Plus, Minus, Sparkles, CheckCircle2, Star } from "lucide-react";
import Seo from "../components/Seo";
import { posts } from "../data/blog";

const FALLBACK_MEDIA =
  "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=80";

function RevealBox({ children, direction = "up", delay = 0, className = "" }) {
  const [visible, setVisible] = useState(false);
  const boxRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    if (boxRef.current) {
      observer.observe(boxRef.current);
    }
    return () => observer.disconnect();
  }, []);

  let hiddenTransform = "translate-y-12";
  if (direction === "left") hiddenTransform = "-translate-x-14";
  if (direction === "right") hiddenTransform = "translate-x-14";
  if (direction === "scale") hiddenTransform = "scale-95";

  return (
    <div
      ref={boxRef}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible
          ? "opacity-100 translate-x-0 translate-y-0 scale-100"
          : `opacity-0 ${hiddenTransform}`
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function Home() {
  const [heroZoomed, setHeroZoomed] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [currentWork, setCurrentWork] = useState(0);
  const [heroReady, setHeroReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHeroReady(true);
    }, 150);
    return () => clearTimeout(timer);
  }, []);

  const featuredWorks = [
    { title: "Website Development", slug: "website-development", img: "/separate_image_1.svg" },
    { title: "Social Media Marketing", slug: "social-media-marketing", img: "/separate_image_2.svg" },
    { title: "Mobile App Development", slug: "mobile-app-development", img: "/separate_image_3.svg" },
    { title: "Graphic Design", slug: "graphic-design", img: "/separate_image_4.svg" },
    { title: "Web Design", slug: "web-design", img: "/separate_image_5.svg" },
    { title: "Social Media Management", slug: "social-media-management", img: "/separate_image_6.svg" },
    { title: "Video Editing", slug: "video-editing", img: "/separate_image_7.svg" },
    { title: "E-Commerce Fashion & Retail Store", slug: "ecommerce-fashion-retail", img: "/separate_image_8.svg" },
    { title: "Logos & Brand Identity", slug: "logos-brand-identity", img: "/separate_image_9.svg" },
    { title: "SEO Services", slug: "seo-services", img: "/seo-services.svg" },
    { title: "AI Video Generation", slug: "ai-video-generation", img: "/ai-video-generation.svg" },
    { title: "AI Chatbot & WhatsApp Automation", slug: "ai-chatbot-whatsapp-automation", img: "/ai-chatbot-whatsapp-automation.svg" },
  ];

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentWork((prev) => (prev + 1) % featuredWorks.length);
    }, 2700);
    return () => clearInterval(slideInterval);
  }, [featuredWorks.length]);

  const handleImgError = (e) => {
    if (e.currentTarget.src !== FALLBACK_MEDIA) {
      e.currentTarget.src = FALLBACK_MEDIA;
    }
  };

  const services = [
    {
      title: "Website Development",
      slug: "website-development",
      desc: "Fast, reliable business websites and web applications built for smooth performance across devices.",
      img: "/web-dev.jpg",
    },
    {
      title: "Social Media Marketing",
      slug: "social-media-marketing",
      desc: "Targeted campaigns on social platforms to reach real audiences, inquiries, and brand growth.",
      img: "/social-marketing.svg",
    },
    {
      title: "Mobile App Development",
      slug: "mobile-app-development",
      desc: "Clean, user-friendly mobile applications crafted for everyday customer convenience.",
      img: "/mobile-app.svg",
    },
    {
      title: "Graphic Design",
      slug: "graphic-design",
      desc: "Clear, modern social posts, banners, flyers, and visual creatives tailored to your brand.",
      img: "/graphic-design.jpg",
    },
    {
      title: "Web Design",
      slug: "web-design",
      desc: "Structured, attractive page layouts and clear visual hierarchy that visitors easily understand.",
      img: "/web-design.jpg",
    },
    {
      title: "Social Media Account Management",
      slug: "social-media-management",
      desc: "Consistent posting, profile care, and multi-account handling across Instagram, Facebook, and TikTok.",
      img: "/social-management.svg",
    },
    {
      title: "Video Editing",
      slug: "video-editing",
      desc: "Engaging short-form reels, promos, and clean video edits with smooth pacing and sound.",
      img: "/video-editing.jpg",
    },
    {
      title: "E-Commerce Fashion & Retail Store",
      slug: "ecommerce-fashion-retail",
      desc: "Online storefronts for fashion and retail brands with clean product displays and easy shopping flow.",
      img: "/ecommerce-store.svg",
    },
    {
      title: "Logos & Brand Identity",
      slug: "logos-brand-identity",
      desc: "Distinctive logos, color palettes, and cohesive visual identity elements for lasting recognition.",
      img: "/brand-logo.svg",
    },
    {
      title: "SEO Services",
      slug: "seo-services",
      desc: "On-page, technical and local SEO that helps customers find your business on Google.",
      img: "/seo-services.svg",
    },
    {
      title: "AI Video Generation",
      slug: "ai-video-generation",
      desc: "Attractive AI product videos, Reels and story-style videos with voiceover and captions.",
      img: "/ai-video-generation.svg",
    },
    {
      title: "AI Chatbot & WhatsApp Automation",
      slug: "ai-chatbot-whatsapp-automation",
      desc: "24/7 website chatbot and WhatsApp auto replies in English, Urdu and Arabic that capture leads while you sleep.",
      img: "/ai-chatbot-whatsapp-automation.svg",
    },
  ];

  const highlights = [
    {
      title: "Easy for Everyone",
      desc: "Clear communication without confusing technical terms so any business owner can follow along easily.",
    },
    {
      title: "All-in-One Creative & Tech",
      desc: "From websites and mobile apps to graphics, video edits, stores, and social management in one place.",
    },
    {
      title: "Direct Team Discussion",
      desc: "Connect with our team to share your exact goals and discuss additional advantages for your project.",
    },
    {
      title: "On-Time Delivery",
      desc: "We keep a steady plan and clear milestones so your work moves forward smoothly without delays.",
    },
    {
      title: "Flexible Support & Updates",
      desc: "Whether starting fresh or improving an existing setup, our team stays available to guide you.",
    },
  ];

  const steps = [
    { num: "01", title: "Share Requirements", desc: "Tell us what you need in simple words." },
    { num: "02", title: "Plan & Structure", desc: "We map out the right layout and workflow." },
    { num: "03", title: "Design & Build", desc: "Our team creates your visuals, pages, and assets." },
    { num: "04", title: "Review & Refine", desc: "We polish details based on your feedback." },
    { num: "05", title: "Launch & Support", desc: "Go live smoothly with ongoing assistance." },
  ];

  const clientReviews = [
    {
      name: "Tariq Mahmood",
      role: "Business Owner",
      quote: "Simple process, clear updates, and a website that looks clean on both desktop and mobile.",
    },
    {
      name: "Sana Tariq",
      role: "Retail Store Founder",
      quote: "Great help with product visuals, social media handling, and timely delivery.",
    },
    {
      name: "Usman Khalid",
      role: "Service Provider",
      quote: "Easy to talk to the team and discuss project needs without complicated jargon.",
    },
    {
      name: "Ayesha Siddiqui",
      role: "Fashion Boutique Owner",
      quote: "Our online retail store and brand logo turned out modern, clean, and very easy for customers to browse.",
    },
    {
      name: "Bilal Ahmed",
      role: "Real Estate Consultant",
      quote: "Their social media campaigns and short video reels brought steady inquiries right from the first month.",
    },
    {
      name: "Hina Kamran",
      role: "Clinic & Wellness Director",
      quote: "Reliable team that listens carefully, explains every step clearly, and delivers right on schedule.",
    },
  ];

  const faqs = [
    {
      q: "How do we get started with a project?",
      a: "Visit the Contact page, select your service, and share your details so our team can respond.",
    },
    {
      q: "Do I need technical knowledge to work with your team?",
      a: "No technical knowledge is needed. We explain steps in simple, clear words and handle the work for you.",
    },
    {
      q: "Are all pages mobile-friendly?",
      a: "Yes, the layout adapts to mobile screens, tablets, and desktops.",
    },
    {
      q: "Can you manage multiple social media accounts together?",
      a: "Yes, our Social Media Account Management service handles regular posting and account upkeep across platforms.",
    },
    {
      q: "Do you edit short videos, reels, and promotional clips?",
      a: "Yes, our Video Editing service covers clean cuts, sound balance, captions, and social-ready formats.",
    },
    {
      q: "Can you build online stores for fashion and retail brands?",
      a: "Yes, we build E-Commerce Fashion & Retail Store layouts designed for product displays and smooth browsing.",
    },
    {
      q: "Can we request changes before final delivery?",
      a: "Yes, we review and refine details so the final result matches your expectations.",
    },
    {
      q: "Can we discuss additional project details directly with the team?",
      a: "Yes, once you connect with our team, you can discuss your specific goals and additional project details directly.",
    },
    {
      q: "How do we contact you directly for quick questions?",
      a: "You can use the Contact page form, email info.arxolontech@gmail.com, or chat on WhatsApp.",
    },
  ];

  return (
    <div className="overflow-x-hidden">
      <Seo
        title="Arxolon Technologies | Web Design & Digital Marketing Agency in Lahore, Pakistan"
        description="Arxolon Technologies is a digital agency in Lahore, Pakistan offering website development, web design, social media marketing, mobile apps, graphic design, video editing and e-commerce stores."
        path="/"
        schema={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              name: "Arxolon Technologies",
              url: "https://www.arxolontechnologies.com/",
              publisher: { "@type": "Organization", name: "Arxolon Technologies" },
              inLanguage: "en-PK",
            },
            {
              "@type": "FAQPage",
              mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }}
      />
      {/* 1. HERO SECTION (Centered Main Heading & Content) */}
      <section className="bg-gradient-to-br from-[#051836] via-[#09295B] to-[#0E3A7A] text-white pt-28 pb-24 lg:pt-36 lg:pb-28">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-10 text-center flex flex-col items-center">
          <div
            className={`transition-all duration-700 ease-out delay-200 flex flex-col items-center ${
              heroReady
                ? "opacity-100 translate-y-0"
                : "opacity-0 -translate-y-10"
            }`}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-400/15 border border-sky-300/30 text-sky-200 text-xs sm:text-sm font-bold mb-5">
              <Sparkles className="w-4 h-4 text-sky-300" /> Arxolon Technologies
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-extrabold leading-tight max-w-4xl mx-auto">
              Websites, SEO & AI Videos That{" "}
              <span className="text-sky-300">Bring You Customers.</span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-blue-100 leading-relaxed max-w-2xl mx-auto">
              Arxolon Technologies is a digital agency in Lahore, Pakistan working with businesses locally and abroad. We build fast websites, do SEO so Google finds you, generate AI videos and Reels, and manage social media — clear communication, simple steps, and direct WhatsApp contact with our team.
            </p>
            <div
              className={`mt-8 flex flex-wrap justify-center gap-4 transition-all duration-700 ease-out delay-500 ${
                heroReady
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <a
                href="https://wa.me/923241282633?text=Assalam%20o%20Alaikum%2C%20I%20want%20to%20discuss%20my%20project"
                target="_blank"
                rel="noreferrer"
                className="px-7 py-3.5 rounded-full bg-green-500 hover:bg-green-400 text-white font-extrabold text-sm sm:text-base transition"
              >
                Chat on WhatsApp — Free Advice
              </a>
              <Link
                to="/services"
                className="px-7 py-3.5 rounded-full bg-sky-400 hover:bg-sky-300 text-[#051836] font-extrabold text-sm sm:text-base transition"
              >
                Explore 12 Services
              </Link>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-2.5 text-xs sm:text-sm font-bold text-sky-100">
            {["Based in Lahore, working worldwide","English & Urdu communication","Websites · SEO · AI Video · AI Chatbot · Social Media","Reply on WhatsApp, no obligation"].map((t) => (
              <span key={t} className="px-3.5 py-1.5 rounded-full bg-white/10 border border-sky-300/25">{t}</span>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-2 text-xs sm:text-sm font-extrabold">
            {[["Website Development","website-development"],["SEO Services","seo-services"],["AI Video Generation","ai-video-generation"],["AI Chatbot & WhatsApp","ai-chatbot-whatsapp-automation"],["Social Media Marketing","social-media-marketing"],["E-Commerce Store","ecommerce-fashion-retail"]].map(([t,slug]) => (
              <Link key={slug} to={`/services/${slug}`} className="px-3.5 py-1.5 rounded-full bg-sky-400/15 border border-sky-300/40 text-sky-200 hover:bg-sky-400 hover:text-[#051836] transition">{t}</Link>
            ))}
          </div>

          <div
            className={`mt-12 w-full max-w-3xl mx-auto transition-all duration-700 ease-out delay-300 ${
              heroReady
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-12"
            }`}
          >
            <div className="rounded-3xl overflow-visible border border-sky-300/25 shadow-2xl bg-[#07214A] p-2">
              <img
                src="/hero-team.jpg"
                alt="Arxolon Technologies digital agency team in Lahore, Pakistan"
                width="740"
                height="493"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                onError={handleImgError}
                onClick={() => setHeroZoomed(!heroZoomed)}
                className={`w-full h-72 sm:h-96 object-cover rounded-2xl hero-motion-img ${
                  heroZoomed ? "is-zoomed shadow-2xl" : ""
                }`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR SERVICES SECTION */}
      <section className="py-24 bg-[#F1F5F9] text-[#051836]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <RevealBox direction="up" className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-sm sm:text-base font-extrabold uppercase tracking-widest text-[#0B5ED7] block">
              Our Services
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#051836] mt-2">
              12 Core Services
            </h2>
            <p className="text-slate-700 mt-3 text-base sm:text-lg leading-relaxed">
              Simple, practical solutions designed for easy understanding and steady business growth.
            </p>
          </RevealBox>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {services.map((srv, idx) => {
              const dir = idx % 3 === 0 ? "left" : idx % 3 === 2 ? "right" : "up";
              return (
                <RevealBox
                  key={idx}
                  direction={dir}
                  delay={(idx % 3) * 120}
                  className="bg-[#0B428A] text-white border border-sky-300/25 rounded-2xl overflow-hidden shadow-lg hover:border-sky-300 transition flex flex-col justify-between text-center"
                >
                  <div>
                    <div className="overflow-hidden">
                      <img
                        src={srv.img}
                        alt={`${srv.title} services in Lahore, Pakistan by Arxolon Technologies`}
                        width="768"
                        height="384"
                        loading="lazy"
                        decoding="async"
                        onError={handleImgError}
                        className="w-full h-48 object-cover live-motion-img"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-extrabold text-white mb-2">
                        {srv.title}
                      </h3>
                      <p className="text-sm text-blue-100 leading-relaxed">
                        {srv.desc}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 flex justify-center">
                    <Link
                      to={`/services/${srv.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-extrabold text-sky-300 hover:text-white"
                    >
                      {srv.title} in Lahore <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </RevealBox>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. HIGHLIGHTS SECTION */}
      <section className="py-24 bg-[#DCEEFF] text-[#051836]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <RevealBox direction="up" className="max-w-3xl mx-auto text-center mb-12">
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#0B5ED7] block">
              Our Advantage
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#051836] mt-1.5">
              Why Businesses Choose Arxolon
            </h2>
            <p className="text-slate-700 mt-2 text-sm sm:text-base">
              Built around clarity, dependable delivery, and practical support at every stage.
            </p>
          </RevealBox>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {highlights.map((item, idx) => (
              <RevealBox
                key={item.title}
                direction="up"
                delay={idx * 100}
                className="bg-white rounded-2xl p-6 border border-blue-200 shadow-sm flex flex-col items-center text-center"
              >
                <CheckCircle2 className="w-7 h-7 text-[#0B5ED7] mb-4" />
                <h3 className="font-extrabold text-base sm:text-lg text-[#051836] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {item.desc}
                </p>
              </RevealBox>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 5 STEPS SECTION */}
      <section className="py-24 bg-gradient-to-r from-[#051836] via-[#082A5E] to-[#0B428A] text-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <RevealBox direction="up" className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold">
              How We Work in 5 Steps
            </h2>
          </RevealBox>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {steps.map((st, idx) => (
              <RevealBox
                key={st.num}
                direction="up"
                delay={idx * 110}
                className="bg-white/10 border border-sky-300/20 rounded-2xl p-6 text-center"
              >
                <span className="text-xl font-extrabold text-sky-300 block mb-2">
                  {st.num}
                </span>
                <h3 className="font-bold text-base text-white mb-1.5">{st.title}</h3>
                <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">{st.desc}</p>
              </RevealBox>
            ))}
          </div>
        </div>
      </section>

      {/* OUR CREATIVE SHOWCASE */}
      <section className="min-h-screen flex flex-col justify-center items-center py-20 realistic-brick-wall relative overflow-hidden border-y border-slate-300/80">
        <div className="absolute inset-0 bg-gradient-to-b from-white/50 via-transparent to-slate-200/60 pointer-events-none"></div>

        <div className="hidden sm:flex flex-col gap-1 text-sky-500/70 font-black text-2xl leading-none select-none absolute left-16 bottom-28 pointer-events-none">
          <span>⌄</span>
          <span>⌄</span>
          <span>⌄</span>
          <span>⌄</span>
          <span>⌄</span>
        </div>

        <div
          className="absolute bottom-0 right-0 w-72 sm:w-[440px] h-48 sm:h-72 bg-gradient-to-tl from-[#082A5E] via-[#0B428A] to-[#0284C7] pointer-events-none opacity-95"
          style={{ clipPath: "polygon(100% 15%, 15% 100%, 100% 100%)" }}
        ></div>
        <div className="hidden sm:flex flex-col gap-1 text-white/90 font-black text-2xl leading-none select-none absolute right-8 bottom-24 z-10 pointer-events-none">
          <span>⌃</span>
          <span>⌃</span>
          <span>⌃</span>
          <span>⌃</span>
          <span>⌃</span>
        </div>

        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 text-center relative z-10 w-full">
          <RevealBox direction="scale">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#051836] tracking-tight mb-10 drop-shadow-sm">
              Our Creative Showcase
            </h2>
          </RevealBox>

          <div className="relative h-80 sm:h-[430px] md:h-[490px] w-full overflow-hidden flex items-center justify-center">
            {featuredWorks.map((work, index) => {
              const total = featuredWorks.length;
              const prevIndex = (currentWork - 1 + total) % total;

              let positionClass =
                "translate-x-full opacity-0 pointer-events-none transition-none";
              if (index === currentWork) {
                positionClass =
                  "translate-x-0 opacity-100 transition-all duration-700 ease-out z-20";
              } else if (index === prevIndex) {
                positionClass =
                  "-translate-x-full opacity-0 transition-all duration-700 ease-out z-10 pointer-events-none";
              }

              return (
                <div
                  key={index}
                  className={`absolute inset-0 flex flex-col items-center justify-center ${positionClass}`}
                >
                  <div className="overflow-hidden rounded-2xl flex items-center justify-center px-4">
                    <img
                      src={work.img}
                      alt={`${work.title} work by Arxolon Technologies, digital agency in Lahore`}
                      width="552"
                      height="381"
                      loading="lazy"
                      decoding="async"
                      className="max-h-72 sm:max-h-[370px] md:max-h-[430px] w-auto object-contain showcase-clean-img"
                    />
                  </div>
                  <span className="mt-4 inline-block px-5 py-1.5 rounded-full bg-white/95 border border-slate-300 shadow-md text-xs sm:text-sm font-extrabold text-[#082A5E] tracking-wide">
                    {work.title}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex justify-center items-center gap-2.5 mt-8">
            {featuredWorks.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentWork(idx)}
                aria-label={`Showcase Slide ${idx + 1}`}
                className={`h-3 rounded-full transition-all duration-300 ${
                  idx === currentWork
                    ? "w-8 bg-[#082A5E]"
                    : "w-3 bg-amber-400/80 hover:bg-amber-500"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SEO CONTENT: digital agency in Lahore */}
      <section className="py-20 bg-white text-[#051836]">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-5">
            A Digital Agency in Lahore for Businesses in Pakistan and Worldwide
          </h2>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-5">
            Arxolon Technologies is a web design and digital marketing agency based in Model Town, Lahore,
            working with startups, shops, clinics, boutiques and service businesses across Pakistan — and with
            international clients who want a reliable remote team. Whether you need a fast business website from
            our <Link to="/services/website-development" className="text-[#0B5ED7] font-extrabold">website development company in Lahore</Link>,
            a modern layout from our <Link to="/services/web-design" className="text-[#0B5ED7] font-extrabold">web design agency</Link>,
            or enquiries through a <Link to="/services/social-media-marketing" className="text-[#0B5ED7] font-extrabold">social media marketing agency in Lahore</Link>,
            every project is planned in simple words, delivered in milestones and supported after launch.
          </p>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-5">
            Our team also builds <Link to="/services/mobile-app-development" className="text-[#0B5ED7] font-extrabold">Android and iOS mobile apps</Link>,
            <Link to="/services/ecommerce-fashion-retail" className="text-[#0B5ED7] font-extrabold"> e-commerce stores for fashion and retail brands</Link> with
            cash on delivery, <Link to="/services/logos-brand-identity" className="text-[#0B5ED7] font-extrabold">logos and complete brand identities</Link>,
            <Link to="/services/graphic-design" className="text-[#0B5ED7] font-extrabold"> graphic design</Link> for social media and print,
            <Link to="/services/video-editing" className="text-[#0B5ED7] font-extrabold"> video editing</Link> for Reels, TikTok and YouTube, and
            <Link to="/services/social-media-management" className="text-[#0B5ED7] font-extrabold"> social media account management</Link> that keeps your
            pages active every week. One team for your website, branding, content and marketing means your business
            looks consistent everywhere customers find you — on Google, Instagram, Facebook or WhatsApp.
          </p>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            Not sure where to start? Read our practical guides on the{" "}
            <Link to="/blog" className="text-[#0B5ED7] font-extrabold">Arxolon blog</Link> — including website costs in
            Pakistan, choosing a website design company in Lahore, and starting an online store — learn more{" "}
            <Link to="/about" className="text-[#0B5ED7] font-extrabold">about our agency</Link>, or{" "}
            <Link to="/contact" className="text-[#0B5ED7] font-extrabold">contact us</Link> for honest advice and a clear
            quote before any work begins.
          </p>
        </div>
      </section>

      {/* 5. CLIENT FEEDBACK SECTION */}
      <section className="py-24 bg-white text-[#051836]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <RevealBox direction="up" className="max-w-3xl mx-auto text-center mb-12">
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#0B5ED7] block">
              Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#051836] mt-1.5">
              Client Feedback
            </h2>
            <p className="text-slate-600 mt-2 text-sm sm:text-base">
              What business owners and founders say about working with Arxolon Technologies.
            </p>
          </RevealBox>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {clientReviews.map((item, i) => {
              const dir = i % 3 === 0 ? "left" : i % 3 === 2 ? "right" : "up";
              return (
                <RevealBox
                  key={i}
                  direction={dir}
                  delay={(i % 3) * 120}
                  className="bg-[#051836] text-white border border-sky-300/20 rounded-2xl p-7 shadow-md flex flex-col justify-between text-center"
                >
                  <div>
                    <div className="flex justify-center gap-1 text-amber-400 mb-4">
                      {[...Array(5)].map((_, s) => (
                        <Star key={s} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-sm sm:text-base text-blue-100 leading-relaxed mb-6">
                      "{item.quote}"
                    </p>
                  </div>
                  <div className="border-t border-white/10 pt-4">
                    <p className="font-bold text-white text-sm">{item.name}</p>
                    <p className="text-xs text-sky-300">{item.role}</p>
                  </div>
                </RevealBox>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. COMMON QUESTIONS */}
      <section className="py-24 bg-gradient-to-b from-[#DCEEFF] to-[#CFE6FF] text-[#051836]">
        <div className="max-w-3xl mx-auto px-6 sm:px-8">
          <RevealBox direction="up" className="text-center mb-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#051836]">
              Common Questions
            </h2>
          </RevealBox>
          <div className="space-y-3">
            {faqs.map((item, idx) => (
              <RevealBox
                key={idx}
                direction={idx % 2 === 0 ? "left" : "right"}
                delay={idx * 60}
                className="bg-white rounded-xl border border-blue-200 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 font-bold text-sm sm:text-base text-[#051836]"
                >
                  <span>{item.q}</span>
                  {openFaq === idx ? (
                    <Minus className="w-4 h-4 text-[#0B5ED7] shrink-0" />
                  ) : (
                    <Plus className="w-4 h-4 text-[#0B5ED7] shrink-0" />
                  )}
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-4 text-sm text-slate-700 leading-relaxed">
                    {item.a}
                  </div>
                )}
              </RevealBox>
            ))}
          </div>
        </div>
      </section>

      {/* Latest guides — internal links to blog */}
      <section className="py-20 bg-white text-[#051836]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">Guides for Growing Businesses in Pakistan</h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl mb-10">
            Practical advice from our Lahore team on websites, marketing, apps and branding — read a guide, explore the related service, and message us when you are ready.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.slice(-3).reverse().map((post) => (
              <Link key={post.slug} to={`/blog/${post.slug}`} className="group bg-[#F8FAFC] rounded-3xl border border-blue-100 overflow-hidden hover:border-[#0B5ED7] hover:shadow-lg transition">
                <img src={post.img} alt={post.imgAlt} width="640" height="352" loading="lazy" decoding="async" className="w-full h-44 object-cover" />
                <div className="p-6">
                  <h3 className="font-extrabold text-base leading-snug group-hover:text-[#0B5ED7] transition">{post.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-2">{post.excerpt}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-extrabold text-[#0B5ED7] mt-4">Read the guide <ArrowRight className="w-4 h-4" /></span>
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-8 text-sm sm:text-base text-slate-600">
            See all articles on the <Link to="/blog" className="text-[#0B5ED7] font-extrabold">Arxolon Technologies blog</Link> or browse <Link to="/services" className="text-[#0B5ED7] font-extrabold">all digital services in Lahore</Link>.
          </p>
        </div>
      </section>

      {/* 7. PRE-FOOTER CALL TO ACTION */}
      <section className="py-20 bg-gradient-to-b from-[#EBF4FF] via-[#F8FAFC] to-white text-[#051836] border-t border-blue-200/70">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-10">
          <RevealBox direction="up" className="w-full mb-8 flex justify-center">
            <img
              src="/cta-visual.svg"
              alt="Arxolon Technologies digital agency team partnering with businesses in Lahore, Pakistan"
              width="1024"
              height="557"
              loading="lazy"
              decoding="async"
              onError={handleImgError}
              className="w-full max-h-80 sm:max-h-96 object-contain drop-shadow-[0_18px_24px_rgba(5,24,54,0.18)]"
            />
          </RevealBox>

          <RevealBox
            direction="scale"
            delay={150}
            className="w-full rounded-3xl bg-gradient-to-r from-white via-[#F0F7FF] to-[#E0F2FE] border border-blue-200/90 shadow-xl p-8 sm:p-12 flex flex-col items-center text-center gap-6 relative overflow-hidden"
          >
            <div className="max-w-2xl mx-auto text-center relative z-10">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 text-xs sm:text-sm font-extrabold mb-4">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                Direct Consultation Available
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#051836] leading-tight">
                Ready to Build a Successful Website &{" "}
                <span className="text-[#0B5ED7]">Grow Your Business?</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                A strong website is the foundation of every modern brand. Let’s work together to turn your idea into a high-performing digital presence that wins trust and brings real customers.
              </p>
            </div>

            <div className="relative z-10 flex justify-center">
              <a
                href="https://wa.me/923241282633?text=Hello%20Arxolon%20Technologies!%20I%20want%20to%20build%20a%20successful%20website%20and%20grow%20my%20business.%20Let%27s%20discuss!"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 px-7 py-5 rounded-2xl bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-xl shadow-emerald-500/30 hover:scale-105 transition-all duration-300 border-2 border-white/80"
              >
                <div className="flex flex-col items-center justify-center bg-white text-[#25D366] px-3 py-2 rounded-xl shadow-sm">
                  <svg viewBox="0 0 32 32" className="w-7 h-7 fill-current">
                    <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.46 1.71 6.404L3.1 29.02l6.79-1.78a12.74 12.74 0 0 0 6.114 1.56h.005c7.058 0 12.796-5.74 12.796-12.8 0-3.42-1.332-6.635-3.75-9.053A12.715 12.715 0 0 0 16.004 3.2zm0 23.437h-.004a10.61 10.61 0 0 1-5.41-1.482l-.388-.23-4.03 1.057 1.076-3.928-.253-.403a10.596 10.596 0 0 1-1.627-5.65c0-5.864 4.772-10.636 10.64-10.636 2.84 0 5.51 1.107 7.518 3.116a10.566 10.566 0 0 1 3.114 7.523c0 5.865-4.773 10.633-10.636 10.633zm5.834-7.966c-.32-.16-1.892-.934-2.185-1.04-.293-.107-.506-.16-.72.16-.213.32-.826 1.04-1.012 1.253-.187.213-.373.24-.693.08-.32-.16-1.35-.498-2.572-1.587-.95-.848-1.592-1.895-1.778-2.215-.187-.32-.02-.493.14-.652.144-.143.32-.373.48-.56.16-.187.213-.32.32-.533.107-.213.053-.4-.027-.56-.08-.16-.72-1.733-.986-2.373-.26-.624-.524-.54-.72-.55h-.613c-.213 0-.56.08-.853.4-.293.32-1.12 1.093-1.12 2.667s1.146 3.093 1.306 3.307c.16.213 2.256 3.445 5.466 4.83.763.33 1.36.527 1.824.674.766.244 1.464.21 2.015.127.615-.092 1.892-.773 2.159-1.52.267-.747.267-1.387.187-1.52-.08-.133-.293-.213-.613-.373z" />
                  </svg>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider mt-0.5 text-[#128C7E]">
                    WhatsApp
                  </span>
                </div>

                <div className="text-left">
                  <span className="block text-base sm:text-lg font-extrabold leading-snug">
                    Let’s Discuss About This
                  </span>
                  <span className="block text-xs font-semibold text-emerald-50">
                    Chat directly with our team →
                  </span>
                </div>
              </a>
            </div>
          </RevealBox>
        </div>
      </section>
    </div>
  );
}
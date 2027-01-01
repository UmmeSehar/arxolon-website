import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, Globe } from "lucide-react";

export default function Footer() {
  const [visible, setVisible] = useState(false);
  const footerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }
    return () => observer.disconnect();
  }, []);

  const exploreLinks = [
    { label: "Home", to: "/" },
    { label: "Our Services", to: "/services" },
    { label: "About Us", to: "/about" },
    { label: "Contact Hub", to: "/contact" },
    { label: "Blog", to: "/blog" },
  ];

  const allServices = [
    { name: "Website Development", slug: "website-development" },
    { name: "Social Media Marketing", slug: "social-media-marketing" },
    { name: "Mobile App Development", slug: "mobile-app-development" },
    { name: "Graphic Design", slug: "graphic-design" },
    { name: "Web Design", slug: "web-design" },
    { name: "Social Media Account Management", slug: "social-media-management" },
    { name: "Video Editing", slug: "video-editing" },
    { name: "E-Commerce Fashion & Retail Store", slug: "ecommerce-fashion-retail" },
    { name: "Logos & Brand Identity", slug: "logos-brand-identity" },
    { name: "SEO Services", slug: "seo-services" },
    { name: "AI Video Generation", slug: "ai-video-generation" },
    { name: "AI Chatbot & WhatsApp Automation", slug: "ai-chatbot-whatsapp-automation" },
  ];

  const socialLinks = [
    {
      name: "Instagram",
      href: "https://www.instagram.com/arxolontechnologies/",
      bg: "bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600",
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/profile.php?id=61596798540089",
      bg: "bg-[#1877F2]",
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
          <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/arxolon-technologies-430625451",
      bg: "bg-[#0A66C2]",
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
    },
  ];

  return (
    <footer
      ref={footerRef}
      className="bg-[#051836] text-slate-300 pt-16 pb-8 border-t border-blue-400/20 text-center overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15 justify-items-center">
          {/* Column 1: Brand & Overview (Left se slide ho kar center mein static) */}
          <div
            style={{ transitionDelay: "0ms" }}
            className={`w-full flex flex-col items-center text-center transition-all duration-700 ease-out ${
              visible
                ? "opacity-100 translate-x-0 translate-y-0"
                : "opacity-0 -translate-x-10 translate-y-6"
            }`}
          >
            <Link to="/" className="inline-flex justify-center mb-4">
              <img
                src="/logo.svg"
                alt="Arxolon Technologies"
                width="600"
                height="200"
                loading="lazy"
                decoding="async"
                className="h-14 sm:h-16 w-auto object-contain mx-auto"
              />
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed mb-4 max-w-xs mx-auto text-center">
              Arxolon Technologies is a digital agency in Lahore, Pakistan providing clear, dependable solutions across web, mobile, design, video, e-commerce, and social media.
            </p>
            <div className="flex items-center justify-center gap-3 pt-1">
              {socialLinks.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={soc.name}
                  title={soc.name}
                  className={`w-10 h-10 rounded-xl ${soc.bg} text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform`}
                >
                  {soc.svg}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Explore / Pages (Neeche se slide ho kar center mein static) */}
          <div
            style={{ transitionDelay: "120ms" }}
            className={`w-full flex flex-col items-center text-center transition-all duration-700 ease-out ${
              visible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-sky-300 mb-4 flex items-center justify-center gap-2">
              <span className="w-3 h-0.5 bg-sky-400 inline-block"></span>
              Explore
              <span className="w-3 h-0.5 bg-sky-400 inline-block"></span>
            </h3>
            <ul className="space-y-2.5 text-sm font-semibold text-white text-center">
              {exploreLinks.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="hover:text-sky-300 transition">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: All 12 Services (Neeche se slide ho kar center mein static) */}
          <div
            style={{ transitionDelay: "240ms" }}
            className={`w-full flex flex-col items-center text-center transition-all duration-700 ease-out ${
              visible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-sky-300 mb-4 flex items-center justify-center gap-2">
              <span className="w-3 h-0.5 bg-sky-400 inline-block"></span>
              12 Services
              <span className="w-3 h-0.5 bg-sky-400 inline-block"></span>
            </h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300 text-center">
              {allServices.map((srv) => (
                <li key={srv.slug}>
                  <Link to={`/services/${srv.slug}`} className="hover:text-sky-300 transition">
                    {srv.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Get in Touch (Right se slide ho kar center mein static) */}
          <div
            style={{ transitionDelay: "360ms" }}
            className={`w-full flex flex-col items-center text-center transition-all duration-700 ease-out ${
              visible
                ? "opacity-100 translate-x-0 translate-y-0"
                : "opacity-0 translate-x-10 translate-y-6"
            }`}
          >
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-sky-300 mb-4 flex items-center justify-center gap-2">
              <span className="w-3 h-0.5 bg-sky-400 inline-block"></span>
              Get In Touch
              <span className="w-3 h-0.5 bg-sky-400 inline-block"></span>
            </h3>
            <div className="space-y-3 text-xs sm:text-sm text-slate-300 flex flex-col items-center text-center">
              <a
                href="mailto:info.arxolontech@gmail.com"
                className="flex items-center justify-center gap-2 hover:text-sky-300 transition"
              >
                <Mail className="w-4 h-4 text-sky-300 shrink-0" />
                <span>info.arxolontech@gmail.com</span>
              </a>
              <p className="flex items-center justify-center gap-2">
                <MapPin className="w-4 h-4 text-sky-300 shrink-0" />
                <span>M, 422, Model Town Extension Block Q Model Town, Lahore, 54700</span>
              </p>
              <a
                href="https://wa.me/923241282633"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 hover:text-sky-300 transition"
              >
                <Phone className="w-4 h-4 text-sky-300 shrink-0" />
                <span>+923241282633</span>
              </a>
              <a
                href="https://www.arxolontechnologies.com/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 hover:text-sky-300 transition"
              >
                <Globe className="w-4 h-4 text-sky-300 shrink-0" />
                <span>https://www.arxolontechnologies.com/</span>
              </a>
            </div>
          </div>
        </div>

        <div
          style={{ transitionDelay: "450ms" }}
          className={`pt-6 text-center text-xs text-slate-400 transition-all duration-700 ease-out ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <p>© 2026 Arxolon Technologies. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
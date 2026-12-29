import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Bot, X, Send, Phone, MessageCircle } from "lucide-react";

// Arxolon Technologies — free smart FAQ chatbot (koi paid API nahi, sab code mein hai)
// Roman Urdu + English mix samajhta hai, jawab ke saath WhatsApp / Call button deta hai.

const WA = "https://wa.me/923241282633";
const CALL = "tel:+923241282633";

const QUICK = [
  "Services kya hain?",
  "Price kitni hogi?",
  "Time kitna lagega?",
  "Portfolio dikhao",
  "Contact / Call",
];

function waLink(topic) {
  return `${WA}?text=${encodeURIComponent(
    `Hello Arxolon Technologies! ${topic}`
  )}`;
}

function answer(raw) {
  const q = raw.toLowerCase();
  const has = (...words) => words.some((w) => q.includes(w));

  if (has("salam", "assalam", "hello", "hi ", "hey") || q.trim() === "hi")
    return {
      text: "Wa Alaikum Assalam! Main Arxolon Technologies ka assistant hoon. Aap website, social media, logo, video ya app ke baare mein kuch bhi pooch sakte hain — ya neeche diye buttons dabayein.",
    };

  if (has("price", "cost", "kitne", "kitna paisa", "charges", "rate", "budget", "qemat", "mehnga", "sasta", "package"))
    return {
      text: "Price project dekh kar quote ki jati hai, kyun ke har business ki zaroorat alag hoti hai — masalan 5 page ki website aur online store ki price ek jaisi nahi hoti. Aap WhatsApp par apni requirement bhej dein, hum saaf aur final quote dein ge, koi hidden charges nahi honge.",
      wa: waLink("Mujhe apne project ki price quote chahiye. Meri requirement ye hai:"),
    };

  if (has("time", "kitna time", "kitne din", "duration", "kab tak", "jaldi", "deadline", "days", "weeks"))
    return {
      text: "Time project par depend karta hai. Aam business website aam tor par 1 se 3 hafton mein tayyar ho jati hai jab content ready ho. Logo aur design ka kaam kuch dinon mein ho jata hai, aur social media management monthly chalta hai. Apna project bataein, hum clear timeline dein ge.",
      wa: waLink("Mujhe apne project ki timeline janni hai."),
    };

  if (has("portfolio", "work", "kaam dikhao", "sample", "previous", "examples", "showcase"))
    return {
      text: "Hamara kaam homepage ke Creative Showcase mein dekha ja sakta hai, aur har service ke page par us ki tafseel bhi hai. Agar aap apni industry jaisa specific sample dekhna chahte hain to WhatsApp par message karein, hum relevant kaam bhej dein ge.",
      link: { to: "/services", label: "Services Dekhein" },
      wa: waLink("Mujhe aap ka portfolio / sample work dekhna hai."),
    };

  if (has("contact", "call", "phone", "number", "whatsapp", "email", "rabta", "baat karni"))
    return {
      text: "Aap hum se call ya WhatsApp par +92 324 1282633 par rabta kar sakte hain, ya email karein info.arxolontech@gmail.com par. Hum Model Town, Lahore mein hain aur poore Pakistan ke clients ke saath online kaam karte hain.",
      wa: waLink("Hello! Mujhe Arxolon Technologies se baat karni hai."),
      call: true,
    };

  if (has("location", "address", "kahan", "lahore", "office", "pakistan"))
    return {
      text: "Arxolon Technologies Model Town, Lahore, Pakistan mein hai. Hum Lahore ke ilawa poore Pakistan aur bahir ke clients ke saath bhi online kaam karte hain — meetings call ya WhatsApp par ho jati hain.",
      wa: waLink("Hello! Main aap ki location / meeting ke baare mein poochna chahta hoon."),
    };

  if (has("seo", "google", "traffic", "rank"))
    return {
      text: "Har website ke saath hum basic on-page SEO setup karte hain — page titles, descriptions, headings aur sitemap — taake Google aap ke pages index kar sake. Zyada traffic ke liye service pages, blog content aur regular social posts madad karte hain, jis mein hum guide bhi karte hain.",
      link: { to: "/blog", label: "SEO Tips Parhein" },
      wa: waLink("Mujhe apni website ki SEO ke baare mein baat karni hai."),
    };

  if (has("website", "web site", "site ban", "landing"))
    return {
      text: "Hum fast, mobile-friendly business websites banate hain — company profile, service pages, online store ya custom web app. Har website mein WhatsApp button, contact form aur basic SEO setup shamil hota hai taake visitors seedha aap se rabta kar saken.",
      link: { to: "/services/website-development", label: "Website Development Details" },
      wa: waLink("Mujhe apne business ke liye website banwani hai."),
    };

  if (has("app", "android", "ios", "iphone", "mobile app"))
    return {
      text: "Hum Android aur iOS dono ke liye mobile apps banate hain, saaf design aur secure login ke saath. Play Store aur App Store par publish karne mein bhi madad karte hain. Agar aap ke repeat customers zyada hain to app faidemand hai, warna pehle website behtar rehti hai — hum honestly guide karein ge.",
      link: { to: "/services/mobile-app-development", label: "Mobile App Details" },
      wa: waLink("Mujhe mobile app banwana hai."),
    };

  if (has("logo", "brand", "identity"))
    return {
      text: "Hum logo ke multiple original concepts dete hain, phir aap ki pasand ko refine karte hain. Final files mein transparent PNG, print-ready aur editable vector files (AI, SVG, PDF) milte hain jo aap ki malkiyat hote hain. Business card aur social media kit bhi add ho sakta hai.",
      link: { to: "/services/logos-brand-identity", label: "Logo & Branding Details" },
      wa: waLink("Mujhe logo / brand identity banwani hai."),
    };

  if (has("video", "reel", "tiktok", "edit", "youtube"))
    return {
      text: "Hum Instagram Reels, TikTok shorts, promotional ads aur YouTube videos edit karte hain — subtitles, smooth transitions aur saaf audio ke saath. Aap raw clips bhej dein, hum post karne ke liye tayyar video dein ge. Monthly packages bhi hain.",
      link: { to: "/services/video-editing", label: "Video Editing Details" },
      wa: waLink("Mujhe video editing karwani hai."),
    };

  if (has("ecommerce", "e-commerce", "online store", "shopify", "woocommerce", "store", "shop"))
    return {
      text: "Hum fashion aur retail brands ke liye online stores banate hain Shopify ya WooCommerce par — product catalogue, size/colour options, fast checkout aur Cash on Delivery ke saath. Order manage karna bhi asaan rakha jata hai.",
      link: { to: "/services/ecommerce-fashion-retail", label: "E-Commerce Store Details" },
      wa: waLink("Mujhe online store banwana hai."),
    };

  if (has("social", "instagram", "facebook", "marketing", "ads", "post"))
    return {
      text: "Hum social media ki dono cheezein karte hain: account management (monthly calendar, regular posts, captions) aur paid marketing (Facebook, Instagram, TikTok ads jo WhatsApp enquiries layen). Weekly reporting se aap ko pata rehta hai paisa kahan ja raha hai.",
      link: { to: "/services/social-media-marketing", label: "Social Media Marketing Details" },
      wa: waLink("Mujhe social media marketing / management chahiye."),
    };

  if (has("graphic", "design", "flyer", "brochure", "poster", "packaging"))
    return {
      text: "Hum graphic design mein social media posts, flyers, brochures, ad banners, packaging aur company profiles banate hain — aap ke brand colours ke saath consistent. Print-ready aur high-resolution files milti hain.",
      link: { to: "/services/graphic-design", label: "Graphic Design Details" },
      wa: waLink("Mujhe graphic design ka kaam karwana hai."),
    };

  if (has("service", "kya karte", "kya kya", "offer", "kaam kya"))
    return {
      text: "Arxolon Technologies ki 9 services hain: Website Development, Web Design, Social Media Marketing, Social Media Account Management, Mobile App Development, Graphic Design, Video Editing, E-Commerce Fashion & Retail Store, aur Logos & Brand Identity. Kis service ki tafseel chahiye?",
      link: { to: "/services", label: "Saari Services Dekhein" },
      wa: waLink("Mujhe aap ki services ke baare mein maloomat chahiye."),
    };

  if (has("start", "shuru", "order", "book", "hire", "kaise"))
    return {
      text: "Shuru karna bohat asaan hai: WhatsApp par apni requirement bhej dein ya call kar lein. Hum pehle aap ki zaroorat samjhein ge, phir saaf quote aur timeline dein ge. Kaam milestones mein hota hai taake aap har step par progress dekh saken.",
      wa: waLink("Main apna project shuru karna chahta hoon. Meri requirement ye hai:"),
      call: true,
    };

  if (has("shukriya", "thank", "thanks", "acha", "theek hai", "ok"))
    return {
      text: "Bohat shukriya! Agar aur kuch poochna ho to yahin likh dein, ya seedha WhatsApp par baat kar lein — hum khushi se guide karein ge.",
      wa: waLink("Hello Arxolon Technologies!"),
    };

  return {
    text: "Samajh gaya. Is baare mein behtar jawab ke liye aap WhatsApp par humari team se seedha baat kar lein, ya neeche diye buttons mein se koi chun lein — services, price, time ya contact. Main yahin hoon madad ke liye.",
    wa: waLink(`Hello Arxolon Technologies! Mera sawal ye hai: ${raw}`),
  };
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Assalam o Alaikum! Main Arxolon Technologies ka assistant hoon. Website, social media, logo ya video — jo poochna hai likh dein, ya button dabayein.",
    },
  ]);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

  const send = (rawText) => {
    const text = (rawText ?? input).trim();
    if (!text || typing) return;
    setMessages((m) => [...m, { from: "user", text }]);
    setInput("");
    setTyping(true);
    const reply = answer(text);
    setTimeout(() => {
      setMessages((m) => [...m, { from: "bot", ...reply }]);
      setTyping(false);
    }, 650);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 flex flex-col items-end gap-2.5">
      {open && (
        <div
          className="w-[calc(100vw-2rem)] max-w-[360px] rounded-3xl bg-white text-[#051836] border border-blue-100 shadow-2xl overflow-hidden flex flex-col"
          role="dialog"
          aria-label="Arxolon Technologies chat assistant"
        >
          <div className="bg-gradient-to-r from-[#051836] to-[#0B428A] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-full bg-sky-400/20 border border-sky-300/40 flex items-center justify-center">
                <Bot className="w-5 h-5 text-sky-300" />
              </span>
              <div>
                <p className="font-extrabold text-sm leading-tight">Arxolon Assistant</p>
                <p className="text-[11px] text-sky-200">Online · jawab foran milta hai</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Chat band karein"
              className="p-1.5 rounded-full hover:bg-white/15 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div ref={scrollRef} className="h-[320px] overflow-y-auto p-3.5 space-y-2.5 bg-[#F8FAFC]">
            {messages.map((msg, i) =>
              msg.from === "user" ? (
                <div key={i} className="flex justify-end">
                  <p className="max-w-[85%] bg-[#0B5ED7] text-white text-[13px] leading-relaxed px-3.5 py-2.5 rounded-2xl rounded-br-md">
                    {msg.text}
                  </p>
                </div>
              ) : (
                <div key={i} className="flex justify-start">
                  <div className="max-w-[88%] bg-white border border-blue-100 text-[13px] leading-relaxed px-3.5 py-2.5 rounded-2xl rounded-bl-md shadow-sm">
                    <p>{msg.text}</p>
                    {(msg.link || msg.wa || msg.call) && (
                      <div className="flex flex-wrap gap-1.5 mt-2.5">
                        {msg.link && (
                          <Link
                            to={msg.link.to}
                            onClick={() => setOpen(false)}
                            className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#EBF4FF] text-[#0B5ED7] text-[11px] font-extrabold hover:bg-[#0B5ED7] hover:text-white transition"
                          >
                            {msg.link.label}
                          </Link>
                        )}
                        {msg.wa && (
                          <a
                            href={msg.wa}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#25D366] text-white text-[11px] font-extrabold hover:bg-[#1EBE5D] transition"
                          >
                            <MessageCircle className="w-3 h-3" /> WhatsApp Par Baat Karein
                          </a>
                        )}
                        {msg.call && (
                          <a
                            href={CALL}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#051836] text-white text-[11px] font-extrabold hover:bg-[#0B428A] transition"
                          >
                            <Phone className="w-3 h-3" /> Call Karein
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )
            )}
            {typing && (
              <div className="flex justify-start">
                <p className="bg-white border border-blue-100 text-[13px] px-3.5 py-2.5 rounded-2xl rounded-bl-md text-slate-500">
                  Likh raha hai…
                </p>
              </div>
            )}
          </div>

          <div className="px-3 pt-2 pb-1 flex flex-wrap gap-1.5 bg-white">
            {QUICK.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => send(q)}
                className="px-2.5 py-1.5 rounded-full border border-blue-200 text-[11px] font-bold text-[#0B5ED7] hover:bg-[#EBF4FF] transition"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            className="p-3 flex items-center gap-2 bg-white"
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Apna sawal likhein…"
              aria-label="Apna sawal likhein"
              className="flex-grow min-w-0 px-3.5 py-2.5 rounded-full border border-blue-200 text-sm focus:outline-none focus:border-[#0B5ED7]"
            />
            <button
              type="submit"
              aria-label="Message bhejein"
              className="w-10 h-10 shrink-0 rounded-full bg-[#0B5ED7] hover:bg-[#082A5E] text-white flex items-center justify-center transition"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      <div className="flex items-center gap-2.5">
        <a
          href={CALL}
          aria-label="Arxolon Technologies ko call karein +92 324 1282633"
          title="Call: +92 324 1282633"
          className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#0B5ED7] hover:bg-[#082A5E] text-white flex items-center justify-center shadow-xl transition-transform hover:scale-105"
        >
          <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
        </a>
        <a
          href={waLink("Hello Arxolon Technologies! I need help.")}
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp par chat karein"
          title="WhatsApp chat"
          className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white flex items-center justify-center shadow-xl transition-transform hover:scale-105"
        >
          <svg viewBox="0 0 32 32" className="w-6 h-6 sm:w-7 sm:h-7 fill-current" aria-hidden="true">
            <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.46 1.71 6.404L3.1 29.02l6.79-1.78a12.74 12.74 0 0 0 6.114 1.56h.005c7.058 0 12.796-5.74 12.796-12.8 0-3.42-1.332-6.635-3.75-9.053A12.715 12.715 0 0 0 16.004 3.2zm0 23.437h-.004a10.61 10.61 0 0 1-5.41-1.482l-.388-.23-4.03 1.057 1.076-3.928-.253-.403a10.596 10.596 0 0 1-1.627-5.65c0-5.864 4.772-10.636 10.64-10.636 2.84 0 5.51 1.107 7.518 3.116a10.566 10.566 0 0 1 3.114 7.523c0 5.865-4.773 10.633-10.636 10.633zm5.834-7.966c-.32-.16-1.892-.934-2.185-1.04-.293-.107-.506-.16-.72.16-.213.32-.826 1.04-1.012 1.253-.187.213-.373.24-.693.08-.32-.16-1.35-.498-2.572-1.587-.95-.848-1.592-1.895-1.778-2.215-.187-.32-.02-.493.14-.652.144-.143.32-.373.48-.56.16-.187.213-.32.32-.533.107-.213.053-.4-.027-.56-.08-.16-.72-1.733-.986-2.373-.26-.624-.524-.54-.72-.55h-.613c-.213 0-.56.08-.853.4-.293.32-1.12 1.093-1.12 2.667s1.146 3.093 1.306 3.307c.16.213 2.256 3.445 5.466 4.83.763.33 1.36.527 1.824.674.766.244 1.464.21 2.015.127.615-.092 1.892-.773 2.159-1.52.267-.747.267-1.387.187-1.52-.08-.133-.293-.213-.613-.373z" />
          </svg>
        </a>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Chatbot band karein" : "Chatbot se sawal poochein"}
          className="h-12 sm:h-14 pl-4 pr-5 rounded-full bg-[#051836] hover:bg-[#0B428A] text-white flex items-center gap-2 shadow-xl border border-sky-300/40 transition-transform hover:scale-105"
        >
          {open ? <X className="w-5 h-5" /> : <Bot className="w-5 h-5 sm:w-6 sm:h-6 text-sky-300" />}
          <span className="text-xs sm:text-sm font-extrabold whitespace-nowrap">
            {open ? "Band Karein" : "Sawal Poochein"}
          </span>
        </button>
      </div>
    </div>
  );
}

import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";
import Home from "./pages/Home";
import Services from "./pages/Services";
import About from "./pages/About";
import Contact from "./pages/Contact";

function ScrollAndRevealManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);

    // Har page ke headings, paragraphs, buttons, images, aur cards ko target karna
    const targets = document.querySelectorAll(
      "main h1, main h2, main h3, main p, main img, main form, main section > div > div"
    );

    const directions = ["reveal-from-left", "reveal-from-right", "reveal-from-bottom", "reveal-from-top"];

    targets.forEach((el, index) => {
      // Purani classes reset karein taake har page visit par fresh animation chale
      el.classList.remove(
        "reveal-ready",
        "reveal-visible",
        "reveal-from-left",
        "reveal-from-right",
        "reveal-from-bottom",
        "reveal-from-top"
      );

      const dirClass = directions[index % directions.length];
      el.classList.add("reveal-ready", dirClass);
      el.style.transitionDelay = `${(index % 4) * 110}ms`;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    // Thoda sa delay taake shuru mein page bilkul blank dikhe aur phir bari-bari elements aayein
    const startTimer = setTimeout(() => {
      targets.forEach((el) => observer.observe(el));
    }, 180);

    return () => {
      clearTimeout(startTimer);
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollAndRevealManager />
      <div className="flex flex-col min-h-screen font-sans bg-[#051836] overflow-x-hidden">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </BrowserRouter>
  );
}
import React from "react";
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";

export default function LeftSocialBar() {
  const socials = [
    { name: "Facebook", url: "https://facebook.com", icon: Facebook, bg: "bg-[#1877F2]" },
    { name: "Instagram", url: "https://instagram.com", icon: Instagram, bg: "bg-pink-600" },
    { name: "LinkedIn", url: "https://linkedin.com", icon: Linkedin, bg: "bg-[#0077B5]" },
    { name: "YouTube", url: "https://youtube.com", icon: Youtube, bg: "bg-red-600" },
  ];

  return (
    <div className="fixed right-2 sm:right-3 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-1.5 sm:gap-2">
      {socials.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noreferrer"
            aria-label={item.name}
            className={`${item.bg} text-white w-7 h-7 sm:w-9 sm:h-9 rounded-full flex items-center justify-center shadow-md hover:scale-110 transition`}
          >
            <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </a>
        );
      })}
    </div>
  );
}
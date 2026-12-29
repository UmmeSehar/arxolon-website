import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Bot, X, Send, MessageCircle } from "lucide-react";

// Arxolon Technologies — free smart FAQ chatbot (no paid API, all in code)
// Select Language: English (default), Roman Urdu, Roman Punjabi, Spanish, Arabic.
// Keyword matching understands English + Roman Urdu + Roman Punjabi in every language.
// Price rule: never quote a price — always direct to WhatsApp contact.

const WA = "https://wa.me/923241282633";

const LANGS = [
  { id: "en", label: "English" },
  { id: "ur", label: "Urdu" },
  { id: "pa", label: "Punjabi" },
  { id: "es", label: "Español" },
  { id: "ar", label: "العربية" },
];

function waLink(topic) {
  return `${WA}?text=${encodeURIComponent(`Hello Arxolon Technologies! ${topic}`)}`;
}

const STR = {
  en: {
    selectLanguage: "Select Language",
    openLabel: "Let's Chat",
    closeLabel: "Close",
    headerSub: "Online · replies instantly",
    typing: "Typing…",
    placeholder: "Type your question…",
    sendLabel: "Send message",
    closeChat: "Close chat",
    waBtn: "Chat on WhatsApp",
    waAria: "Chat on WhatsApp",
    quick: [
      "What services do you offer?",
      "How much does it cost?",
      "How long will it take?",
      "Show portfolio",
      "Contact",
    ],
    welcome:
      "Assalam o Alaikum! I am the Arxolon Technologies assistant. Ask me anything about websites, social media, logos or videos — or tap a button below.",
    linkLabels: {
      services: "View Services",
      allServices: "View All Services",
      seo: "Read SEO Tips",
      website: "Website Development Details",
      app: "Mobile App Details",
      logo: "Logo & Branding Details",
      video: "Video Editing Details",
      ecommerce: "E-Commerce Store Details",
      social: "Social Media Marketing Details",
      graphic: "Graphic Design Details",
    },
    waTopics: {
      price: "I need a price quote for my project. My requirement is:",
      time: "I want to know the timeline for my project.",
      portfolio: "I want to see your portfolio / sample work.",
      contact: "I want to talk to Arxolon Technologies.",
      location: "I want to ask about your location / a meeting.",
      seo: "I want to discuss SEO for my website.",
      website: "I want a website for my business.",
      app: "I want a mobile app developed.",
      logo: "I want a logo / brand identity designed.",
      video: "I need video editing services.",
      ecommerce: "I want an online store.",
      social: "I need social media marketing / management.",
      graphic: "I need graphic design work.",
      services: "I need information about your services.",
      start: "I want to start my project. My requirement is:",
      thanks: "",
      fallback: (raw) => `My question is: ${raw}`,
    },
    answers: {
      greeting:
        "Wa Alaikum Assalam! I am the Arxolon Technologies assistant. You can ask me anything about websites, social media, logos, videos or apps — or tap one of the buttons below.",
      price:
        "We quote the price after reviewing your project, because every business has different needs — for example, a 5-page website and an online store do not cost the same. Please contact us on WhatsApp with your requirement and we will give you a clear, final quote with no hidden charges.",
      time:
        "The timeline depends on the project. A typical business website is usually ready in 1 to 3 weeks once the content is ready. Logo and design work takes a few days, and social media management runs monthly. Tell us about your project and we will give you a clear timeline.",
      portfolio:
        "You can see our work in the Creative Showcase on the homepage, and every service page has its details too. If you want a specific sample from your industry, message us on WhatsApp and we will send relevant work.",
      contact:
        "You can call or WhatsApp us at +92 324 1282633, or email info.arxolontech@gmail.com. We are in Model Town, Lahore and work online with clients across Pakistan.",
      location:
        "Arxolon Technologies is in Model Town, Lahore, Pakistan. Besides Lahore, we also work online with clients across Pakistan and abroad — meetings happen on WhatsApp.",
      seo:
        "Every website includes basic on-page SEO setup — page titles, descriptions, headings and a sitemap — so Google can index your pages. For more traffic, service pages, blog content and regular social posts help, and we guide you on that too.",
      website:
        "We build fast, mobile-friendly business websites — company profiles, service pages, online stores or custom web apps. Every website includes a WhatsApp button, contact form and basic SEO setup so visitors can reach you directly.",
      app:
        "We build mobile apps for both Android and iOS, with clean design and secure login. We also help publish on the Play Store and App Store. If you have many repeat customers an app is worthwhile, otherwise a website is better first — we will guide you honestly.",
      logo:
        "We provide multiple original logo concepts, then refine the one you like. Final files include transparent PNG, print-ready and editable vector files (AI, SVG, PDF) that you own. A business card and social media kit can be added too.",
      video:
        "We edit Instagram Reels, TikTok shorts, promotional ads and YouTube videos — with subtitles, smooth transitions and clean audio. Send us your raw clips and we will return videos ready to post. Monthly packages are available too.",
      ecommerce:
        "We build online stores for fashion and retail brands on Shopify or WooCommerce — product catalogue, size/colour options, fast checkout and Cash on Delivery. Managing orders is kept simple too.",
      social:
        "We do both sides of social media: account management (monthly calendar, regular posts, captions) and paid marketing (Facebook, Instagram and TikTok ads that bring WhatsApp enquiries). Weekly reporting shows you where your money is going.",
      graphic:
        "Our graphic design covers social media posts, flyers, brochures, ad banners, packaging and company profiles — consistent with your brand colours. You get print-ready, high-resolution files.",
      services:
        "Arxolon Technologies offers 9 services: Website Development, Web Design, Social Media Marketing, Social Media Account Management, Mobile App Development, Graphic Design, Video Editing, E-Commerce Fashion & Retail Store, and Logos & Brand Identity. Which service would you like details on?",
      start:
        "Getting started is very easy: send your requirement on WhatsApp. We first understand your needs, then give a clear quote and timeline. Work happens in milestones so you can see progress at every step.",
      thanks:
        "Thank you! If you have anything else to ask, type it here, or talk to us directly on WhatsApp — we will be happy to guide you.",
      fallback:
        "Understood. For a better answer on this, please talk directly to our team on WhatsApp, or choose one of the buttons below — services, price, time or contact. I am here to help.",
    },
  },
  ur: {
    selectLanguage: "Zubaan Chunein / Select Language",
    openLabel: "Let's Chat",
    closeLabel: "Band Karein",
    headerSub: "Online · jawab foran milta hai",
    typing: "Likh raha hai…",
    placeholder: "Apna sawal likhein…",
    sendLabel: "Message bhejein",
    closeChat: "Chat band karein",
    waBtn: "WhatsApp Par Baat Karein",
    waAria: "WhatsApp par chat karein",
    quick: [
      "Services kya hain?",
      "Price kitni hogi?",
      "Time kitna lagega?",
      "Portfolio dikhao",
      "Contact",
    ],
    welcome:
      "Assalam o Alaikum! Main Arxolon Technologies ka assistant hoon. Website, social media, logo ya video — jo poochna hai likh dein, ya button dabayein.",
    linkLabels: {
      services: "Services Dekhein",
      allServices: "Saari Services Dekhein",
      seo: "SEO Tips Parhein",
      website: "Website Development Details",
      app: "Mobile App Details",
      logo: "Logo & Branding Details",
      video: "Video Editing Details",
      ecommerce: "E-Commerce Store Details",
      social: "Social Media Marketing Details",
      graphic: "Graphic Design Details",
    },
    waTopics: {
      price: "Mujhe apne project ki price quote chahiye. Meri requirement ye hai:",
      time: "Mujhe apne project ki timeline janni hai.",
      portfolio: "Mujhe aap ka portfolio / sample work dekhna hai.",
      contact: "Mujhe Arxolon Technologies se baat karni hai.",
      location: "Main aap ki location / meeting ke baare mein poochna chahta hoon.",
      seo: "Mujhe apni website ki SEO ke baare mein baat karni hai.",
      website: "Mujhe apne business ke liye website banwani hai.",
      app: "Mujhe mobile app banwana hai.",
      logo: "Mujhe logo / brand identity banwani hai.",
      video: "Mujhe video editing karwani hai.",
      ecommerce: "Mujhe online store banwana hai.",
      social: "Mujhe social media marketing / management chahiye.",
      graphic: "Mujhe graphic design ka kaam karwana hai.",
      services: "Mujhe aap ki services ke baare mein maloomat chahiye.",
      start: "Main apna project shuru karna chahta hoon. Meri requirement ye hai:",
      thanks: "",
      fallback: (raw) => `Mera sawal ye hai: ${raw}`,
    },
    answers: {
      greeting:
        "Wa Alaikum Assalam! Main Arxolon Technologies ka assistant hoon. Aap website, social media, logo, video ya app ke baare mein kuch bhi pooch sakte hain — ya neeche diye buttons dabayein.",
      price:
        "Price project dekh kar quote ki jati hai, kyun ke har business ki zaroorat alag hoti hai — masalan 5 page ki website aur online store ki price ek jaisi nahi hoti. Aap WhatsApp par hum se contact karke apni requirement bhej dein, hum saaf aur final quote dein ge, koi hidden charges nahi honge.",
      time:
        "Time project par depend karta hai. Aam business website aam tor par 1 se 3 hafton mein tayyar ho jati hai jab content ready ho. Logo aur design ka kaam kuch dinon mein ho jata hai, aur social media management monthly chalta hai. Apna project bataein, hum clear timeline dein ge.",
      portfolio:
        "Hamara kaam homepage ke Creative Showcase mein dekha ja sakta hai, aur har service ke page par us ki tafseel bhi hai. Agar aap apni industry jaisa specific sample dekhna chahte hain to WhatsApp par message karein, hum relevant kaam bhej dein ge.",
      contact:
        "Aap hum se call ya WhatsApp par +92 324 1282633 par rabta kar sakte hain, ya email karein info.arxolontech@gmail.com par. Hum Model Town, Lahore mein hain aur poore Pakistan ke clients ke saath online kaam karte hain.",
      location:
        "Arxolon Technologies Model Town, Lahore, Pakistan mein hai. Hum Lahore ke ilawa poore Pakistan aur bahir ke clients ke saath bhi online kaam karte hain — meetings WhatsApp par ho jati hain.",
      seo:
        "Har website ke saath hum basic on-page SEO setup karte hain — page titles, descriptions, headings aur sitemap — taake Google aap ke pages index kar sake. Zyada traffic ke liye service pages, blog content aur regular social posts madad karte hain, jis mein hum guide bhi karte hain.",
      website:
        "Hum fast, mobile-friendly business websites banate hain — company profile, service pages, online store ya custom web app. Har website mein WhatsApp button, contact form aur basic SEO setup shamil hota hai taake visitors seedha aap se rabta kar saken.",
      app:
        "Hum Android aur iOS dono ke liye mobile apps banate hain, saaf design aur secure login ke saath. Play Store aur App Store par publish karne mein bhi madad karte hain. Agar aap ke repeat customers zyada hain to app faidemand hai, warna pehle website behtar rehti hai — hum honestly guide karein ge.",
      logo:
        "Hum logo ke multiple original concepts dete hain, phir aap ki pasand ko refine karte hain. Final files mein transparent PNG, print-ready aur editable vector files (AI, SVG, PDF) milte hain jo aap ki malkiyat hote hain. Business card aur social media kit bhi add ho sakta hai.",
      video:
        "Hum Instagram Reels, TikTok shorts, promotional ads aur YouTube videos edit karte hain — subtitles, smooth transitions aur saaf audio ke saath. Aap raw clips bhej dein, hum post karne ke liye tayyar video dein ge. Monthly packages bhi hain.",
      ecommerce:
        "Hum fashion aur retail brands ke liye online stores banate hain Shopify ya WooCommerce par — product catalogue, size/colour options, fast checkout aur Cash on Delivery ke saath. Order manage karna bhi asaan rakha jata hai.",
      social:
        "Hum social media ki dono cheezein karte hain: account management (monthly calendar, regular posts, captions) aur paid marketing (Facebook, Instagram, TikTok ads jo WhatsApp enquiries layen). Weekly reporting se aap ko pata rehta hai paisa kahan ja raha hai.",
      graphic:
        "Hum graphic design mein social media posts, flyers, brochures, ad banners, packaging aur company profiles banate hain — aap ke brand colours ke saath consistent. Print-ready aur high-resolution files milti hain.",
      services:
        "Arxolon Technologies ki 9 services hain: Website Development, Web Design, Social Media Marketing, Social Media Account Management, Mobile App Development, Graphic Design, Video Editing, E-Commerce Fashion & Retail Store, aur Logos & Brand Identity. Kis service ki tafseel chahiye?",
      start:
        "Shuru karna bohat asaan hai: WhatsApp par apni requirement bhej dein. Hum pehle aap ki zaroorat samjhein ge, phir saaf quote aur timeline dein ge. Kaam milestones mein hota hai taake aap har step par progress dekh saken.",
      thanks:
        "Bohat shukriya! Agar aur kuch poochna ho to yahin likh dein, ya seedha WhatsApp par baat kar lein — hum khushi se guide karein ge.",
      fallback:
        "Samajh gaya. Is baare mein behtar jawab ke liye aap WhatsApp par humari team se seedha baat kar lein, ya neeche diye buttons mein se koi chun lein — services, price, time ya contact. Main yahin hoon madad ke liye.",
    },
  },
  pa: {
    selectLanguage: "Boli Chuno / Select Language",
    openLabel: "Let's Chat",
    closeLabel: "Band Karo",
    headerSub: "Online · jawab foran milda hai",
    typing: "Likh reha hai…",
    placeholder: "Apna sawal likho…",
    sendLabel: "Message bhejo",
    closeChat: "Chat band karo",
    waBtn: "WhatsApp Te Gall Karo",
    waAria: "WhatsApp te chat karo",
    quick: [
      "Services ki ki ne?",
      "Price kinni hovegi?",
      "Time kinna lagega?",
      "Portfolio vikhao",
      "Contact",
    ],
    welcome:
      "Assalam o Alaikum! Main Arxolon Technologies da assistant haan. Website, social media, logo ya video — jo puchna hai likh deyo, ya button dabao.",
    linkLabels: {
      services: "Services Vekho",
      allServices: "Saariyan Services Vekho",
      seo: "SEO Tips Parho",
      website: "Website Development Details",
      app: "Mobile App Details",
      logo: "Logo & Branding Details",
      video: "Video Editing Details",
      ecommerce: "E-Commerce Store Details",
      social: "Social Media Marketing Details",
      graphic: "Graphic Design Details",
    },
    waTopics: {
      price: "Mainu apne project di price quote chahidi hai. Meri requirement eh hai:",
      time: "Mainu apne project di timeline janni hai.",
      portfolio: "Mainu tuhada portfolio / sample work vekhna hai.",
      contact: "Mainu Arxolon Technologies naal gall karni hai.",
      location: "Main tuhadi location / meeting bare puchna chaunda haan.",
      seo: "Mainu apni website di SEO bare gall karni hai.",
      website: "Mainu apne business layi website banwani hai.",
      app: "Mainu mobile app banwana hai.",
      logo: "Mainu logo / brand identity banwani hai.",
      video: "Mainu video editing karwani hai.",
      ecommerce: "Mainu online store banwana hai.",
      social: "Mainu social media marketing / management chahidi hai.",
      graphic: "Mainu graphic design da kaam karwana hai.",
      services: "Mainu tuhadiyan services bare maloomat chahidi hai.",
      start: "Main apna project shuru karna chaunda haan. Meri requirement eh hai:",
      thanks: "",
      fallback: (raw) => `Mera sawal eh hai: ${raw}`,
    },
    answers: {
      greeting:
        "Wa Alaikum Assalam! Main Arxolon Technologies da assistant haan. Tusi website, social media, logo, video ya app bare kujh vi puch sakde ho — ya thalle ditte button dabao.",
      price:
        "Price project vekh ke quote kiti jandi hai, kyunke har business di lor alag hundi hai — maslan 5 page di website te online store di price ik jaisi nahi hundi. Tusi WhatsApp te saade naal contact karke apni requirement bhej deyo, asi saaf te final quote devange, koi hidden charges nahi honge.",
      time:
        "Time project te depend karda hai. Aam business website aam tor te 1 ton 3 hafteyan vich tayyar ho jandi hai jad content ready hove. Logo te design da kaam kujh dinaan vich ho janda hai, te social media management monthly chalda hai. Apna project daso, asi clear timeline devange.",
      portfolio:
        "Saada kaam homepage de Creative Showcase vich vekhya ja sakda hai, te har service de page te us di tafseel vi hai. Je tusi apni industry jaisa specific sample vekhna chaunde ho taan WhatsApp te message karo, asi relevant kaam bhej devange.",
      contact:
        "Tusi saade naal call ya WhatsApp te +92 324 1282633 te rabta kar sakde ho, ya email karo info.arxolontech@gmail.com te. Asi Model Town, Lahore vich haan te poore Pakistan de clients naal online kaam karde haan.",
      location:
        "Arxolon Technologies Model Town, Lahore, Pakistan vich hai. Asi Lahore ton ilawa poore Pakistan te bahar de clients naal vi online kaam karde haan — meetings WhatsApp te ho jandiyan ne.",
      seo:
        "Har website naal asi basic on-page SEO setup karde haan — page titles, descriptions, headings te sitemap — taake Google tuhade pages index kar sake. Zyada traffic layi service pages, blog content te regular social posts madad karde ne, jis vich asi guide vi karde haan.",
      website:
        "Asi fast, mobile-friendly business websites banande haan — company profile, service pages, online store ya custom web app. Har website vich WhatsApp button, contact form te basic SEO setup shamil hunda hai taake visitors seedha tuhade naal rabta kar sakan.",
      app:
        "Asi Android te iOS dono layi mobile apps banande haan, saaf design te secure login naal. Play Store te App Store te publish karan vich vi madad karde haan. Je tuhade repeat customers zyada ne taan app faidemand hai, warna pehlan website behtar rehndi hai — asi honestly guide karange.",
      logo:
        "Asi logo de multiple original concepts dinde haan, phir tuhadi pasand nu refine karde haan. Final files vich transparent PNG, print-ready te editable vector files (AI, SVG, PDF) milde ne jo tuhadi malkiyat hunde ne. Business card te social media kit vi add ho sakda hai.",
      video:
        "Asi Instagram Reels, TikTok shorts, promotional ads te YouTube videos edit karde haan — subtitles, smooth transitions te saaf audio naal. Tusi raw clips bhej deyo, asi post karan layi tayyar video devange. Monthly packages vi ne.",
      ecommerce:
        "Asi fashion te retail brands layi online stores banande haan Shopify ya WooCommerce te — product catalogue, size/colour options, fast checkout te Cash on Delivery naal. Order manage karna vi asaan rakheya janda hai.",
      social:
        "Asi social media diyan dono cheezan karde haan: account management (monthly calendar, regular posts, captions) te paid marketing (Facebook, Instagram, TikTok ads jo WhatsApp enquiries lainde ne). Weekly reporting naal tuhanu pata rehnda hai paisa kithe ja reha hai.",
      graphic:
        "Asi graphic design vich social media posts, flyers, brochures, ad banners, packaging te company profiles banande haan — tuhade brand colours naal consistent. Print-ready te high-resolution files mildiyan ne.",
      services:
        "Arxolon Technologies diyan 9 services ne: Website Development, Web Design, Social Media Marketing, Social Media Account Management, Mobile App Development, Graphic Design, Video Editing, E-Commerce Fashion & Retail Store, te Logos & Brand Identity. Kis service di tafseel chahidi hai?",
      start:
        "Shuru karna bohat asaan hai: WhatsApp te apni requirement bhej deyo. Asi pehlan tuhadi lor samjhange, phir saaf quote te timeline devange. Kaam milestones vich hunda hai taake tusi har step te progress vekh sako.",
      thanks:
        "Bohat shukriya! Je hor kujh puchna hove taan ethe likh deyo, ya seedha WhatsApp te gall kar lo — asi khushi naal guide karange.",
      fallback:
        "Samajh gaya. Is bare behtar jawab layi tusi WhatsApp te saadi team naal seedha gall kar lo, ya thalle ditte buttonan vicho koi chun lo — services, price, time ya contact. Main ethe hi haan madad layi.",
    },
  },
  es: {
    selectLanguage: "Seleccionar idioma",
    openLabel: "Let's Chat",
    closeLabel: "Cerrar",
    headerSub: "En línea · responde al instante",
    typing: "Escribiendo…",
    placeholder: "Escribe tu pregunta…",
    sendLabel: "Enviar mensaje",
    closeChat: "Cerrar chat",
    waBtn: "Chatear por WhatsApp",
    waAria: "Chatear por WhatsApp",
    quick: ["¿Qué servicios ofrecen?","¿Cuánto cuesta?","¿Cuánto tiempo tomará?","Ver portafolio","Contacto"],
    welcome: "¡Hola! Soy el asistente de Arxolon Technologies. Pregúntame sobre sitios web, redes sociales, logotipos o videos, o toca un botón abajo.",
    linkLabels: { services:"Ver servicios", allServices:"Ver todos los servicios", seo:"Leer consejos de SEO", website:"Detalles de desarrollo web", app:"Detalles de la app móvil", logo:"Detalles de logo y marca", video:"Detalles de edición de video", ecommerce:"Detalles de la tienda en línea", social:"Detalles de marketing en redes sociales", graphic:"Detalles de diseño gráfico" },
    waTopics: { price:"Necesito una cotización para mi proyecto. Mi requisito es:", time:"Quiero saber el plazo de mi proyecto.", portfolio:"Quiero ver su portafolio / trabajos de ejemplo.", contact:"Quiero hablar con Arxolon Technologies.", location:"Quiero preguntar sobre su ubicación / una reunión.", seo:"Quiero hablar sobre el SEO de mi sitio web.", website:"Quiero un sitio web para mi negocio.", app:"Quiero desarrollar una aplicación móvil.", logo:"Quiero diseñar un logotipo / identidad de marca.", video:"Necesito servicios de edición de video.", ecommerce:"Quiero una tienda en línea.", social:"Necesito marketing / gestión de redes sociales.", graphic:"Necesito trabajo de diseño gráfico.", services:"Necesito información sobre sus servicios.", start:"Quiero empezar mi proyecto. Mi requisito es:", thanks:"", fallback:(raw)=>`Mi pregunta es: ${raw}` },
    answers: {
      greeting:"¡Hola! Soy el asistente de Arxolon Technologies. Puedes preguntarme sobre sitios web, redes sociales, logotipos, videos o aplicaciones, o tocar uno de los botones de abajo.",
      price:"Cotizamos el precio después de revisar tu proyecto, porque cada negocio tiene necesidades diferentes; por ejemplo, un sitio web de 5 páginas y una tienda en línea no cuestan lo mismo. Por favor contáctanos por WhatsApp con tu requisito y te daremos una cotización clara y final, sin cargos ocultos.",
      time:"El plazo depende del proyecto. Un sitio web empresarial típico suele estar listo en 1 a 3 semanas una vez que el contenido está listo. El trabajo de logotipo y diseño toma unos días, y la gestión de redes sociales es mensual. Cuéntanos tu proyecto y te daremos un plazo claro.",
      portfolio:"Puedes ver nuestro trabajo en el Creative Showcase de la página de inicio, y cada página de servicio también tiene sus detalles. Si quieres una muestra específica de tu sector, escríbenos por WhatsApp y te enviaremos trabajos relevantes.",
      contact:"Puedes contactarnos por WhatsApp al +92 324 1282633, o por correo a info.arxolontech@gmail.com. Estamos en Model Town, Lahore, y trabajamos en línea con clientes en todo Pakistán.",
      location:"Arxolon Technologies está en Model Town, Lahore, Pakistán. Además de Lahore, trabajamos en línea con clientes en todo Pakistán y en el extranjero; las reuniones se hacen por WhatsApp.",
      seo:"Cada sitio web incluye una configuración básica de SEO en la página — títulos, descripciones, encabezados y un mapa del sitio — para que Google pueda indexar tus páginas. Para más tráfico ayudan las páginas de servicios, el contenido del blog y las publicaciones regulares en redes sociales, y también te guiamos en eso.",
      website:"Creamos sitios web empresariales rápidos y adaptados a móviles: perfiles de empresa, páginas de servicios, tiendas en línea o aplicaciones web personalizadas. Cada sitio incluye botón de WhatsApp, formulario de contacto y SEO básico para que los visitantes te contacten directamente.",
      app:"Desarrollamos aplicaciones móviles para Android e iOS, con diseño limpio e inicio de sesión seguro. También ayudamos a publicar en Play Store y App Store. Si tienes muchos clientes habituales, una app vale la pena; si no, primero es mejor un sitio web. Te guiaremos con honestidad.",
      logo:"Ofrecemos varios conceptos originales de logotipo y luego refinamos el que te guste. Los archivos finales incluyen PNG transparente, archivos listos para imprimir y vectoriales editables (AI, SVG, PDF) que son de tu propiedad. También se puede añadir tarjeta de presentación y kit para redes sociales.",
      video:"Editamos Reels de Instagram, cortos de TikTok, anuncios promocionales y videos de YouTube, con subtítulos, transiciones suaves y audio limpio. Envíanos tus clips y te devolveremos videos listos para publicar. También hay paquetes mensuales.",
      ecommerce:"Creamos tiendas en línea para marcas de moda y comercio minorista en Shopify o WooCommerce: catálogo de productos, opciones de talla/color, pago rápido y pago contra entrega. Gestionar pedidos también es sencillo.",
      social:"Hacemos ambas cosas en redes sociales: gestión de cuentas (calendario mensual, publicaciones regulares, textos) y marketing pagado (anuncios de Facebook, Instagram y TikTok que traen consultas por WhatsApp). Los informes semanales muestran a dónde va tu dinero.",
      graphic:"Nuestro diseño gráfico cubre publicaciones para redes sociales, folletos, volantes, banners publicitarios, empaques y perfiles de empresa, en línea con los colores de tu marca. Recibes archivos de alta resolución listos para imprimir.",
      services:"Arxolon Technologies ofrece 9 servicios: Desarrollo Web, Diseño Web, Marketing en Redes Sociales, Gestión de Cuentas de Redes Sociales, Desarrollo de Aplicaciones Móviles, Diseño Gráfico, Edición de Video, Tienda E-Commerce de Moda y Retail, y Logotipos e Identidad de Marca. ¿De qué servicio quieres detalles?",
      start:"Empezar es muy fácil: envía tu requisito por WhatsApp. Primero entendemos tus necesidades y luego te damos una cotización y un plazo claros. El trabajo se hace por etapas para que veas el progreso en cada paso.",
      thanks:"¡Gracias! Si tienes algo más que preguntar, escríbelo aquí o habla directamente con nosotros por WhatsApp; estaremos encantados de guiarte.",
      fallback:"Entendido. Para una mejor respuesta, habla directamente con nuestro equipo por WhatsApp o elige uno de los botones de abajo: servicios, precio, tiempo o contacto. Estoy aquí para ayudarte.",
    },
  },
  ar: {
    selectLanguage: "اختر اللغة",
    openLabel: "Let's Chat",
    closeLabel: "إغلاق",
    headerSub: "متصل · يرد فوراً",
    typing: "يكتب…",
    placeholder: "اكتب سؤالك…",
    sendLabel: "إرسال الرسالة",
    closeChat: "إغلاق المحادثة",
    waBtn: "الدردشة عبر واتساب",
    waAria: "الدردشة عبر واتساب",
    quick: ["ما الخدمات التي تقدمونها؟","كم التكلفة؟","كم سيستغرق الوقت؟","عرض الأعمال","تواصل معنا"],
    welcome: "مرحباً! أنا مساعد Arxolon Technologies. اسألني عن المواقع الإلكترونية أو وسائل التواصل الاجتماعي أو الشعارات أو الفيديو، أو اضغط زراً بالأسفل.",
    linkLabels: { services:"عرض الخدمات", allServices:"عرض جميع الخدمات", seo:"قراءة نصائح SEO", website:"تفاصيل تطوير المواقع", app:"تفاصيل تطبيق الجوال", logo:"تفاصيل الشعار والهوية", video:"تفاصيل تحرير الفيديو", ecommerce:"تفاصيل المتجر الإلكتروني", social:"تفاصيل التسويق عبر التواصل الاجتماعي", graphic:"تفاصيل التصميم الجرافيكي" },
    waTopics: { price:"أحتاج إلى عرض سعر لمشروعي. متطلباتي هي:", time:"أريد معرفة الجدول الزمني لمشروعي.", portfolio:"أريد رؤية أعمالكم / نماذج من أعمالكم.", contact:"أريد التحدث مع Arxolon Technologies.", location:"أريد السؤال عن موقعكم / اجتماع.", seo:"أريد مناقشة SEO لموقعي.", website:"أريد موقعاً إلكترونياً لعملي.", app:"أريد تطوير تطبيق جوال.", logo:"أريد تصميم شعار / هوية علامة تجارية.", video:"أحتاج إلى خدمات تحرير فيديو.", ecommerce:"أريد متجراً إلكترونياً.", social:"أحتاج إلى تسويق / إدارة وسائل التواصل الاجتماعي.", graphic:"أحتاج إلى عمل تصميم جرافيكي.", services:"أحتاج إلى معلومات عن خدماتكم.", start:"أريد بدء مشروعي. متطلباتي هي:", thanks:"", fallback:(raw)=>`سؤالي هو: ${raw}` },
    answers: {
      greeting:"مرحباً! أنا مساعد Arxolon Technologies. يمكنك سؤالي عن المواقع أو التواصل الاجتماعي أو الشعارات أو الفيديو أو التطبيقات، أو اضغط أحد الأزرار بالأسفل.",
      price:"نحدد السعر بعد مراجعة مشروعك، لأن احتياجات كل عمل مختلفة؛ فمثلاً موقع من 5 صفحات ومتجر إلكتروني لا يكلفان نفس المبلغ. يرجى التواصل معنا عبر واتساب مع متطلباتك وسنعطيك عرض سعر واضحاً ونهائياً دون رسوم خفية.",
      time:"يعتمد الجدول الزمني على المشروع. عادةً يكون موقع العمل جاهزاً خلال أسبوع إلى 3 أسابيع بعد جاهزية المحتوى. عمل الشعار والتصميم يستغرق بضعة أيام، وإدارة التواصل الاجتماعي شهرية. أخبرنا عن مشروعك وسنعطيك جدولاً واضحاً.",
      portfolio:"يمكنك رؤية أعمالنا في Creative Showcase بالصفحة الرئيسية، وكل صفحة خدمة تحتوي تفاصيلها أيضاً. إذا أردت نموذجاً محدداً من مجالك، راسلنا عبر واتساب وسنرسل أعمالاً ذات صلة.",
      contact:"يمكنك التواصل معنا عبر واتساب على ‎+92 324 1282633‎، أو بالبريد info.arxolontech@gmail.com. نحن في Model Town، لاهور، ونعمل عبر الإنترنت مع عملاء في جميع أنحاء باكستان.",
      location:"تقع Arxolon Technologies في Model Town، لاهور، باكستان. إلى جانب لاهور، نعمل عبر الإنترنت مع عملاء في باكستان والخارج، وتتم الاجتماعات عبر واتساب.",
      seo:"يتضمن كل موقع إعداد SEO أساسي داخل الصفحة — العناوين والأوصاف والعناوين الفرعية وخريطة الموقع — حتى يتمكن Google من فهرسة صفحاتك. لمزيد من الزيارات تساعد صفحات الخدمات ومحتوى المدونة ومنشورات التواصل المنتظمة، ونرشدك في ذلك أيضاً.",
      website:"نبني مواقع أعمال سريعة ومتوافقة مع الجوال: ملفات شركات وصفحات خدمات ومتاجر إلكترونية أو تطبيقات ويب مخصصة. يتضمن كل موقع زر واتساب ونموذج تواصل وSEO أساسي حتى يتواصل الزوار معك مباشرة.",
      app:"نطور تطبيقات جوال لنظامي Android وiOS بتصميم نظيف وتسجيل دخول آمن. ونساعد أيضاً في النشر على Play Store وApp Store. إذا كان لديك عملاء متكررون كثيرون فالتطبيق مفيد، وإلا فالموقع أولاً أفضل — سنرشدك بصدق.",
      logo:"نقدم عدة مفاهيم أصلية للشعار ثم نطور المفهوم الذي يعجبك. تشمل الملفات النهائية PNG شفافاً وملفات جاهزة للطباعة وملفات متجهية قابلة للتحرير (AI, SVG, PDF) تكون ملكك. ويمكن إضافة بطاقة عمل وحزمة تواصل اجتماعي.",
      video:"نحرر Reels إنستغرام وفيديوهات TikTok القصيرة والإعلانات الترويجية وفيديوهات YouTube، مع ترجمة وانتقالات سلسة وصوت نظيف. أرسل مقاطعك وسنعيد فيديوهات جاهزة للنشر. وتتوفر باقات شهرية أيضاً.",
      ecommerce:"نبني متاجر إلكترونية لعلامات الأزياء والتجزئة على Shopify أو WooCommerce: كتالوج منتجات وخيارات مقاس/لون ودفع سريع ودفع عند الاستلام. وإدارة الطلبات سهلة أيضاً.",
      social:"نقوم بجانبي التواصل الاجتماعي: إدارة الحسابات (تقويم شهري ومنشورات منتظمة ونصوص) والتسويق المدفوع (إعلانات Facebook وInstagram وTikTok التي تجلب استفسارات واتساب). وتوضح التقارير الأسبوعية أين يذهب مالك.",
      graphic:"يشمل تصميمنا الجرافيكي منشورات التواصل الاجتماعي والمنشورات والكتيبات وبنرات الإعلانات والتغليف وملفات الشركات، بما يتوافق مع ألوان علامتك. تحصل على ملفات عالية الدقة جاهزة للطباعة.",
      services:"تقدم Arxolon Technologies تسع خدمات: تطوير المواقع، تصميم الويب، التسويق عبر التواصل الاجتماعي، إدارة حسابات التواصل الاجتماعي، تطوير تطبيقات الجوال، التصميم الجرافيكي، تحرير الفيديو، متجر التجارة الإلكترونية للأزياء والتجزئة، والشعارات وهوية العلامة. عن أي خدمة تريد التفاصيل؟",
      start:"البدء سهل جداً: أرسل متطلباتك عبر واتساب. نفهم احتياجاتك أولاً ثم نعطيك عرض سعر وجدولاً واضحين. يتم العمل على مراحل حتى ترى التقدم في كل خطوة.",
      thanks:"شكراً لك! إذا كان لديك سؤال آخر اكتبه هنا أو تحدث معنا مباشرة عبر واتساب — يسعدنا إرشادك.",
      fallback:"فهمت. للحصول على إجابة أفضل، تحدث مباشرة مع فريقنا عبر واتساب أو اختر أحد الأزرار بالأسفل: الخدمات أو السعر أو الوقت أو التواصل. أنا هنا لمساعدتك.",
    },
  },
};

// Keyword matching: English + Roman Urdu + Roman Punjabi, same in every language.
function detect(raw) {
  const q = raw.toLowerCase();
  const has = (...words) => words.some((w) => q.includes(w));

  if (has("salam", "assalam", "hello", "hi ", "hey", "hola", "مرحبا", "مرحباً", "السلام") || q.trim() === "hi")
    return { key: "greeting" };

  if (
    has(
      "price", "cost", "how much", "kitne", "kitna paisa", "kitni", "kinni", "kinna",
      "charges", "rate", "budget", "qemat", "mehnga", "sasta", "package", "precio", "cuesta", "costo", "سعر", "تكلفة", "كم"
    )
  )
    return { key: "price" };

  if (
    has(
      "time", "how long", "kitna time", "kitne din", "kinna time", "duration",
      "kab tak", "kadon", "jaldi", "deadline", "days", "weeks", "hafte", "tiempo", "cuánto tiempo", "وقت", "متى"
    )
  )
    return { key: "time" };

  if (has("portfolio", "work", "kaam dikhao", "kaam vikhao", "dikhao", "vikhao", "sample", "previous", "examples", "showcase", "show", "portafolio", "أعمال", "معرض"))
    return { key: "portfolio", link: { to: "/services", labelKey: "services" } };

  if (has("contact", "call", "phone", "number", "whatsapp", "email", "rabta", "baat karni", "gall karni", "contacto", "تواصل", "اتصال"))
    return { key: "contact" };

  if (has("location", "address", "kahan", "kithe", "lahore", "office", "pakistan", "ubicación", "dirección", "عنوان"))
    return { key: "location" };

  if (has("seo", "google", "traffic", "rank"))
    return { key: "seo", link: { to: "/blog", labelKey: "seo" } };

  if (has("website", "web site", "site ban", "landing", "sitio web", "página web", "موقع"))
    return { key: "website", link: { to: "/services/website-development", labelKey: "website" } };

  if (has("app", "android", "ios", "iphone", "mobile app", "aplicación", "تطبيق"))
    return { key: "app", link: { to: "/services/mobile-app-development", labelKey: "app" } };

  if (has("logo", "brand", "identity", "logotipo", "marca", "شعار", "هوية"))
    return { key: "logo", link: { to: "/services/logos-brand-identity", labelKey: "logo" } };

  if (has("video", "reel", "tiktok", "edit", "youtube", "فيديو"))
    return { key: "video", link: { to: "/services/video-editing", labelKey: "video" } };

  if (has("ecommerce", "e-commerce", "online store", "shopify", "woocommerce", "store", "shop", "tienda", "متجر"))
    return { key: "ecommerce", link: { to: "/services/ecommerce-fashion-retail", labelKey: "ecommerce" } };

  if (has("social", "instagram", "facebook", "marketing", "ads", "post", "redes", "تواصل اجتماعي", "تسويق"))
    return { key: "social", link: { to: "/services/social-media-marketing", labelKey: "social" } };

  if (has("graphic", "design", "flyer", "brochure", "poster", "packaging", "diseño", "تصميم"))
    return { key: "graphic", link: { to: "/services/graphic-design", labelKey: "graphic" } };

  if (has("service", "kya karte", "ki karde", "kya kya", "ki ki", "offer", "kaam kya", "servicios", "خدمات"))
    return { key: "services", link: { to: "/services", labelKey: "allServices" } };

  if (has("start", "shuru", "order", "book", "hire", "kaise", "kiven", "how to", "empezar", "بدء", "أبدأ"))
    return { key: "start" };

  if (has("shukriya", "thank", "thanks", "acha", "theek hai", "theek hai ji", "ok", "gracias", "شكرا", "شكراً"))
    return { key: "thanks" };

  return { key: "fallback" };
}

function answer(raw, lang) {
  const s = STR[lang];
  const d = detect(raw);
  const topic =
    d.key === "fallback" ? s.waTopics.fallback(raw) : s.waTopics[d.key];
  return {
    text: s.answers[d.key],
    link: d.link ? { to: d.link.to, label: s.linkLabels[d.link.labelKey] } : undefined,
    wa: d.key === "greeting" ? undefined : waLink(topic),
  };
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState("en"); // default English
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState([{ from: "bot", text: STR.en.welcome }]);
  const scrollRef = useRef(null);
  const s = STR[lang];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

  const changeLang = (id) => {
    if (id === lang) return;
    setLang(id);
    // Reset conversation in the newly selected language.
    setMessages([{ from: "bot", text: STR[id].welcome }]);
    setInput("");
  };

  const send = (rawText) => {
    const text = (rawText ?? input).trim();
    if (!text || typing) return;
    setMessages((m) => [...m, { from: "user", text }]);
    setInput("");
    setTyping(true);
    const reply = answer(text, lang);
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
          dir={lang === "ar" ? "rtl" : "ltr"}
          aria-label="Arxolon Technologies chat assistant"
        >
          <div className="bg-gradient-to-r from-[#051836] to-[#0B428A] text-white p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-full bg-sky-400/20 border border-sky-300/40 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-sky-300" />
                </span>
                <div>
                  <p className="font-extrabold text-sm leading-tight">Arxolon Assistant</p>
                  <p className="text-[11px] text-sky-200">{s.headerSub}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={s.closeChat}
                className="p-1.5 rounded-full hover:bg-white/15 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold text-sky-200 mr-0.5">{s.selectLanguage}:</span>
              {LANGS.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => changeLang(l.id)}
                  aria-pressed={lang === l.id}
                  className={
                    lang === l.id
                      ? "px-2.5 py-1 rounded-full bg-white text-[#0B428A] text-[11px] font-extrabold transition"
                      : "px-2.5 py-1 rounded-full bg-white/15 text-white text-[11px] font-bold hover:bg-white/30 transition"
                  }
                >
                  {l.label}
                </button>
              ))}
            </div>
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
                    {(msg.link || msg.wa) && (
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
                            <MessageCircle className="w-3 h-3" /> {s.waBtn}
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
                  {s.typing}
                </p>
              </div>
            )}
          </div>

          <div className="px-3 pt-2 pb-1 flex flex-wrap gap-1.5 bg-white">
            {s.quick.map((q) => (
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
              placeholder={s.placeholder}
              aria-label={s.placeholder}
              className="flex-grow min-w-0 px-3.5 py-2.5 rounded-full border border-blue-200 text-sm focus:outline-none focus:border-[#0B5ED7]"
            />
            <button
              type="submit"
              aria-label={s.sendLabel}
              className="w-10 h-10 shrink-0 rounded-full bg-[#0B5ED7] hover:bg-[#082A5E] text-white flex items-center justify-center transition"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      <div className="flex items-center gap-2.5">
        <a
          href={waLink("I need help.")}
          target="_blank"
          rel="noreferrer"
          aria-label={s.waAria}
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
          aria-label={open ? s.closeChat : s.openLabel}
          className="h-12 sm:h-14 pl-4 pr-5 rounded-full bg-[#051836] hover:bg-[#0B428A] text-white flex items-center gap-2 shadow-xl border border-sky-300/40 transition-transform hover:scale-105"
        >
          {open ? <X className="w-5 h-5" /> : <Bot className="w-5 h-5 sm:w-6 sm:h-6 text-sky-300" />}
          <span className="text-xs sm:text-sm font-extrabold whitespace-nowrap">
            {open ? s.closeLabel : s.openLabel}
          </span>
        </button>
      </div>
    </div>
  );
}

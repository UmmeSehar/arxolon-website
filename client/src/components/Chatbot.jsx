import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Bot, X, Send, MessageCircle, Phone, PhoneOff } from "lucide-react";

// Arxolon Technologies — free smart FAQ chatbot (no paid API, all in code)
// Only two languages: English (starting/default) and Urdu.
// No language list is shown; the agent auto-detects English vs Urdu
// (including Roman Urdu and garbled recognition) and replies by voice
// in the same language.
// Price rule: never quote a price — always direct to WhatsApp contact.

const WA = "https://wa.me/923241282633";

const LANGS = [
  { id: "en", label: "English" },
  { id: "ur", label: "Urdu" },
];

// Voice call mode: free browser speech recognition + speech synthesis (no paid API).
const VOICE_LOCALE = {
  en: "en-US",
  ur: "ur-PK",
};
// Recognition in English mode uses en-PK so Pakistani-accented English and
// Roman Urdu words are transcribed closer to how they were spoken.
const RECOGNITION_LOCALE = { en: "en-PK", ur: "ur-PK" };

const CALL_STR = {
  en: {
    call: "Voice call",
    endCall: "End Call",
    listening: "Listening… speak now",
    speaking: "Speaking… speak anytime to interrupt",
    unsupported:
      "Voice call is not supported in this browser. Please use Chrome, or type your question below.",
    denied:
      "Microphone access was blocked. Please allow the microphone, or type your question below.",
  },
  ur: {
    call: "Voice call",
    endCall: "Call Khatam Karein",
    listening: "Sun rahi hoon… boliye",
    speaking: "Bol rahi hoon… beech mein bol sakte hain",
    unsupported:
      "Is browser mein voice call support nahi hai. Chrome use karein, ya neeche apna sawal type karein.",
    denied:
      "Microphone ki permission block ho gayi hai. Microphone allow karein, ya neeche sawal type karein.",
  },
};


// Spoken Urdu: TTS reads Urdu script clearly; Roman Urdu sounds broken.
// Chat text stays Roman Urdu, only the voice uses these Urdu-script versions.
const URDU_SPOKEN = {
  welcome:
    "ہائے! میں آرکسلون ٹیکنالوجیز کی اسسٹنٹ ہوں۔ ویب سائٹ، سوشل میڈیا، لوگو یا ویڈیو، جو پوچھنا ہے بول دیجیے یا لکھ دیجیے۔",
  greeting:
    "ہائے! میں آرکسلون ٹیکنالوجیز کی اسسٹنٹ ہوں۔ آپ ویب سائٹ، سوشل میڈیا، لوگو، ویڈیو یا ایپ کے بارے میں کچھ بھی پوچھ سکتے ہیں، یا نیچے دیے گئے بٹن دبائیے۔",
  price:
    "قیمت پروجیکٹ دیکھ کر بتائی جاتی ہے، کیونکہ ہر کاروبار کی ضرورت الگ ہوتی ہے۔ مثال کے طور پر پانچ صفحات کی ویب سائٹ اور آن لائن اسٹور کی قیمت ایک جیسی نہیں ہوتی۔ آپ واٹس ایپ پر ہم سے رابطہ کر کے اپنی ضرورت بھیج دیجیے، ہم صاف اور آخری قیمت بتا دیں گے، کوئی چھپے ہوئے چارجز نہیں ہوں گے۔",
  time:
    "وقت پروجیکٹ پر منحصر ہے۔ عام کاروباری ویب سائٹ عام طور پر ایک سے تین ہفتوں میں تیار ہو جاتی ہے جب مواد تیار ہو۔ لوگو اور ڈیزائن کا کام کچھ دنوں میں ہو جاتا ہے، اور سوشل میڈیا کی دیکھ بھال ماہانہ چلتی ہے۔ اپنا پروجیکٹ بتائیے، ہم واضح وقت بتا دیں گے۔",
  portfolio:
    "ہمارا کام ہوم پیج کے کری ایٹو شو کیس میں دیکھا جا سکتا ہے، اور ہر سروس کے صفحے پر اس کی تفصیل بھی ہے۔ اگر آپ اپنے شعبے جیسا خاص نمونہ دیکھنا چاہتے ہیں تو واٹس ایپ پر پیغام کیجیے، ہم متعلقہ کام بھیج دیں گے۔",
  contact:
    "آپ ہم سے واٹس ایپ پر رابطہ کر سکتے ہیں۔ ہمارا نمبر ہے: نو دو، تین دو چار، ایک دو آٹھ دو، چھ تین تین۔ یا ای میل کیجیے۔ ہم ماڈل ٹاؤن، لاہور میں ہیں اور پورے پاکستان کے گاہکوں کے ساتھ آن لائن کام کرتے ہیں۔",
  location:
    "آرکسلون ٹیکنالوجیز ماڈل ٹاؤن، لاہور، پاکستان میں ہے۔ ہم لاہور کے علاوہ پورے پاکستان اور باہر کے گاہکوں کے ساتھ بھی آن لائن کام کرتے ہیں۔ ملاقاتیں واٹس ایپ پر ہو جاتی ہیں۔",
  seo:
    "ہر ویب سائٹ کے ساتھ ہم بنیادی ایس ای او سیٹ اپ کرتے ہیں، صفحات کے عنوان، تفصیل، سرخیاں اور سائٹ میپ، تاکہ گوگل آپ کے صفحات کو شامل کر سکے۔ زیادہ ٹریفک کے لیے سروس کے صفحات، بلاگ کا مواد اور باقاعدہ سوشل پوسٹس مدد کرتی ہیں، جس میں ہم رہنمائی بھی کرتے ہیں۔",
  website:
    "ہم تیز اور موبائل کے لیے موزوں کاروباری ویب سائٹس بناتے ہیں۔ کمپنی پروفائل، سروس کے صفحات، آن لائن اسٹور یا خاص ویب ایپ۔ ہر ویب سائٹ میں واٹس ایپ بٹن، رابطہ فارم اور بنیادی ایس ای او شامل ہوتا ہے تاکہ آنے والے سیدھا آپ سے رابطہ کر سکیں۔",
  app:
    "ہم اینڈرائیڈ اور آئی او ایس دونوں کے لیے موبائل ایپس بناتے ہیں، صاف ڈیزائن اور محفوظ لاگ ان کے ساتھ۔ پلے اسٹور اور ایپ اسٹور پر شائع کرنے میں بھی مدد کرتے ہیں۔ اگر آپ کے بار بار آنے والے گاہک زیادہ ہیں تو ایپ فائدہ مند ہے، ورنہ پہلے ویب سائٹ بہتر رہتی ہے۔ ہم ایمانداری سے رہنمائی کریں گے۔",
  logo:
    "ہم لوگو کے کئی اصل نمونے دیتے ہیں، پھر آپ کی پسند کو بہتر بناتے ہیں۔ آخری فائلوں میں شفاف پی این جی، چھپائی کے لیے تیار اور قابلِ ترمیم ویکٹر فائلیں ملتی ہیں جو آپ کی ملکیت ہوتی ہیں۔ کاروباری کارڈ اور سوشل میڈیا کٹ بھی شامل ہو سکتی ہے۔",
  video:
    "ہم انسٹاگرام ریلز، ٹک ٹاک کی مختصر ویڈیوز، تشہیری اشتہارات اور یوٹیوب ویڈیوز ایڈٹ کرتے ہیں، ذیلی عنوانات، ہموار تبدیلیوں اور صاف آواز کے ساتھ۔ آپ اپنی خام کلپس بھیج دیجیے، ہم پوسٹ کرنے کے لیے تیار ویڈیو دے دیں گے۔ ماہانہ پیکجز بھی ہیں۔",
  ecommerce:
    "ہم فیشن اور خوردہ فروشی کے برانڈز کے لیے شاپیفائی یا وو کامرس پر آن لائن اسٹور بناتے ہیں۔ مصنوعات کی فہرست، سائز اور رنگ کے اختیارات، تیز ادائیگی اور کیش آن ڈیلیوری کے ساتھ۔ آرڈر سنبھالنا بھی آسان رکھا جاتا ہے۔",
  social:
    "ہم سوشل میڈیا کی دونوں چیزیں کرتے ہیں۔ اکاؤنٹ کی دیکھ بھال، یعنی ماہانہ کیلنڈر، باقاعدہ پوسٹس اور کیپشنز، اور ادا شدہ مارکیٹنگ، یعنی فیس بک، انسٹاگرام اور ٹک ٹاک کے اشتہارات جو واٹس ایپ پر پوچھ گچھ لائیں۔ ہفتہ وار رپورٹ سے آپ کو پتا رہتا ہے کہ پیسہ کہاں جا رہا ہے۔",
  graphic:
    "ہم گرافک ڈیزائن میں سوشل میڈیا پوسٹس، فلائرز، بروشرز، اشتہاری بینرز، پیکجنگ اور کمپنی پروفائلز بناتے ہیں، آپ کے برانڈ کے رنگوں کے ساتھ ہم آہنگ۔ چھپائی کے لیے تیار اور اعلیٰ معیار کی فائلیں ملتی ہیں۔",
  services:
    "آرکسلون ٹیکنالوجیز کی نو خدمات ہیں: ویب سائٹ ڈیویلپمنٹ، ویب ڈیزائن، سوشل میڈیا مارکیٹنگ، سوشل میڈیا اکاؤنٹ مینجمنٹ، موبائل ایپ ڈیویلپمنٹ، گرافک ڈیزائن، ویڈیو ایڈیٹنگ، ای کامرس فیشن اور ریٹیل اسٹور، اور لوگو اور برانڈ شناخت۔ کس خدمت کی تفصیل چاہیے؟",
  start:
    "شروع کرنا بہت آسان ہے۔ واٹس ایپ پر اپنی ضرورت بھیج دیجیے۔ ہم پہلے آپ کی ضرورت سمجھیں گے، پھر صاف قیمت اور وقت بتائیں گے۔ کام مراحل میں ہوتا ہے تاکہ آپ ہر قدم پر پیش رفت دیکھ سکیں۔",
  thanks:
    "بہت شکریہ! اگر اور کچھ پوچھنا ہو تو یہیں لکھ دیجیے یا بول دیجیے، یا سیدھا واٹس ایپ پر بات کر لیجیے۔ ہم خوشی سے رہنمائی کریں گے۔",
  fallback:
    "سمجھ گئی۔ اس بارے میں بہتر جواب کے لیے آپ واٹس ایپ پر ہماری ٹیم سے سیدھا بات کر لیجیے، یا نیچے دیے گئے بٹنوں میں سے کوئی چن لیجیے، خدمات، قیمت، وقت یا رابطہ۔ میں یہیں ہوں مدد کے لیے۔",
  confirm:
    "ٹھیک ہے، اب میں آپ سے اردو میں بات کروں گی۔ بتائیے، میں آپ کی کیا مدد کر سکتی ہوں؟",
};

// Confirmation spoken/shown after an auto language switch, in the new language.
const LANG_CONFIRM = {
  en: "Sure! I will speak in English now. How can I help you?",
  ur: "Theek hai! Ab main aap se Urdu mein baat karoon gi. Bataiye, main aap ki kya madad kar sakti hoon?",
};

// Auto language switch: "Urdu mein baat karo", "speak in Urdu", "reply in
// Spanish", "Türkçe konuş" etc. switch without using the language buttons.
const LANG_NAMES = [
  ["ur", ["urdu", "اردو"]],
  ["en", ["english", "angrezi", "inglish", "انگریزی"]],
];
const LANG_INTENT = [
  "speak", "talk", "reply", "answer", "switch", "change", "chat",
  "baat", "bolo", "bolain", "bolen", "batao", "jawab", "karo", "karein", "karain",
  "zubaan", "zaban", "language", "please", "mein", "main",
  "بات", "بولو", "زبان",
];
function detectLangSwitch(raw) {
  const q = raw.toLowerCase().trim();
  for (const [id, names] of LANG_NAMES) {
    if (!names.some((n) => q.includes(n))) continue;
    const hasIntent = LANG_INTENT.some((w) => q.includes(w));
    if (hasIntent || q.split(/\s+/).length <= 3) return id;
  }
  return null;
}


// ---- Auto language detection ----
// The visitor should not have to pick a language: if they speak Arabic,
// Spanish, Urdu etc., the agent recognises it from the words/script and
// answers in that language on the call. Script first (Urdu-specific letters
// vs Arabic), then distinctive common words/phrases per language, including
// romanised greetings (recognition in English locale often returns those).
const LANG_SIGNALS = {
  en: [["how are you", 4], ["what services", 3], ["tell me", 3], ["i want", 3], ["i need", 3], ["how much", 3], ["your number", 3], ["phone number", 3], ["what is", 2], ["email address", 3], ["thank you", 3], ["hello", 3], ["please", 2], ["price", 2], ["services", 2], ["website", 1], ["logo", 1], ["video", 1], ["contact", 1]],
  ur: [["assalam o alaikum", 5], ["assalamualaikum", 5], ["kya haal", 4], ["kaise ho", 4], ["kaisay ho", 4], ["banwani", 4], ["banwana", 4], ["chup karo", 4], ["number batao", 4], ["mujhe", 3], ["mujhay", 3], ["muje", 3], ["chahiye", 3], ["chahye", 3], ["chaiye", 3], ["batao", 3], ["bataein", 3], ["bataen", 3], ["batayein", 3], ["karwana", 3], ["karwani", 3], ["theek hai", 3], ["theek", 2], ["shukriya", 3], ["kitna", 2], ["kitni", 2], ["kitne", 2], ["aap", 2], ["ap", 1], ["ruko", 2], ["kya", 2], ["hai", 1], ["hain", 2], ["kaise", 2], ["kaisay", 2], ["liye", 2], ["apne", 2], ["apnay", 2], ["apni", 2], ["baare", 2], ["bare", 1], ["mein", 1], ["sakte", 2], ["sakty", 2], ["karna", 2], ["karni", 2], ["bana", 1], ["nahi", 2], ["nahin", 2], ["aur", 1], ["bhi", 1], ["mera", 2], ["meri", 2], ["hamari", 2], ["hamara", 2], ["yeh", 1], ["ye", 1], ["woh", 1], ["wo", 1], ["kuch", 1], ["sab", 1], ["abhi", 1], ["phir", 1], ["acha", 1], ["accha", 1], ["detail batao", 4], ["tafseel", 3], ["maloomat", 3]],
};
const URDU_SCRIPT_WORDS = ["آپ", "کیسے", "ہیں", "مجھے", "چاہیے", "بتائیں", "کتنا", "کتنی", "میرا", "میری", "ہماری", "نمبر", "شکریہ", "ویب سائٹ", "بنانی", "کرنا", "ہے", "ہو"];

function detectSpokenLanguage(raw, currentLang) {
  const text = (raw || "").trim();
  if (!text) return null;
  // Any Urdu/Arabic-script text is Urdu (only English + Urdu exist now).
  if (/[\u0600-\u06FF]/.test(text)) return "ur";
  const q = normalizeText(text);
  const tokens = new Set(q.split(/[^a-z]+/i).filter(Boolean));
  // One strong Roman Urdu word is enough: Urdu spoken into an English
  // recogniser comes back garbled, so include common garbled variants
  // (mujha, chahie, batow, kia, apka...). These words never appear in
  // normal English sentences, so a single hit safely means Urdu.
  const STRONG_URDU = [
    "mujhe","mujhay","muje","mujha","mujay","mujhko","mujko",
    "chahiye","chahye","chaiye","chahie","chaheye","chahya","chahiyay",
    "batao","bataein","bataen","batayein","bataye","bata","batow","batain","bataiye",
    "banwani","banwana","banwa","banwai","karwana","karwani","karwa",
    "assalamualaikum","assalam","alaikum","walaikum","khuda","allah","inshallah","mashallah",
    "shukriya","shukria","meherbani","tafseel","maloomat","malumat",
    "apka","aapka","apki","aapki","apke","aapke","aap","ap",
    "kya","kia","kyaa","kyun","kyon","kaise","kaisay","kese","kab","kahan","kaha","kitna","kitni","kitne","kitnay",
    "chup","khamosh","ruko","ruk","sunain","suno","suniye",
    "theek","thik","acha","accha","achha","bilkul","zaroor","zarur",
    "nahi","nahin","nahe","haan","han","jee","ji",
    "mera","meri","mere","hamara","hamari","hamare","tumhara","tumhari","uska","uski","iska","iski",
    "karna","karni","karne","karke","karo","karein","karain","kijiye","kijye",
    "hona","honi","hoga","hogi","hongay","honge","chahte","chahta","chahti",
    "sakte","sakty","sakta","sakti","saktay","sakon","sakun",
    "baare","bare","baray","liye","liyeh","wajah","taraf","saath","sath","baad","pehle","pehlay","abhi","phir","lekin","magar","kyunke","kyunki","agar","toh","bhi","aur","ya","woh","wo","yeh","ye","jo","jab","tab","sab","kuch","koi","har","bohat","bahut","buhat","zyada","ziada","kam","bata","sunao","dikhao","dikhayein","bhejo","bhejain","bhejein","lao","le","de","do","dijiye","dijye","lena","dena","lana","jana","aana","ana","aao","aayein",
    "business","dukan","dukkan","shop","kapde","kapdey","kapron",
    "number","raqam","paisa","paise","paisay","qeemat","qimat","kimat",
    "detail","details","tafseelat","services","service",
  ];
  // "business/shop/number/detail/services" alone are English too: only count
  // them when another Urdu word is present.
  const SHARED = new Set(["business","shop","number","detail","details","services","service","le","de","do","ya","wo","ye","jo","sab","kam","bata","ana","aao"]);
  const strongHits = STRONG_URDU.filter((w) => tokens.has(w) && !SHARED.has(w));
  if (strongHits.length >= 1) return "ur";
  const urduSignals = (LANG_SIGNALS.ur || []).reduce(
    (sum, [phrase, weight]) => sum + (phrase.includes(" ") ? (q.includes(phrase) ? weight : 0) : (tokens.has(phrase) ? weight : 0)), 0);
  const englishSignals = (LANG_SIGNALS.en || []).reduce(
    (sum, [phrase, weight]) => sum + (phrase.includes(" ") ? (q.includes(phrase) ? weight : 0) : (tokens.has(phrase) ? weight : 0)), 0);
  if (urduSignals >= 2 && urduSignals >= englishSignals) return "ur";
  if (englishSignals >= 1 && urduSignals === 0) return "en";
  // Garbled sentence with no clear English: if most words are not common
  // English, it was probably Urdu mis-heard, so answer in Urdu.
  const COMMON_EN = new Set(["hi","hello","hey","i","you","your","yours","we","our","the","a","an","is","are","am","do","does","can","could","would","will","please","thank","thanks","what","how","when","where","which","who","want","need","like","know","tell","show","give","get","make","build","website","logo","video","social","media","price","cost","much","many","time","long","contact","call","email","about","for","my","me","this","that","it","in","on","of","to","and","or","with","from","good","morning","evening","yes","no","okay","ok","sure","business","shop","store","company","services","service","details","detail","number","phone"]);
  const words = [...tokens];
  if (words.length >= 3) {
    const unknown = words.filter((w) => !COMMON_EN.has(w)).length;
    if (unknown / words.length >= 0.6) return "ur";
  }
  return currentLang === "ur" ? "ur" : null;
}

// ---- Stop / interrupt words, every language ----
// "Chup karo, mujhe number batao" -> stop talking, then answer the rest.
const STOP_PHRASES = [
  "chup karo", "chup karain", "chup karein", "khamosh ho jao", "khamosh", "ruk jao", "ruko", "bas karo", "sunain", "suno",
  "be quiet", "hold on", "stop", "wait", "pause", "shut up", "listen to me", "listen",
  "چپ کرو", "چپ کریں", "خاموش", "رک جاؤ", "رکو", "بس کرو", "سنیں", "سنو",
];
function detectStop(raw) {
  let q = normalizeText(raw || "");
  let stopped = false;
  for (const phrase of STOP_PHRASES) {
    const p = normalizeText(phrase);
    const isLatin = /^[a-zà-ÿ' -]+$/i.test(p);
    const re = isLatin
      ? new RegExp(`\\b${p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "g")
      : null;
    if (re ? re.test(q) : q.includes(p)) {
      stopped = true;
      q = re ? q.replace(re, " ") : q.split(p).join(" ");
    }
  }
  if (!stopped) return { stopped: false, rest: "" };
  const rest = q
    .replace(/[,.;:!?؟۔]/g, " ")
    .replace(/\b(please|now|then|ab|abhi|filhal|phir|aur|zara|ek minute|one minute|just)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return { stopped: true, rest: rest.split(" ").filter(Boolean).length ? rest : "" };
}

const STOP_ACK = {
  en: "Okay, I'm listening. Go ahead.",
  ur: "ٹھیک ہے، میں سن رہی ہوں۔ بتائیے۔",
};
const STOP_ACK_TEXT = {
  ...STOP_ACK,
  ur: "Theek hai, main sun rahi hoon. Bataiye.",
};
const FOLLOW_UP = {
  en: "Anything else you'd like to know?",
  ur: "اور کچھ پوچھنا چاہتے ہیں؟",
};

// Short, natural call answers: one or two sentences, never a paragraph.
// Chat keeps the full written answer; the voice uses these.
const SHORT_ANSWERS = {
  en: {
    welcome: "Hi! I'm the Arxolon assistant. What would you like to know — website, social media, logo or video?",
    greeting: "Hi! How can I help you today?",
    price: "The price depends on your project. Please message us on WhatsApp with your requirement for a clear final quote.",
    time: "A typical website takes one to three weeks. Logo and design work takes a few days.",
    portfolio: "You can see our work in the Creative Showcase on the homepage.",
    contact: "You can call or WhatsApp us at plus nine two, three two four, one two eight two, six three three.",
    location: "We are in Model Town, Lahore, and work online across Pakistan and abroad.",
    seo: "We set up basic SEO with every website so Google can find your pages.",
    website: "We build fast, mobile-friendly websites with a WhatsApp button and contact form.",
    app: "We build Android and iOS apps, and help you publish them.",
    logo: "We design original logos and give you print-ready files that you own.",
    video: "We edit Reels, TikTok, ads and YouTube videos, ready to post.",
    ecommerce: "We build Shopify or WooCommerce stores with Cash on Delivery.",
    social: "We manage social media accounts and run ads that bring WhatsApp enquiries.",
    graphic: "We design posts, flyers, brochures and packaging in your brand colours.",
    services: "We offer websites, social media, apps, design, video, e-commerce and logos. Which one do you need?",
    start: "Send your requirement on WhatsApp, and we will give you a clear quote and timeline.",
    thanks: "You're welcome!",
    fallback: "I understand. For a detailed answer, please message our team on WhatsApp.",
  },
  ur: {
    welcome: "ہائے! میں آرکسلون کی اسسٹنٹ ہوں۔ ویب سائٹ، سوشل میڈیا، لوگو یا ویڈیو، کیا جاننا چاہتے ہیں؟",
    greeting: "ہائے! بتائیے، میں آپ کی کیا مدد کر سکتی ہوں؟",
    price: "قیمت پروجیکٹ دیکھ کر بتائی جاتی ہے۔ واٹس ایپ پر اپنی ضرورت بھیج دیجیے، ہم صاف اور آخری قیمت بتا دیں گے۔",
    time: "عام ویب سائٹ ایک سے تین ہفتوں میں تیار ہو جاتی ہے۔ لوگو کا کام کچھ دنوں میں ہو جاتا ہے۔",
    portfolio: "ہمارا کام ہوم پیج کے کری ایٹو شو کیس میں دیکھا جا سکتا ہے۔",
    contact: "ہمارا نمبر ہے: نو دو، تین دو چار، ایک دو آٹھ دو، چھ تین تین۔ اسی پر واٹس ایپ بھی ہے۔",
    location: "ہم ماڈل ٹاؤن، لاہور میں ہیں اور پورے پاکستان کے ساتھ آن لائن کام کرتے ہیں۔",
    seo: "ہر ویب سائٹ کے ساتھ بنیادی ایس ای او لگاتے ہیں تاکہ گوگل آپ کے صفحات ڈھونڈ سکے۔",
    website: "ہم تیز اور موبائل کے لیے موزوں ویب سائٹس بناتے ہیں، واٹس ایپ بٹن کے ساتھ۔",
    app: "ہم اینڈرائیڈ اور آئی او ایس دونوں کی ایپس بناتے ہیں۔",
    logo: "ہم اصل لوگو بناتے ہیں اور چھپائی کے لیے تیار فائلیں دیتے ہیں جو آپ کی ملکیت ہوتی ہیں۔",
    video: "ہم ریلز، ٹک ٹاک، اشتہار اور یوٹیوب ویڈیوز ایڈٹ کرتے ہیں۔",
    ecommerce: "ہم شاپیفائی یا وو کامرس پر آن لائن اسٹور بناتے ہیں، کیش آن ڈیلیوری کے ساتھ۔",
    social: "ہم سوشل میڈیا اکاؤنٹ سنبھالتے ہیں اور اشتہار چلاتے ہیں جو واٹس ایپ پر پوچھ گچھ لائیں۔",
    graphic: "ہم پوسٹس، فلائرز، بروشرز اور پیکجنگ آپ کے برانڈ کے رنگوں میں بناتے ہیں۔",
    services: "ہماری خدمات ہیں: ویب سائٹ، سوشل میڈیا، ایپ، ڈیزائن، ویڈیو، آن لائن اسٹور اور لوگو۔ آپ کو کس کی تفصیل چاہیے؟",
    start: "واٹس ایپ پر اپنی ضرورت بھیج دیجیے، ہم صاف قیمت اور وقت بتا دیں گے۔",
    thanks: "بہت شکریہ!",
    fallback: "سمجھ گئی۔ تفصیلی جواب کے لیے واٹس ایپ پر ہماری ٹیم سے بات کر لیجیے۔",
  },
};

// Female voice selection: prefer that language's best female voice
// (Google voices first), avoid known male voices.
const FEMALE_VOICE_NAMES = [
  "zira", "aria", "jenny", "ana", "michelle", "samantha", "karen", "moira",
  "sana", "aisha", "fatima", "uzma", "hoda", "salma", "amina", "zeina",
  "emel", "sevim", "filiz", "amel", "katja", "hedda", "sabina", "helena",
  "laura", "elena", "elvira", "paulina", "dalia", "hortense", "denise",
  "julie", "kalpana", "swara", "heera", "tanishaa", "francisca", "luciana", "maria", "elsa", "isabella", "colette", "fenna", "irina", "svetlana", "ekaterina", "xiaoxiao", "huihui", "yaoyao", "nanami", "haruka", "ayumi", "sunhi", "heami", "gadis", "yasmin", "dilara", "female", "woman",
];
const MALE_VOICE_NAMES = [
  "david", "mark", "guy", "christopher", "eric", "roger", "george", "ravi",
  "hamid", "naayf", "shakir", "ahmet", "cem", "conrad", "stefan", "male", "man",
];
function pickVoice(langId) {
  if (!("speechSynthesis" in window)) return null;
  const locale = (VOICE_LOCALE[langId] || "en-US").toLowerCase();
  const prefix = locale.slice(0, 2);
  const candidates = window.speechSynthesis
    .getVoices()
    .filter((v) => v.lang && v.lang.toLowerCase().startsWith(prefix));
  if (!candidates.length) return null;
  const score = (v) => {
    const name = (v.name || "").toLowerCase();
    let s = 0;
    if (v.lang.toLowerCase() === locale) s += 4;
    if (name.includes("google")) s += 3;
    if (FEMALE_VOICE_NAMES.some((n) => name.includes(n))) s += 6;
    if (MALE_VOICE_NAMES.some((n) => name.includes(n))) s -= 12;
    if (/natural|neural|online/.test(name)) s += 2;
    return s;
  };
  return candidates.slice().sort((a, b) => score(b) - score(a))[0];
}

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
      "Hi! I am the Arxolon Technologies assistant. Ask me anything about websites, social media, logos or videos — or tap a button below.",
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
        "Hi! I am the Arxolon Technologies assistant. You can ask me anything about websites, social media, logos, videos or apps — or tap one of the buttons below.",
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
    typing: "Likh rahi hai…",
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
      "Hi! Main Arxolon Technologies ka assistant hoon. Website, social media, logo ya video — jo poochna hai likh dein, ya button dabayein.",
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
        "Hi! Main Arxolon Technologies ka assistant hoon. Aap website, social media, logo, video ya app ke baare mein kuch bhi pooch sakte hain — ya neeche diye buttons dabayein.",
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
        "Samajh gayi. Is baare mein behtar jawab ke liye aap WhatsApp par humari team se seedha baat kar lein, ya neeche diye buttons mein se koi chun lein — services, price, time ya contact. Main yahin hoon madad ke liye.",
    },
  },
};

// Keyword matching: English + Roman Urdu + Urdu script, same in every
// language. Urdu speech recognition returns Urdu script, so those keywords
// must match too or every spoken Urdu question falls back.
function normalizeText(raw) {
  return raw
    .toLowerCase()
    .replace(/[ً-ٰٟ]/g, "") // Arabic diacritics
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/ة/g, "ہ")
    .replace(/ؤ/g, "و")
    .replace(/‌/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function detect(raw) {
  const q = normalizeText(raw);
  const has = (...words) =>
    words.some((w) => {
      const kw = normalizeText(w);
      // Short Latin keywords (hi, ios, app, seo, ok) must match whole words,
      // otherwise "servicios" matches "ios" and "hizmet" matches "hi".
      if (/^[a-z]{2,3}$/.test(kw))
        return new RegExp(`\\b${kw}\\b`).test(q);
      return q.includes(kw);
    });

  if (
    has(
      "time", "how long", "kitna time", "kitne din", "kinna time", "duration",
      "kab tak", "kadon", "jaldi", "deadline", "days", "weeks", "hafte", "tiempo", "cuánto tiempo", "süre", "ne kadar sürer", "délai", "combien de temps", "dauer", "wie lange", "कितना समय", "কত সময়", "quanto tempo", "quanto tempo ci vuole", "hoe lang", "сколько времени", "多长时间", "どれくらい", "얼마나 걸리", "berapa lama", "چقدر طول", "څومره وخت", "متى", "وقت کتنا", "کتنا وقت", "کتنے دن", "کب تک", "جلدی", "ہفتے", "دن لگیں"
    )
  )
    return { key: "time" };

  if (
    has(
      "price", "cost", "how much", "kitne", "kitna paisa", "kitni", "kinni", "kinna",
      "charges", "rate", "budget", "qemat", "mehnga", "sasta", "package", "precio", "cuesta", "costo", "fiyat", "prix", "combien", "preis", "kosten", "kostet", "कीमत", "दाम", "দাম", "preço", "prezzo", "prijs", "цена", "价格", "料金", "가격", "harga", "قیمت", "بیه", "custa", "kost", "стоит", "сколько", "quanto", "سعر", "تكلفة", "بكم", "كم سعر", "قیمت", "کتنا", "کتنی", "کتنے", "پیسے", "چارجز", "ریٹ", "بجٹ", "مہنگا", "سستا", "پیکج"
    )
  )
    return { key: "price" };

  if (has("portfolio", "work", "kaam dikhao", "kaam vikhao", "dikhao", "vikhao", "sample", "previous", "examples", "showcase", "show", "portafolio", "أعمال", "معرض", "پورٹ فولیو", "کام دکھاؤ", "کام دکھائیں", "نمونہ", "دکھاؤ", "دکھائیں"))
    return { key: "portfolio", link: { to: "/services", labelKey: "services" } };

  if (has("email", "e-mail", "mail address", "gmail", "ای میل", "ईमेल", "ইমেইল", "correo", "courriel", "e-posta", "почта", "邮箱", "メール", "이메일", "surel", "emel", "ایمیل", "بریښنالیک"))
    return { key: "email" };

  if (has("phone number", "your number", "number batao", "number bataein", "mobile number", "contact number", "نمبر بتاؤ", "نمبر بتائیں", "फ़ोन नंबर", "ফোন নম্বর", "número de telefone", "numero di telefono", "telefoonnummer", "номер телефона", "电话号码", "電話番号", "전화번호", "nomor telepon", "nombor telefon", "شماره تلفن", "د تلیفون شمېره"))
    return { key: "phone" };

  if (has("contact", "call", "phone", "number", "whatsapp", "rabta", "baat karni", "gall karni", "contacto", "iletişim", "kontakt", "تواصل", "اتصال", "رقم", "número", "numéro", "nummer", "numara", "رابطہ", "نمبر", "فون", "واٹس ایپ", "بات کرنی", "संपर्क", "যোগাযোগ", "contato", "contatto", "контакт", "联系", "連絡", "연락", "kontak", "hubungi", "تماس", "اړیکه"))
    return { key: "contact" };

  // Website / company details the agent should know and explain.
  if (has("about arxolon", "about your company", "company details", "website details", "your website", "who are you", "arxolon kya", "company ke baare", "detail batao", "details batao", "tafseel", "تفصیل", "تفصیل بتاؤ", "डिटेल", "বিস্তারিত", "detalhes", "dettagli", "details", "подробности", "详情", "詳細", "자세히", "rincian", "butiran", "جزئیات", "تفصیلونه"))
    return { key: "services", link: { to: "/services", labelKey: "allServices" } };

  if (has("location", "address", "kahan", "kithe", "lahore", "office", "pakistan", "ubicación", "dirección", "عنوان", "کہاں", "پتہ", "لاہور", "آفس", "دفتر", "پاکستان"))
    return { key: "location" };

  if (has("seo", "google", "traffic", "rank", "ایس ای او", "گوگل", "ٹریفک"))
    return { key: "seo", link: { to: "/blog", labelKey: "seo" } };

  if (has("website", "web site", "site ban", "landing", "sitio web", "página web", "موقع", "ویب سائٹ", "ویب سائٹ بنانی", "سائٹ بنانی"))
    return { key: "website", link: { to: "/services/website-development", labelKey: "website" } };

  if (has("app", "android", "ios", "iphone", "mobile app", "aplicación", "تطبيق", "ایپ", "موبائل ایپ", "اینڈرائیڈ"))
    return { key: "app", link: { to: "/services/mobile-app-development", labelKey: "app" } };

  if (has("logo", "brand", "identity", "logotipo", "marca", "شعار", "هوية", "لوگو", "برانڈ"))
    return { key: "logo", link: { to: "/services/logos-brand-identity", labelKey: "logo" } };

  if (has("video", "reel", "tiktok", "edit", "youtube", "فيديو", "ویڈیو", "ریل", "یوٹیوب", "ایڈٹ"))
    return { key: "video", link: { to: "/services/video-editing", labelKey: "video" } };

  if (has("ecommerce", "e-commerce", "online store", "shopify", "woocommerce", "store", "shop", "tienda", "متجر", "آن لائن اسٹور", "اسٹور", "دکان", "شاپیفائی"))
    return { key: "ecommerce", link: { to: "/services/ecommerce-fashion-retail", labelKey: "ecommerce" } };

  if (has("social", "instagram", "facebook", "marketing", "ads", "post", "redes", "تواصل اجتماعي", "تسويق", "سوشل میڈیا", "انسٹاگرام", "فیس بک", "مارکیٹنگ", "اشتہار", "پوسٹ"))
    return { key: "social", link: { to: "/services/social-media-marketing", labelKey: "social" } };

  if (has("graphic", "design", "flyer", "brochure", "poster", "packaging", "diseño", "تصميم", "گرافک", "ڈیزائن", "فلائر", "بروشر", "پوسٹر"))
    return { key: "graphic", link: { to: "/services/graphic-design", labelKey: "graphic" } };

  if (has("service", "kya karte", "ki karde", "kya kya", "ki ki", "offer", "kaam kya", "servicios", "hizmet", "services", "leistungen", "सेवाएँ", "সেবা", "serviços", "servizi", "diensten", "услуги", "服务", "サービス", "서비스", "layanan", "perkhidmatan", "خدمات", "خدمتونه", "سروسز", "سروس", "کیا کرتے", "کیا کیا", "کام کیا"))
    return { key: "services", link: { to: "/services", labelKey: "allServices" } };

  if (has("start", "shuru", "order", "book", "hire", "kaise", "kiven", "how to", "empezar", "بدء", "أبدأ", "شروع", "کیسے", "آرڈر"))
    return { key: "start" };

  if (has("salam", "assalam", "hello", "hi ", "hey", "hola", "merhaba", "bonjour", "hallo", "مرحبا", "كيف حالك", "أهلا", "cómo estás", "nasılsın", "comment allez", "wie geht", "kya haal", "kaise ho", "marhaba", "kaifa halak", "السلام", "سلام", "ہیلو", "ہائے") || q === "hi")
    return { key: "greeting" };

  if (has("shukriya", "thank", "thanks", "acha", "theek hai", "theek hai ji", "ok", "gracias", "teşekkür", "merci", "danke", "شكرا", "شکریہ", "اچھا", "ٹھیک ہے"))
    return { key: "thanks" };

  return { key: "fallback" };
}

function answer(raw, lang, options = {}) {
  const voice = !!options.voice;
  // 1) Observe the visitor's language and reply in it automatically —
  //    Arabic speech gets an Arabic answer, no manual selection needed.
  const detected = detectSpokenLanguage(raw, lang);
  let effectiveLang = detected || lang;
  // 2) "Chup karo / stop / ruko ...": stop, then answer what was asked.
  const stop = detectStop(raw);
  if (stop.stopped && !stop.rest) {
    return {
      replyLang: effectiveLang,
      key: "stop",
      stopped: true,
      text: STOP_ACK_TEXT[effectiveLang],
      spoken: STOP_ACK[effectiveLang],
    };
  }
  const question = stop.stopped && stop.rest ? stop.rest : raw;
  // 3) Explicit "speak in X" request. If they also asked a real question,
  //    answer it in that language instead of only confirming.
  const switchTo = detectLangSwitch(raw);
  if (switchTo) {
    effectiveLang = switchTo;
    const d0 = detect(question);
    if (d0.key === "fallback") {
      return {
        replyLang: switchTo,
        key: "confirm",
        text: LANG_CONFIRM[switchTo],
        spoken: voice
          ? SHORT_ANSWERS[switchTo].greeting
          : switchTo === "ur"
            ? URDU_SPOKEN.confirm
            : LANG_CONFIRM[switchTo],
        langSwitch: switchTo,
      };
    }
  }
  const s = STR[effectiveLang];
  const d = detect(question);
  // Phone/email asked directly: speak the number/email clearly and attach
  // the WhatsApp link so the visitor can tap and talk to the team.
  if (d.key === "phone" || d.key === "email") {
    const isEmail = d.key === "email";
    const spokenPhone = {
      en: "Our phone and WhatsApp number is plus nine two, three two four, one two eight two, six three three. Tap the WhatsApp button below to talk to us.",
      ur: "ہمارا فون اور واٹس ایپ نمبر ہے: نو دو، تین دو چار، ایک دو آٹھ دو، چھ تین تین۔ نیچے واٹس ایپ بٹن دبا کر ہم سے بات کر لیجیے۔",
    };
    const spokenEmail = {
      en: "Our email is info dot arxolontech at gmail dot com. You can also talk to us on WhatsApp using the button below.",
      ur: "ہماری ای میل ہے: انفو ڈاٹ آرکسلون ٹیک ایٹ جی میل ڈاٹ کام۔ نیچے واٹس ایپ بٹن سے بھی بات کر سکتے ہیں۔",
    };
    const baseShort = SHORT_ANSWERS[effectiveLang].contact;
    const spoken = isEmail
      ? spokenEmail[effectiveLang] || `${baseShort} info.arxolontech@gmail.com`
      : spokenPhone[effectiveLang] || baseShort;
    return {
      replyLang: effectiveLang,
      key: d.key,
      stopped: stop.stopped,
      text: isEmail
        ? `${s.answers.contact} (info.arxolontech@gmail.com)`
        : s.answers.contact,
      spoken: voice ? spoken : spoken,
      wa: waLink(s.waTopics.contact),
    };
  }
  const topic =
    d.key === "fallback" ? s.waTopics.fallback(raw) : s.waTopics[d.key];
  // Call answers are short and natural, then ask if they want more.
  // Chat keeps the full written answer.
  const short = SHORT_ANSWERS[effectiveLang][d.key];
  const noFollowUp = ["welcome", "greeting", "services", "thanks", "fallback"];
  const spoken = voice
    ? short + (noFollowUp.includes(d.key) ? "" : " " + FOLLOW_UP[effectiveLang])
    : effectiveLang === "ur"
      ? URDU_SPOKEN[d.key] || s.answers[d.key]
      : s.answers[d.key];
  return {
    replyLang: effectiveLang,
    key: d.key,
    stopped: stop.stopped,
    text: s.answers[d.key],
    spoken,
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
  const [callActive, setCallActive] = useState(false);
  const [callStatus, setCallStatus] = useState("listening"); // listening | speaking | unsupported
  const scrollRef = useRef(null);
  const recognitionRef = useRef(null);
  const callActiveRef = useRef(false);
  const langRef = useRef(lang);
  const s = STR[lang];
  const cs = CALL_STR[lang];

  useEffect(() => {
    langRef.current = lang;
  }, [lang]);

  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () =>
      window.speechSynthesis.getVoices();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

// ---- Voice call mode (free browser speech APIs, no paid service) ----
  // Mobile Chrome speechSynthesis quirks handled here:
  // - speak() right after cancel() is often silently dropped -> small delay.
  // - The engine can start paused -> resume() before and during speech.
  // - Long utterances stall/stop on Android -> split into short sentences.
  // - Utterances kept in a ref so they are not garbage-collected mid-speech.
  // - If nothing actually starts speaking, retry once; onend/onerror and a
  //   safety timeout always hand control back so listening restarts.
  const utterancesRef = useRef([]);
  const speakTimersRef = useRef([]);
  const speakingRef = useRef(false);
  const speakGenRef = useRef(0);
  const lastSpokenRef = useRef({ text: "", endedAt: 0 });
  const recognitionRunningRef = useRef(false);
  const restartTimerRef = useRef(null);
  const lastFinalRef = useRef({ text: "", at: 0 });

  const clearSpeakTimers = () => {
    speakTimersRef.current.forEach((t) => {
      clearTimeout(t);
      clearInterval(t);
    });
    speakTimersRef.current = [];
  };

  // Barge-in: the visitor can interrupt the agent mid-sentence, like a
  // human call. Recognition keeps running while the agent speaks; as soon
  // as the visitor starts talking (interim transcript), speech is cut.
  const interruptSpeech = () => {
    speakGenRef.current += 1;
    clearSpeakTimers();
    utterancesRef.current = [];
    speakingRef.current = false;
    lastSpokenRef.current.endedAt = Date.now();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    if (callActiveRef.current) setCallStatus("listening");
  };

  const speak = (text, onDone, langId, spokenText) => {
    if (!("speechSynthesis" in window)) {
      onDone && onDone();
      return;
    }
    const synth = window.speechSynthesis;
    const speakLang = langId || langRef.current;
    const fullText = (spokenText || text || "").trim();
    if (!fullText) {
      onDone && onDone();
      return;
    }
    const gen = ++speakGenRef.current;
    speakingRef.current = true;
    lastSpokenRef.current = { text: fullText, endedAt: 0 };
    setCallStatus("speaking");
    // Short chunks: sentence by sentence, max ~120 chars each.
    const chunks = [];
    fullText
      .split(/(?<=[.!?؟۔])\s+/)
      .forEach((sentence) => {
        let rest = sentence.trim();
        while (rest.length > 120) {
          let cut = rest.lastIndexOf(" ", 120);
          if (cut < 50) cut = 120;
          chunks.push(rest.slice(0, cut).trim());
          rest = rest.slice(cut).trim();
        }
        if (rest) chunks.push(rest);
      });

    clearSpeakTimers();
    synth.cancel();

    let finished = false;
    let started = false;
    let retried = false;
    const finish = () => {
      if (finished || gen !== speakGenRef.current) return;
      finished = true;
      clearSpeakTimers();
      utterancesRef.current = [];
      speakingRef.current = false;
      lastSpokenRef.current.endedAt = Date.now();
      if (callActiveRef.current) setCallStatus("listening");
      onDone && onDone();
    };

    // Fallback locales whose voices can still read the script if the
    // device has no voice for the chosen language (a common reason Urdu /
    // Pashto / Persian replies went silent and only text appeared).
    const FALLBACK_LOCALE = { ur: "ar-SA" };
    let attempt = 0;
    const queueChunks = () => {
      if (gen !== speakGenRef.current) return;
      // Voices may not be loaded yet right after a language switch.
      if (!synth.getVoices().length && attempt === 0) {
        attempt += 1;
        let waited = false;
        const go = () => { if (!waited) { waited = true; queueChunks(); } };
        synth.onvoiceschanged = go;
        speakTimersRef.current.push(setTimeout(go, 600));
        return;
      }
      attempt += 1;
      const voice = pickVoice(speakLang);
      const useLocale =
        attempt >= 3 && FALLBACK_LOCALE[speakLang]
          ? FALLBACK_LOCALE[speakLang]
          : VOICE_LOCALE[speakLang] || "en-US";
      const useVoice =
        attempt >= 3 && FALLBACK_LOCALE[speakLang]
          ? synth.getVoices().find((v) => v.lang && v.lang.toLowerCase().startsWith(useLocale.slice(0, 2))) || voice
          : voice;
      utterancesRef.current = chunks.map((chunk, i) => {
        const utter = new SpeechSynthesisUtterance(chunk);
        utter.lang = useLocale;
        utter.rate = 1.0; // natural pace; short answers keep it clear
        utter.pitch = 1.05; // natural female-agent feel
        // Only set a voice that matches the locale; a mismatched voice is
        // silently dropped by mobile Chrome.
        if (useVoice && useVoice.lang && useVoice.lang.toLowerCase().startsWith(useLocale.slice(0, 2)))
          utter.voice = useVoice;
        utter.onstart = () => {
          started = true;
        };
        if (i === chunks.length - 1) {
          utter.onend = finish;
          utter.onerror = () => {
            if (!started && attempt < 3 && gen === speakGenRef.current) retry();
            else finish();
          };
        }
        return utter;
      });
      utterancesRef.current.forEach((u) => synth.speak(u));
      try {
        synth.resume();
      } catch (e) {}
      const watchdog = setInterval(() => {
        if (finished || gen !== speakGenRef.current) {
          clearInterval(watchdog);
          return;
        }
        if (synth.paused) {
          try {
            synth.resume();
          } catch (e) {}
        }
      }, 1000);
      speakTimersRef.current.push(watchdog);
      speakTimersRef.current.push(
        setTimeout(() => {
          if (!finished && !started && !synth.speaking && !synth.pending) {
            if (attempt < 3) retry();
            else finish();
          }
        }, 1100)
      );
      const estMs = Math.max(3000, fullText.length * 85) + 4000;
      speakTimersRef.current.push(setTimeout(finish, estMs));
    };

    const retry = () => {
      if (gen !== speakGenRef.current) return;
      retried = true;
      // Do not clear the safety finish timer chain blindly; queueChunks
      // re-arms watchdog + timeout for the new attempt.
      started = false;
      clearSpeakTimers();
      synth.cancel();
      speakTimersRef.current.push(setTimeout(queueChunks, 200));
    };

    // Delay after cancel(): speaking in the same tick is dropped on
    // mobile Chrome, which made replies appear as text only.
    speakTimersRef.current.push(setTimeout(queueChunks, 120));
  };

  // Echo guard: the mic can hear the agent's own voice from the speaker.
  // If a transcript mostly repeats what the agent just said, ignore it —
  // unless the visitor said a stop word, which always interrupts.
  const isEcho = (transcript) => {
    const spoken = lastSpokenRef.current.text;
    if (!spoken) return false;
    const words = normalizeText(transcript)
      .split(/[^a-zà-ÿğışçöüñ\u0600-\u06FF]+/i)
      .filter((w) => w.length > 2);
    if (words.length < 3) return false;
    const spokenWords = new Set(
      normalizeText(spoken).split(/[^a-zà-ÿğışçöüñ\u0600-\u06FF]+/i)
    );
    const overlap = words.filter((w) => spokenWords.has(w)).length / words.length;
    const recent =
      speakingRef.current || Date.now() - lastSpokenRef.current.endedAt < 1500;
    return recent && overlap >= 0.65;
  };

  const handleFinalTranscript = (transcript) => {
    const now = Date.now();
    if (
      transcript === lastFinalRef.current.text &&
      now - lastFinalRef.current.at < 2500
    )
      return; // duplicate final result
    lastFinalRef.current = { text: transcript, at: now };
    const stop = detectStop(transcript);
    if (!stop.stopped && isEcho(transcript)) return;
    if (speakingRef.current) interruptSpeech();
    setMessages((m) => [...m, { from: "user", text: transcript }]);
    const reply = answer(transcript, langRef.current, { voice: true });
    const newLang = reply.langSwitch || reply.replyLang;
    const langChanged = newLang && newLang !== langRef.current;
    if (langChanged) {
      langRef.current = newLang;
      setLang(newLang);
    }
    setMessages((m) => [...m, { from: "bot", ...reply }]);
    // Answer in the visitor's language, short and natural. Recognition
    // keeps running during speech so they can interrupt anytime.
    // Restarting recognition (mic) while speech is queued cancels the
    // utterance on mobile Chrome — that is why replies after a language
    // shift appeared as text only. Speak first, restart when done.
    speak(reply.text, () => {
      if (langChanged && callActiveRef.current) restartRecognitionForLang();
    }, langRef.current, reply.spoken);
  };

  const createRecognition = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return null;
    const recognition = new SR();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.maxAlternatives = 3;
    recognition.lang = RECOGNITION_LOCALE[langRef.current] || "en-PK";

    recognition.onresult = (event) => {
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const alternatives = Array.from(result)
          .map((a) => a.transcript.trim())
          .filter(Boolean);
        if (!alternatives.length) continue;
        if (!result.isFinal) {
          // Barge-in: visitor started speaking while the agent talks.
          const interim = alternatives[0];
          if (!speakingRef.current) continue;
          const stop = detectStop(interim);
          const words = interim.split(/\s+/).filter(Boolean);
          if (stop.stopped) {
            interruptSpeech();
          } else if (words.length >= 2 && interim.length >= 8 && !isEcho(interim)) {
            interruptSpeech();
          }
          continue;
        }
        // Pick the most meaningful alternative: stop request, language
        // switch/detection, or a known topic beats a garbled transcript.
        const scoreAlt = (t) => {
          let score = 0;
          if (detectStop(t).stopped) score += 5;
          if (detectLangSwitch(t)) score += 5;
          const det = detectSpokenLanguage(t, langRef.current);
          if (det && det !== langRef.current) score += 3;
          if (detect(t).key !== "fallback") score += 2;
          return score;
        };
        const transcript = alternatives
          .slice()
          .sort((a, b) => scoreAlt(b) - scoreAlt(a))[0];
        if (transcript) handleFinalTranscript(transcript);
      }
    };

    recognition.onerror = (event) => {
      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        callActiveRef.current = false;
        setCallActive(false);
        interruptSpeech();
        setMessages((m) => [
          ...m,
          { from: "bot", text: CALL_STR[langRef.current].denied },
        ]);
      }
      // "no-speech" / "aborted" / network: onend restarts listening.
    };

    recognition.onend = () => {
      recognitionRunningRef.current = false;
      if (!callActiveRef.current) return;
      // Keep the call loop alive (also picks up a new language locale).
      clearTimeout(restartTimerRef.current);
      restartTimerRef.current = setTimeout(() => {
        if (callActiveRef.current) startListening();
      }, 300);
    };
    return recognition;
  };

  const startListening = () => {
    if (!callActiveRef.current || recognitionRunningRef.current) return;
    if (!recognitionRef.current) {
      recognitionRef.current = createRecognition();
      if (!recognitionRef.current) return;
    }
    recognitionRef.current.lang = RECOGNITION_LOCALE[langRef.current] || "en-PK";
    if (!speakingRef.current) setCallStatus("listening");
    try {
      recognitionRef.current.start();
      recognitionRunningRef.current = true;
    } catch (e) {
      // Already started; ignore.
    }
  };

  // Language changed mid-call: restart recognition in the new locale so
  // the next thing the visitor says is heard in their language.
  const restartRecognitionForLang = () => {
    if (!recognitionRef.current) return;
    try {
      recognitionRef.current.stop();
    } catch (e) {}
    // onend restarts it with langRef's new locale.
  };

  const endCall = () => {
    callActiveRef.current = false;
    setCallActive(false);
    clearTimeout(restartTimerRef.current);
    interruptSpeech();
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
      recognitionRef.current = null;
      recognitionRunningRef.current = false;
    }
  };

  const startCall = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      setCallStatus("unsupported");
      setCallActive(true);
      setMessages((m) => [...m, { from: "bot", text: cs.unsupported }]);
      return;
    }
    callActiveRef.current = true;
    setCallActive(true);
    // Listen from the very start so the visitor can interrupt the welcome.
    startListening();
    speak(s.welcome, null, lang, SHORT_ANSWERS[lang].welcome);
  };

  // Stop the call when the chat closes or the component unmounts.
  useEffect(() => {
    if (!open && callActiveRef.current) endCall();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    return () => {
      callActiveRef.current = false;
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {}
      }
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  const changeLang = (id) => {
    if (id === lang) return;
    langRef.current = id;
    setLang(id);
    setInput("");
    if (callActiveRef.current) {
      // Keep the call alive across a language change and greet in the new
      // language by voice; restart recognition after speaking.
      setMessages((m) => [...m, { from: "bot", text: STR[id].welcome }]);
      speak(STR[id].welcome, () => {
        if (callActiveRef.current) restartRecognitionForLang();
      }, id, SHORT_ANSWERS[id].welcome);
    } else {
      setMessages([{ from: "bot", text: STR[id].welcome }]);
    }
  };

  const send = (rawText) => {
    const text = (rawText ?? input).trim();
    if (!text || typing) return;
    setMessages((m) => [...m, { from: "user", text }]);
    setInput("");
    setTyping(true);
    const reply = answer(text, lang);
    if (reply.replyLang && reply.replyLang !== lang) {
      langRef.current = reply.replyLang;
      setLang(reply.replyLang);
    }
    if (reply.langSwitch) {
      langRef.current = reply.langSwitch;
      setLang(reply.langSwitch);
    }
    setTimeout(() => {
      setMessages((m) => [...m, { from: "bot", ...reply }]);
      setTyping(false);
      if (callActiveRef.current) {
        const voiceReply = answer(text, langRef.current, { voice: true });
        speak(voiceReply.text, () => {
          if (voiceReply.replyLang !== lang && callActiveRef.current)
            restartRecognitionForLang();
        }, voiceReply.replyLang, voiceReply.spoken);
      }
    }, 650);
  };

  return (
    <div className="fixed bottom-3 right-3 left-3 sm:left-auto sm:bottom-5 sm:right-5 z-50 flex flex-col items-end gap-2.5">
      {open && (
        <div
          className="w-full sm:w-[360px] max-w-[420px] max-h-[calc(100dvh-5.5rem)] rounded-3xl bg-white text-[#051836] border border-blue-100 shadow-2xl overflow-hidden flex flex-col"
          role="dialog"
          dir="ltr"
          aria-label="Arxolon Technologies chat assistant"
        >
          <div className="bg-gradient-to-r from-[#051836] to-[#0B428A] text-white p-3 sm:p-4 shrink-0">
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
                className="w-10 h-10 shrink-0 rounded-full hover:bg-white/15 transition flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 min-h-[180px] sm:h-[320px] sm:flex-none overflow-y-auto p-3 sm:p-3.5 space-y-2.5 bg-[#F8FAFC]">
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

          <div className="px-3 pt-2 pb-1 flex gap-1.5 bg-white overflow-x-auto shrink-0">
            {s.quick.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => send(q)}
                className="px-3 py-2 min-h-[36px] shrink-0 whitespace-nowrap rounded-full border border-blue-200 text-[11px] font-bold text-[#0B5ED7] hover:bg-[#EBF4FF] transition"
              >
                {q}
              </button>
            ))}
          </div>

          {callActive && (
            <div className="px-3 py-2.5 bg-[#051836] text-white flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-[12px] font-bold">
                <span
                  className={
                    "w-2.5 h-2.5 rounded-full " +
                    (callStatus === "listening"
                      ? "bg-emerald-400 animate-pulse"
                      : callStatus === "speaking"
                        ? "bg-sky-400 animate-pulse"
                        : "bg-amber-400")
                  }
                />
                {callStatus === "listening"
                  ? cs.listening
                  : callStatus === "speaking"
                    ? cs.speaking
                    : cs.unsupported}
              </span>
              <button
                type="button"
                onClick={endCall}
                aria-label={cs.endCall}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-[11px] font-extrabold transition shrink-0"
              >
                <PhoneOff className="w-3.5 h-3.5" /> {cs.endCall}
              </button>
            </div>
          )}

          <form
            className="p-2.5 sm:p-3 flex items-center gap-2 bg-white shrink-0"
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
          >
            {!callActive && (
              <button
                type="button"
                onClick={startCall}
                aria-label={cs.call}
                title={cs.call}
                className="w-11 h-11 shrink-0 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center transition"
              >
                <Phone className="w-4 h-4" />
              </button>
            )}
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={s.placeholder}
              aria-label={s.placeholder}
              className="flex-grow min-w-0 h-11 px-3.5 rounded-full border border-blue-200 text-base sm:text-sm focus:outline-none focus:border-[#0B5ED7]"
            />
            <button
              type="submit"
              aria-label={s.sendLabel}
              className="w-11 h-11 shrink-0 rounded-full bg-[#0B5ED7] hover:bg-[#082A5E] text-white flex items-center justify-center transition"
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

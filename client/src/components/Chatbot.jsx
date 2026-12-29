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
    "سمجھ گئی۔ ذرا تفصیل سے بتائیے کہ آپ کو ویب سائٹ، سوشل میڈیا، لوگو، ویڈیو یا کسی اور چیز کے بارے میں جاننا ہے، میں یہیں آپ کو مکمل رہنمائی دوں گی۔",
  trust:
    "آپ کا سوال بالکل درست ہے، اعتماد سب سے پہلے ہوتا ہے۔ آرکسلون ٹیکنالوجیز لاہور، ماڈل ٹاؤن میں قائم ایک اصل ڈیجیٹل ایجنسی ہے۔ ہماری ویب سائٹ پر خدمات، ٹیم کا تعارف، گاہکوں کی آراء اور رابطے کی مکمل تفصیل موجود ہے۔ کام مراحل میں ہوتا ہے، آپ ہر مرحلے پر پیش رفت دیکھتے اور منظوری دیتے ہیں، اس لیے آپ کو اندھیرے میں نہیں رکھا جاتا۔",
  scam:
    "میں آپ کی فکر سمجھ سکتی ہوں، آن لائن دھوکے بہت ہوتے ہیں۔ ہم کوئی چھپی ہوئی بات نہیں رکھتے: کام شروع کرنے سے پہلے دائرہ کار، وقت اور مراحل واضح کیے جاتے ہیں، ڈیزائن کا نمونہ پہلے دکھایا جاتا ہے اور آپ کی منظوری کے بعد آگے بڑھا جاتا ہے۔ ہماری ویب سائٹ، لاہور کا پتہ، ای میل اور واٹس ایپ نمبر سب عوامی ہیں، آپ پہلے تسلی کر کے پھر فیصلہ کریں۔",
  guarantee:
    "ہم جھوٹی ضمانت نہیں دیتے، یہی ہماری ایمانداری ہے۔ البتہ طریقہ کار کی ضمانت ضرور ہے: پہلے نمونہ اور پیش رفت دکھائی جاتی ہے، آپ کی رائے پر تبدیلی ہوتی ہے، اور طے شدہ کام مکمل کر کے فائلیں آپ کے حوالے کی جاتی ہیں۔ گوگل پر نمبر یا فروخت کی کوئی ایجنسی سچی ضمانت نہیں دے سکتی، ہم صاف بات کرتے ہیں۔",
  advance:
    "ایڈوانس کی فکر سمجھ آتی ہے۔ ہمارا طریقہ مراحل والا ہے، یعنی کام چھوٹے حصوں میں ہوتا ہے اور آپ ہر مرحلے کی پیش رفت دیکھتے ہیں۔ ادائیگی کی شرائط پروجیکٹ شروع ہونے سے پہلے تحریری طور پر واضح کر دی جاتی ہیں تاکہ بعد میں کوئی غلط فہمی نہ ہو۔ آپ پہلے نمونہ اور منصوبہ دیکھ کر تسلی کریں، پھر فیصلہ کریں۔",
  late:
    "دیر کی فکر درست ہے، اسی لیے ہم شروع میں واضح وقت بتاتے ہیں اور کام مراحل میں دکھاتے رہتے ہیں۔ اگر آپ کی طرف سے مواد یا منظوری وقت پر ملے تو عام ویب سائٹ ایک سے تین ہفتوں میں تیار ہو جاتی ہے۔ کسی وجہ سے تبدیلی آئے تو پہلے سے اطلاع دی جاتی ہے، اچانک خاموشی نہیں ہوتی۔",
  quality:
    "معیار پر سمجھوتا نہیں ہوتا۔ ڈیزائن کا نمونہ پہلے آپ کو دکھایا جاتا ہے، رنگ اور ترتیب آپ کی منظوری سے طے ہوتے ہیں، اور موبائل سمیت ہر سکرین پر جانچ کر کے حوالے کیا جاتا ہے۔ اگر کچھ آپ کی توقع کے مطابق نہ ہو تو رائے دیجیے، ہم اسے بہتر بناتے ہیں۔",
  refund:
    "اگر طے شدہ کام کے مطابق نتیجہ نہ ملے تو پہلے ہم اسے درست اور بہتر کرتے ہیں، یہ ہماری ذمہ داری ہے۔ واپسی کی شرائط ہر پروجیکٹ کے دائرہ کار کے حساب سے شروع ہونے سے پہلے تحریری طور پر واضح کر دی جاتی ہیں، تاکہ دونوں طرف کوئی ابہام نہ رہے۔",
  revision:
    "جی بالکل، تبدیلی ہمارے طریقہ کار کا حصہ ہے۔ نمونہ دیکھ کر آپ رنگ، لکھائی یا ترتیب پر رائے دیتے ہیں اور ہم اس کے مطابق بہتر بناتے ہیں۔ بڑی تبدیلی جو اصل منصوبے سے باہر ہو، اس پر پہلے آپ سے بات کر کے واضح کر دیا جاتا ہے۔",
  support:
    "کام حوالے کرنے کے بعد بھی ہم ساتھ رہتے ہیں۔ ویب سائٹ، سوشل میڈیا یا ڈیزائن میں کوئی سوال یا چھوٹی تبدیلی ہو تو رہنمائی ملتی ہے۔ ہماری ٹیم کا مقصد صرف کام بیچنا نہیں، لمبا اور قابلِ اعتماد تعلق بنانا ہے۔",
  proof:
    "ثبوت کے لیے ہماری ویب سائٹ ہی سب سے پہلی جگہ ہے: ہوم پیج پر کری ایٹو شو کیس، گاہکوں کی آراء، نو خدمات کی تفصیل اور لاہور کا مکمل پتہ موجود ہے۔ آپ پہلے سب دیکھ کر تسلی کریں، پھر اپنے شعبے جیسا نمونہ مانگیں تو وہ بھی دکھایا جا سکتا ہے۔",
  real:
    "جی، آرکسلون ٹیکنالوجیز ایک اصل ایجنسی ہے، ماڈل ٹاؤن، لاہور میں قائم ہے۔ ہماری ویب سائٹ، ای میل، فون اور واٹس ایپ نمبر سب عوامی ہیں اور نو خدمات ایک ہی چھت کے نیچے ملتی ہیں: ویب سائٹ، سوشل میڈیا، ایپ، ڈیزائن، ویڈیو اور لوگو۔ آپ تسلی کر کے ہی آگے بڑھیں، یہی ہمارا اصول ہے۔",
  office:
    "ہمارا دفتر ماڈل ٹاؤن ایکسٹینشن، لاہور میں ہے اور پتہ ویب سائٹ پر درج ہے۔ لاہور کے گاہکوں کے ساتھ ساتھ ہم پورے پاکستان اور بیرون ملک گاہکوں کے ساتھ آن لائن کام کرتے ہیں، ملاقاتیں واٹس ایپ اور ویڈیو کال پر ہو جاتی ہیں۔",
  experience:
    "ہماری ٹیم میں ڈویلپرز، ڈیزائنرز اور ویڈیو ایڈیٹرز شامل ہیں اور نو خدمات ایک ہی جگہ ملتی ہیں، اس لیے آپ کو الگ الگ لوگوں کے پیچھے نہیں بھاگنا پڑتا۔ ہمارا طریقہ سادہ ہے: پہلے ضرورت سمجھنا، پھر نمونہ دکھانا، آپ کی منظوری، اور مراحل میں کام مکمل کرنا۔",
  why_us:
    "آرکسلون اس لیے کہ یہاں نو خدمات ایک ہی چھت کے نیچے ملتی ہیں، ویب سائٹ، سوشل میڈیا، ڈیزائن، ویڈیو اور لوگو، آپ کو الگ الگ لوگوں کے پیچھے نہیں بھاگنا پڑتا۔ طریقہ سادہ اور صاف ہے: پہلے ضرورت سمجھتے ہیں، نمونہ دکھاتے ہیں، آپ کی منظوری لیتے ہیں اور مراحل میں کام مکمل کرتے ہیں۔ لاہور کی اصل ایجنسی ہونے کی وجہ سے رابطہ بھی آسان اور جواب بھی جلدی ملتا ہے۔",
  comparison:
    "موازنہ کرنا آپ کا حق ہے، ضرور کریں۔ بس یہ دیکھیں کہ صرف سستا ہونا کافی نہیں ہوتا، کام کا معیار، وقت پر حوالگی اور بعد کی مدد بھی دیکھیں۔ ہمارے یہاں ڈیزائن، ڈویلپمنٹ اور مارکیٹنگ ایک ہی ٹیم کرتی ہے، اس لیے آپ کی ویب سائٹ، پوسٹس اور لوگو سب ایک ہی انداز میں بنتے ہیں۔ نمونہ پہلے دیکھ کر پھر فیصلہ کریں، یہی سب سے اچھا موازنہ ہے۔",
  anger:
    "مجھے افسوس ہے کہ آپ کو پریشانی ہوئی، آپ کا غصہ سمجھ آتا ہے۔ بتائیے مسئلہ کیا ہوا، میں یہیں اسے حل کرنے کی پوری کوشش کروں گی۔ ہم اپنے ہر گاہک کی عزت کرتے ہیں اور غلطی ہو تو اسے درست کرنا ہماری ذمہ داری ہے۔",
  hesitation:
    "بالکل، آرام سے سوچ کر فیصلہ کریں، کوئی جلدی نہیں۔ بس اتنا یاد رکھیں کہ اچھی ویب سائٹ اور باقاعدہ سوشل میڈیا سے گاہک کا اعتماد بڑھتا ہے، اور جتنی دیر ہوتی ہے اتنے گاہک مقابلے والوں کے پاس جاتے ہیں۔ جب تیار ہوں، ہم یہیں ہیں، نمونہ دیکھ کر ہی آگے بڑھیں گے۔",
  previous_bad:
    "یہ سن کر افسوس ہوا، ایسا تجربہ کسی کے ساتھ نہیں ہونا چاہیے۔ اسی لیے ہمارا طریقہ الگ ہے: کام مراحل میں ہوتا ہے، نمونہ پہلے دکھایا جاتا ہے، ہر قدم پر آپ کی منظوری لی جاتی ہے اور شرائط تحریری طور پر واضح ہوتی ہیں۔ آپ کو اندھیرے میں رکھ کر پیسے لینا ہمارا طریقہ نہیں ہے۔",
  discount:
    "قیمت کے معاملے میں ہم صاف بات کرتے ہیں، چھپے ہوئے چارجز نہیں ہوتے۔ آپ کو جو ملتا ہے وہ صرف ویب سائٹ یا ڈیزائن نہیں، مکمل رہنمائی، نمونہ، تبدیلیاں اور حوالگی کے بعد مدد بھی شامل ہوتی ہے۔ اپنی ضرورت بتائیے، ہم آپ کے بجٹ کے حساب سے بہترین حل تجویز کریں گے۔",
  results:
    "نتیجے کی فکر درست ہے۔ ہم جھوٹے وعدے نہیں کرتے، البتہ درست طریقہ ضرور دیتے ہیں: تیز اور موبائل کے لیے موزوں ویب سائٹ، گوگل کے لیے بنیادی سیٹ اپ، واٹس ایپ بٹن تاکہ گاہک سیدھا رابطہ کرے، اور باقاعدہ سوشل پوسٹس۔ یہی چیزیں مل کر پوچھ گچھ بڑھاتی ہیں، اور ہم ہر قدم پر آپ کو پیش رفت بتاتے رہتے ہیں۔",
  hidden:
    "کوئی چھپا ہوا چارج نہیں ہوتا۔ جو کام طے ہوتا ہے، اسی کی قیمت اور شرائط شروع سے پہلے واضح کر دی جاتی ہیں۔ اگر بعد میں آپ خود کوئی اضافی چیز مانگیں تو پہلے آپ کو بتا کر اور منظوری لے کر ہی آگے بڑھا جاتا ہے۔",
  ownership:
    "جی، کام آپ کی ملکیت ہوتا ہے۔ لوگو کی اصل فائلیں، ویب سائٹ کا مواد اور ڈیزائن آپ کے حوالے کیا جاتا ہے۔ ڈومین اور ہوسٹنگ کے معاملے میں بھی ہم رہنمائی کرتے ہیں تاکہ آپ کسی کے محتاج نہ رہیں۔",
  contract:
    "جی، کام شروع کرنے سے پہلے دائرہ کار، وقت، مراحل اور ادائیگی کی شرائط تحریری طور پر واضح کر دی جاتی ہیں تاکہ دونوں طرف کوئی غلط فہمی نہ ہو۔ یہی صاف طریقہ اعتماد بناتا ہے۔",
  human:
    "بالکل، آپ ہماری ٹیم سے سیدھا بات کر سکتے ہیں۔ نیچے واٹس ایپ بٹن دبائیے، وہاں آپ کو اصل ٹیم سے جواب ملے گا۔ تب تک جو پوچھنا ہے، میں یہیں رہنمائی کر دیتی ہوں۔",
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
    "detail","details","tafseelat","services","service","bharosa","aitbaar","dhoka","dhokha","saboot","tajurba","asli","wapas","milega","milegi","pasand","tabdeeli","deri","yaqeen","yakeen","gussa","naraz","shikayat","bekar","mehnga","sasta","soch","mashwara","malkiyat","faida","kyun",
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
  const COMMON_EN = new Set(["hi","hello","hey","i","you","your","yours","we","our","the","a","an","is","are","am","do","does","can","could","would","will","please","thank","thanks","what","how","when","where","which","who","want","need","like","know","tell","show","give","get","make","build","website","logo","video","social","media","price","cost","much","many","time","long","contact","call","email","about","for","my","me","this","that","it","in","on","of","to","and","or","with","from","good","morning","evening","yes","no","okay","ok","sure","business","shop","store","company","services","service","details","detail","number","phone","why","should","pay","payment","advance","choose","over","others","another","agency","cheaper","comparing","had","bad","experience","previous","cheated","hidden","charges","charge","contract","agreement","trust","trusted","scam","fraud","guarantee","refund","policy","money","back","quality","work","support","after","delivery","proof","real","fake","office","since","when","long","results","result","sales","discount","expensive","angry","complaint","think","later","human","team","talk","person","ownership","files","file","website","will","there","any","all","more","most","very","really","just","also","than","then","them","they","their","about","into","before","after","first","give","given","take","make","made","need","want","like","look","see","show","tell","ask","know","help","start","starting","project","customer","customers","online","digital","marketing","design","video","logo","social","media","brand","store","shop","price","cost","time","days","weeks","month","monthly","free","best","good","great","new","own","full","complete","clear","process","preview","approval","milestone","milestones"]);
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
    trust: "That is a fair question. Arxolon Technologies is a real agency in Model Town, Lahore, and our work happens in milestones so you see and approve progress at every step.",
    scam: "I understand your concern. We keep everything clear before starting: scope, timeline and design previews first, and our website, address and number are all public so you can verify us.",
    guarantee: "We do not give false guarantees. What we guarantee is our process: previews, your approval, revisions, and complete files handed over to you.",
    advance: "Our work runs in milestones, so you see progress step by step. Payment terms are confirmed clearly in writing before the project starts.",
    late: "We give a clear timeline at the start and share progress in milestones. If anything changes, we inform you in advance, never silence.",
    quality: "Quality is not compromised. You see the design preview first, approve colours and layout, and we test on mobile before handover.",
    refund: "If something is not as agreed, we first fix and improve it. Refund terms are confirmed in writing before work starts, so there is no confusion.",
    revision: "Yes, revisions are part of our process. You review the preview, share feedback, and we refine it for you.",
    support: "We stay with you after delivery. For questions or small updates on your website, social media or design, our team guides you.",
    proof: "Our website is the proof: the Creative Showcase, client reviews, nine service pages and our Lahore address are all there for you to check.",
    real: "Yes, Arxolon Technologies is a real agency based in Model Town, Lahore, with nine services under one roof and public contact details.",
    office: "Our office is in Model Town Extension, Lahore, and we also work online across Pakistan and abroad.",
    experience: "Our team includes developers, designers and video editors, with nine services under one roof and a clear milestone-based process.",
    why_us: "Because nine services sit under one roof here, so you never chase different people. Clear process, preview first, your approval, then milestone delivery.",
    comparison: "Please do compare. Just check quality, on-time delivery and after-support too, not only price. See our preview first, then decide.",
    anger: "I am sorry you faced this, your frustration is understandable. Tell me what happened and I will do my best to solve it right here.",
    hesitation: "Take your time, no pressure at all. Just remember, a good website builds customer trust, and we will start with a preview whenever you are ready.",
    previous_bad: "I am sorry that happened to you. That is why our process is different: previews first, approval at every step, and clear written terms.",
    discount: "We speak clearly on price, with no hidden charges. You get guidance, preview, revisions and after-delivery support, not just a file.",
    results: "We do not make false promises. We give you the right setup: fast mobile website, Google basics, WhatsApp button and regular social posts that bring enquiries.",
    hidden: "There are no hidden charges. Scope and terms are clear before starting, and any extra work is approved by you first.",
    ownership: "Yes, the work is yours. Original logo files, website content and design are handed over to you, and we guide you on domain and hosting too.",
    contract: "Yes, scope, timeline, milestones and payment terms are confirmed in writing before work starts, so there is no misunderstanding.",
    human: "Of course, you can talk to our team directly. Tap the WhatsApp button below, and until then I am here to guide you.",
    thanks: "You're welcome!",
    fallback: "I understand. Tell me a little more — is it about a website, social media, logo or video? I will guide you right here.",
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
    trust: "آپ کا سوال درست ہے۔ آرکسلون ٹیکنالوجیز ماڈل ٹاؤن، لاہور کی اصل ایجنسی ہے اور کام مراحل میں ہوتا ہے، آپ ہر قدم پر پیش رفت دیکھ کر منظوری دیتے ہیں۔",
    scam: "میں آپ کی فکر سمجھتی ہوں۔ ہم شروع سے پہلے سب واضح کرتے ہیں، نمونہ پہلے دکھاتے ہیں، اور ہماری ویب سائٹ، پتہ اور نمبر سب عوامی ہیں، آپ تسلی کر سکتے ہیں۔",
    guarantee: "ہم جھوٹی ضمانت نہیں دیتے۔ ہماری ضمانت طریقہ کار کی ہے: نمونہ، آپ کی منظوری، تبدیلیاں اور مکمل فائلیں آپ کے حوالے۔",
    advance: "ہمارا کام مراحل میں ہوتا ہے، آپ قدم بہ قدم پیش رفت دیکھتے ہیں۔ ادائیگی کی شرائط شروع سے پہلے تحریری طور پر واضح کر دی جاتی ہیں۔",
    late: "ہم شروع میں واضح وقت بتاتے ہیں اور مراحل میں پیش رفت دکھاتے ہیں۔ کوئی تبدیلی آئے تو پہلے اطلاع دیتے ہیں، خاموشی نہیں ہوتی۔",
    quality: "معیار پر سمجھوتا نہیں ہوتا۔ نمونہ پہلے دکھایا جاتا ہے، آپ رنگ اور ترتیب منظور کرتے ہیں، اور موبائل پر جانچ کر کے حوالے کیا جاتا ہے۔",
    refund: "اگر کچھ طے شدہ کام کے مطابق نہ ہو تو پہلے ہم اسے درست کرتے ہیں۔ واپسی کی شرائط شروع سے پہلے تحریری طور پر واضح کر دی جاتی ہیں۔",
    revision: "جی بالکل، تبدیلی ہمارے طریقہ کار کا حصہ ہے۔ نمونہ دیکھ کر رائے دیجیے، ہم اس کے مطابق بہتر بنائیں گے۔",
    support: "کام حوالے کرنے کے بعد بھی ہم ساتھ رہتے ہیں۔ سوال یا چھوٹی تبدیلی ہو تو ہماری ٹیم رہنمائی کرتی ہے۔",
    proof: "ہماری ویب سائٹ ہی ثبوت ہے: کری ایٹو شو کیس، گاہکوں کی آراء، نو خدمات اور لاہور کا پتہ، سب دیکھ کر تسلی کر لیجیے۔",
    real: "جی، آرکسلون ٹیکنالوجیز ماڈل ٹاؤن، لاہور کی اصل ایجنسی ہے، نو خدمات ایک ہی چھت کے نیچے اور رابطے کی تفصیل عوامی ہے۔",
    office: "ہمارا دفتر ماڈل ٹاؤن ایکسٹینشن، لاہور میں ہے اور ہم پورے پاکستان اور بیرون ملک آن لائن کام کرتے ہیں۔",
    experience: "ہماری ٹیم میں ڈویلپرز، ڈیزائنرز اور ویڈیو ایڈیٹرز ہیں، نو خدمات ایک ہی جگہ اور طریقہ کار مراحل والا ہے۔",
    why_us: "اس لیے کہ یہاں نو خدمات ایک ہی چھت کے نیچے ملتی ہیں، الگ الگ لوگوں کے پیچھے نہیں بھاگنا پڑتا۔ نمونہ پہلے، آپ کی منظوری، پھر مراحل میں حوالگی۔",
    comparison: "موازنہ ضرور کریں، بس معیار، وقت پر حوالگی اور بعد کی مدد بھی دیکھیں، صرف قیمت نہیں۔ نمونہ پہلے دیکھ کر فیصلہ کریں۔",
    anger: "مجھے افسوس ہے، آپ کا غصہ سمجھ آتا ہے۔ بتائیے مسئلہ کیا ہوا، میں یہیں حل کرنے کی پوری کوشش کروں گی۔",
    hesitation: "آرام سے سوچ کر فیصلہ کریں، کوئی جلدی نہیں۔ جب تیار ہوں ہم یہیں ہیں، نمونہ دیکھ کر ہی آگے بڑھیں گے۔",
    previous_bad: "یہ سن کر افسوس ہوا۔ اسی لیے ہمارا طریقہ الگ ہے: نمونہ پہلے، ہر قدم پر منظوری، اور شرائط تحریری طور پر واضح۔",
    discount: "قیمت میں ہم صاف بات کرتے ہیں، چھپے چارجز نہیں۔ آپ کو رہنمائی، نمونہ، تبدیلیاں اور بعد کی مدد بھی ملتی ہے، صرف فائل نہیں۔",
    results: "ہم جھوٹے وعدے نہیں کرتے۔ درست سیٹ اپ دیتے ہیں: تیز موبائل ویب سائٹ، گوگل کی بنیاد، واٹس ایپ بٹن اور باقاعدہ پوسٹس جو پوچھ گچھ لائیں۔",
    hidden: "کوئی چھپا چارج نہیں ہوتا۔ دائرہ کار اور شرائط پہلے واضح ہوتی ہیں، اضافی کام آپ کی منظوری سے ہی ہوتا ہے۔",
    ownership: "جی، کام آپ کی ملکیت ہوتا ہے۔ اصل فائلیں اور مواد آپ کے حوالے کیا جاتا ہے، ڈومین اور ہوسٹنگ میں بھی رہنمائی ملتی ہے۔",
    contract: "جی، دائرہ کار، وقت، مراحل اور ادائیگی کی شرائط شروع سے پہلے تحریری طور پر واضح کر دی جاتی ہیں۔",
    human: "بالکل، آپ ٹیم سے سیدھا بات کر سکتے ہیں۔ نیچے واٹس ایپ بٹن دبائیے، تب تک میں یہیں رہنمائی کر دیتی ہوں۔",
    thanks: "بہت شکریہ!",
    fallback: "سمجھ گئی۔ ذرا تفصیل بتائیے، ویب سائٹ، سوشل میڈیا، لوگو یا ویڈیو؟ میں یہیں مکمل رہنمائی دوں گی۔",
  },
};

// Female voice selection: prefer that language's best female voice
// (Google voices first), avoid known male voices.
const FEMALE_VOICE_NAMES = [
  "aria", "jenny", "ana", "michelle", "emma", "ava", "allison", "susan",
  "zira", "samantha", "karen", "moira", "tessa", "fiona", "serena", "veena",
  "google uk english female", "google us english", "microsoft aria", "microsoft jenny",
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
    // Soft, clear, human-like female voices first (Hope-like feel):
    // neural/natural/online voices sound far less robotic than compact ones.
    if (/natural|neural/.test(name)) s += 8;
    if (name.includes("online")) s += 4;
    if (name.includes("premium") || name.includes("enhanced")) s += 4;
    if (name.includes("google")) s += 5;
    if (FEMALE_VOICE_NAMES.some((n) => name.includes(n))) s += 8;
    if (name.includes("female")) s += 6;
    if (MALE_VOICE_NAMES.some((n) => name.includes(n))) s -= 16;
    if (/compact|espeak|robot|eloquence|fred|albert|bad news/.test(name)) s -= 10;
    if (v.default) s += 1;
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
      about: "About Arxolon",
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
      trust: "I want to know more about Arxolon Technologies and how you work.",
      scam: "I have a concern before starting my project.",
      guarantee: "I want to ask about guarantee / process.",
      advance: "I want to ask about advance payment terms.",
      late: "I want to ask about delivery timeline.",
      quality: "I want to ask about work quality.",
      refund: "I want to ask about refund terms.",
      revision: "I want to ask about revisions.",
      support: "I want to ask about after-delivery support.",
      proof: "I want to see proof of your work.",
      real: "I want to verify Arxolon Technologies.",
      office: "I want to ask about your Lahore office.",
      experience: "I want to ask about your team and experience.",
      why_us: "Why should I choose Arxolon Technologies?",
      comparison: "I am comparing agencies for my project.",
      anger: "I have a complaint / issue.",
      hesitation: "I need some time to decide.",
      previous_bad: "I had a bad experience before.",
      discount: "I want to discuss price / discount for my project.",
      results: "I want to ask about results from your work.",
      hidden: "I want to ask about hidden charges.",
      ownership: "I want to ask about ownership of files / website.",
      contract: "I want to ask about agreement / contract.",
      human: "I want to talk to a human / your team.",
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
      trust:
        "That is a completely fair question — trust comes first. Arxolon Technologies is a real digital agency based in Model Town, Lahore. Our website shows our 9 services, team introduction, client reviews and full contact details. Work happens in milestones: you see progress and approve each step, so you are never kept in the dark.",
      scam:
        "I understand your concern, online scams are common. We keep nothing hidden: before starting, the scope, timeline and milestones are made clear, design previews are shown first, and we move ahead only after your approval. Our website, Lahore address, email and WhatsApp number are all public — please verify everything first, then decide.",
      guarantee:
        "We do not give false guarantees, and that itself is our honesty. What we do guarantee is our process: previews and progress shown first, changes made on your feedback, and the agreed work completed with files handed over to you. No agency can honestly guarantee Google rankings or sales — we speak clearly instead.",
      advance:
        "Your concern about advance payment is understandable. Our process is milestone-based, meaning work happens in small stages and you see progress at each stage. Payment terms are confirmed clearly in writing before the project starts, so there is no misunderstanding later. See the plan and preview first, satisfy yourself, then decide.",
      late:
        "Your worry about delay is valid, which is why we give a clear timeline at the start and keep showing progress in milestones. When your content and approvals come on time, a typical website is ready in 1 to 3 weeks. If anything changes, we inform you in advance — never sudden silence.",
      quality:
        "Quality is never compromised. The design preview is shown to you first, colours and layout are finalised with your approval, and everything is tested on mobile and other screens before handover. If something does not match your expectation, share your feedback and we improve it.",
      refund:
        "If the result does not match the agreed work, we first fix and improve it — that is our responsibility. Refund terms are confirmed in writing before the project starts, according to the scope, so there is no ambiguity on either side.",
      revision:
        "Yes, revisions are part of our process. You review the preview and give feedback on colours, wording or layout, and we refine it accordingly. A major change outside the original plan is discussed and clarified with you first.",
      support:
        "We stay with you even after delivery. If you have a question or a small update on your website, social media or design, our team guides you. Our aim is not just to sell work, but to build a long and trusted relationship.",
      proof:
        "Our website itself is the first proof: the Creative Showcase on the homepage, client reviews, details of all 9 services and our full Lahore address. Check everything first and satisfy yourself — if you want a sample similar to your industry, that can be shown too.",
      real:
        "Yes, Arxolon Technologies is a real agency based in Model Town, Lahore. Our website, email, phone and WhatsApp number are all public, and 9 services are available under one roof: websites, social media, apps, design, video and logos. Please verify first and then proceed — that is our principle.",
      office:
        "Our office is in Model Town Extension, Lahore, and the address is listed on our website. Along with Lahore clients, we work online with clients across Pakistan and abroad — meetings happen on WhatsApp and video calls.",
      experience:
        "Our team includes developers, designers and video editors, and 9 services are available in one place, so you do not have to chase different people. Our process is simple: understand your need first, show a preview, take your approval, and complete the work in milestones.",
      why_us:
        "Choose Arxolon because nine services sit under one roof — website, social media, design, video and logo — so you never chase different people. Our process is simple and clear: we understand your need first, show a preview, take your approval, and complete work in milestones. Being a real Lahore agency, communication is easy and replies are quick.",
      comparison:
        "Comparing is your right, please do. Just look beyond the cheapest price: check work quality, on-time delivery and support after handover. With us, design, development and marketing are done by one team, so your website, posts and logo all match one style. See a preview first, then decide — that is the best comparison.",
      anger:
        "I am sorry you faced this problem, and your frustration is completely understandable. Please tell me what happened — I will do my best to solve it right here. We respect every customer, and if there is a mistake, fixing it is our responsibility.",
      hesitation:
        "Of course, take your time and decide calmly, there is no pressure. Just remember that a good website and regular social media build customer trust, and every delay sends customers to competitors. Whenever you are ready, we are here — and we will start with a preview before anything else.",
      previous_bad:
        "I am sorry to hear that, such an experience should not happen to anyone. That is exactly why our process is different: work in milestones, preview shown first, your approval at every step, and terms confirmed in writing. Taking money while keeping you in the dark is not our way.",
      discount:
        "On price, we speak clearly and there are no hidden charges. What you receive is not just a website or a design file — it includes full guidance, preview, revisions and support after delivery. Tell us your requirement on WhatsApp and we will suggest the best solution for your budget, with a clear final quote.",
      results:
        "Your concern about results is valid. We do not make false promises, but we do give the right setup: a fast, mobile-friendly website, basic Google setup, a WhatsApp button so customers contact you directly, and regular social posts. Together these increase enquiries, and we keep you updated on progress at every step.",
      hidden:
        "There are no hidden charges at all. The agreed work, its price and terms are made clear before starting. If you later ask for something extra yourself, it is discussed and approved by you first before we proceed.",
      ownership:
        "Yes, the work belongs to you. Original logo files, website content and design are handed over to you. We also guide you on domain and hosting so you never stay dependent on anyone.",
      contract:
        "Yes. Before work starts, the scope, timeline, milestones and payment terms are confirmed in writing, so there is no misunderstanding on either side. This clear process is what builds trust.",
      human:
        "Of course, you can talk directly to our team. Tap the WhatsApp button below and you will get a reply from the real team. Until then, ask me anything — I am here to guide you.",
      thanks:
        "Thank you! If you have anything else to ask, type it here, or talk to us directly on WhatsApp — we will be happy to guide you.",
      fallback:
        "Understood. Tell me a little more — is your question about a website, social media, logo, video, or something else? I will guide you fully right here.",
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
      about: "About Arxolon",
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
      trust: "Mujhe Arxolon Technologies aur aap ke kaam ke tareeqay ke baare mein janna hai.",
      scam: "Project shuru karne se pehle mujhe ek fikar hai.",
      guarantee: "Mujhe guarantee / process ke baare mein poochna hai.",
      advance: "Mujhe advance payment ki sharaait poochni hain.",
      late: "Mujhe delivery timeline ke baare mein poochna hai.",
      quality: "Mujhe kaam ki quality ke baare mein poochna hai.",
      refund: "Mujhe refund ki sharaait poochni hain.",
      revision: "Mujhe revisions ke baare mein poochna hai.",
      support: "Mujhe delivery ke baad support ke baare mein poochna hai.",
      proof: "Mujhe aap ke kaam ka proof dekhna hai.",
      real: "Main Arxolon Technologies ki tasdeeq karna chahta hoon.",
      office: "Mujhe aap ke Lahore office ke baare mein poochna hai.",
      experience: "Mujhe aap ki team aur experience ke baare mein poochna hai.",
      why_us: "Main Arxolon Technologies hi kyun choose karoon?",
      comparison: "Main agencies ka comparison kar raha hoon.",
      anger: "Mujhe ek shikayat / masla hai.",
      hesitation: "Mujhe faisla karne ke liye kuch waqt chahiye.",
      previous_bad: "Mera pehle bura tajurba raha hai.",
      discount: "Mujhe price / discount ke baare mein baat karni hai.",
      results: "Mujhe aap ke kaam ke results ke baare mein poochna hai.",
      hidden: "Mujhe hidden charges ke baare mein poochna hai.",
      ownership: "Mujhe files / website ki malkiyat ke baare mein poochna hai.",
      contract: "Mujhe agreement / contract ke baare mein poochna hai.",
      human: "Mujhe insaan / aap ki team se baat karni hai.",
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
      trust:
        "Aap ka sawal bilkul durust hai — bharosa sab se pehle hota hai. Arxolon Technologies Model Town, Lahore mein qaim ek asal digital agency hai. Hamari website par 9 services, team ka taaruf, clients ki raaye aur rabte ki mukammal tafseel maujood hai. Kaam milestones mein hota hai: aap har step par progress dekhte aur manzoori dete hain, is liye aap ko andhere mein nahi rakha jata.",
      scam:
        "Main aap ki fikar samajhti hoon, online dhoke bohat hote hain. Hum koi chhupi hui baat nahi rakhte: shuru karne se pehle scope, time aur milestones wazeh kiye jate hain, design preview pehle dikhaya jata hai, aur aap ki manzoori ke baad aage barha jata hai. Hamari website, Lahore ka pata, email aur WhatsApp number sab public hain — pehle tasalli karein, phir faisla karein.",
      guarantee:
        "Hum jhooti guarantee nahi dete, yehi hamari imandari hai. Albatta process ki guarantee zaroor hai: preview aur progress pehle dikhai jati hai, aap ki raaye par tabdeeli hoti hai, aur tay shuda kaam mukammal karke files aap ke hawale ki jati hain. Google ranking ya sales ki koi agency sachhi guarantee nahi de sakti — hum saaf baat karte hain.",
      advance:
        "Advance payment ki fikar samajh aati hai. Hamara tareeqa milestones wala hai, yani kaam chhote hisson mein hota hai aur aap har stage ki progress dekhte hain. Payment ki sharaait project shuru hone se pehle tehreeri tor par wazeh kar di jati hain taake baad mein koi ghalat fehmi na ho. Pehle plan aur preview dekh kar tasalli karein, phir faisla karein.",
      late:
        "Der ki fikar durust hai, isi liye hum shuru mein wazeh time batate hain aur milestones mein progress dikhate rehte hain. Agar aap ki taraf se content aur manzoori waqt par mile to aam website 1 se 3 hafton mein tayyar ho jati hai. Kisi wajah se tabdeeli aaye to pehle se ittila di jati hai — achanak khamoshi nahi hoti.",
      quality:
        "Quality par samjhota nahi hota. Design preview pehle aap ko dikhaya jata hai, colours aur layout aap ki manzoori se tay hote hain, aur mobile samait har screen par test karke hawale kiya jata hai. Agar kuch aap ki tawaqqu ke mutabiq na ho to raaye dein, hum use behtar banate hain.",
      refund:
        "Agar tay shuda kaam ke mutabiq nateeja na mile to pehle hum use durust aur behtar karte hain — ye hamari zimmedari hai. Refund ki sharaait project shuru hone se pehle scope ke hisaab se tehreeri tor par wazeh kar di jati hain, taake dono taraf koi ibham na rahe.",
      revision:
        "Ji bilkul, revision hamare process ka hissa hai. Preview dekh kar aap colours, wording ya layout par raaye dete hain aur hum us ke mutabiq behtar banate hain. Bari tabdeeli jo asal plan se bahir ho, us par pehle aap se baat karke wazeh kar diya jata hai.",
      support:
        "Kaam hawale karne ke baad bhi hum saath rehte hain. Website, social media ya design mein koi sawal ya chhoti tabdeeli ho to hamari team rehnumai karti hai. Hamara maqsad sirf kaam bechna nahi, lamba aur qabil-e-bharosa talluq banana hai.",
      proof:
        "Saboot ke liye hamari website hi sab se pehli jagah hai: homepage par Creative Showcase, clients ki raaye, 9 services ki tafseel aur Lahore ka mukammal pata maujood hai. Pehle sab dekh kar tasalli karein — apni industry jaisa sample chahiye ho to woh bhi dikhaya ja sakta hai.",
      real:
        "Ji, Arxolon Technologies ek asal agency hai, Model Town, Lahore mein qaim hai. Hamari website, email, phone aur WhatsApp number sab public hain aur 9 services ek hi chhat ke neeche milti hain: website, social media, app, design, video aur logo. Aap tasalli karke hi aage barhein — yehi hamara usool hai.",
      office:
        "Hamara office Model Town Extension, Lahore mein hai aur pata website par darj hai. Lahore ke clients ke saath saath hum poore Pakistan aur bahir ke clients ke saath online kaam karte hain — meetings WhatsApp aur video call par ho jati hain.",
      experience:
        "Hamari team mein developers, designers aur video editors shamil hain aur 9 services ek hi jagah milti hain, is liye aap ko alag alag logon ke peeche nahi bhagna parta. Hamara tareeqa saada hai: pehle zaroorat samajhna, phir preview dikhana, aap ki manzoori, aur milestones mein kaam mukammal karna.",
      why_us:
        "Arxolon is liye ke yahan 9 services ek hi chhat ke neeche milti hain — website, social media, design, video aur logo — aap ko alag alag logon ke peeche nahi bhagna parta. Hamara tareeqa saada aur saaf hai: pehle zaroorat samajhte hain, preview dikhate hain, aap ki manzoori lete hain aur milestones mein kaam mukammal karte hain. Lahore ki asal agency hone ki wajah se rabta asaan aur jawab jaldi milta hai.",
      comparison:
        "Comparison karna aap ka haq hai, zaroor karein. Bas sirf sasta hona na dekhein: kaam ki quality, waqt par delivery aur hawale ke baad support bhi dekhein. Hamare yahan design, development aur marketing ek hi team karti hai, is liye aap ki website, posts aur logo sab ek hi style mein bante hain. Preview pehle dekh kar phir faisla karein — yehi sab se acha comparison hai.",
      anger:
        "Mujhe afsos hai ke aap ko pareshani hui, aap ka gussa bilkul samajh aata hai. Bataein masla kya hua — main yahin use hal karne ki poori koshish karoon gi. Hum apne har customer ki izzat karte hain aur ghalti ho to use durust karna hamari zimmedari hai.",
      hesitation:
        "Bilkul, aaram se soch kar faisla karein, koi jaldi nahi. Bas itna yaad rakhein ke achi website aur regular social media se customer ka bharosa barhta hai, aur jitni der hoti hai utne customers competitors ke paas jate hain. Jab tayyar hon, hum yahin hain — aur shuruaat preview dekh kar hi hogi.",
      previous_bad:
        "Ye sun kar afsos hua, aisa tajurba kisi ke saath nahi hona chahiye. Isi liye hamara tareeqa alag hai: kaam milestones mein hota hai, preview pehle dikhaya jata hai, har step par aap ki manzoori li jati hai aur sharaait tehreeri tor par wazeh hoti hain. Aap ko andhere mein rakh kar paisay lena hamara tareeqa nahi hai.",
      discount:
        "Price ke muamle mein hum saaf baat karte hain, chhupe hue charges nahi hote. Aap ko jo milta hai woh sirf website ya design file nahi — mukammal rehnumai, preview, revisions aur hawale ke baad support bhi shamil hota hai. WhatsApp par apni zaroorat bataein, hum aap ke budget ke hisaab se behtareen hal tajweez karein ge, saaf final quote ke saath.",
      results:
        "Result ki fikar durust hai. Hum jhoote waade nahi karte, albatta durust setup zaroor dete hain: fast aur mobile-friendly website, Google ke liye basic setup, WhatsApp button taake customer seedha rabta kare, aur regular social posts. Yehi cheezein mil kar enquiries barhati hain, aur hum har step par aap ko progress batate rehte hain.",
      hidden:
        "Koi chhupa hua charge nahi hota. Jo kaam tay hota hai, usi ki price aur sharaait shuru se pehle wazeh kar di jati hain. Agar baad mein aap khud koi izafi cheez mangein to pehle aap ko bata kar aur manzoori le kar hi aage barha jata hai.",
      ownership:
        "Ji, kaam aap ki malkiyat hota hai. Logo ki asal files, website ka content aur design aap ke hawale kiya jata hai. Domain aur hosting ke muamle mein bhi hum rehnumai karte hain taake aap kisi ke mohtaj na rahein.",
      contract:
        "Ji, kaam shuru karne se pehle scope, time, milestones aur payment ki sharaait tehreeri tor par wazeh kar di jati hain taake dono taraf koi ghalat fehmi na ho. Yehi saaf tareeqa bharosa banata hai.",
      human:
        "Bilkul, aap hamari team se seedha baat kar sakte hain. Neeche WhatsApp button dabayein, wahan aap ko asal team se jawab milega. Tab tak jo poochna hai, main yahin rehnumai kar deti hoon.",
      thanks:
        "Bohat shukriya! Agar aur kuch poochna ho to yahin likh dein, ya seedha WhatsApp par baat kar lein — hum khushi se guide karein ge.",
      fallback:
        "Samajh gayi. Zara tafseel se bataein ke aap ko website, social media, logo, video ya kisi aur cheez ke baare mein janna hai — main yahin aap ko mukammal rehnumai doon gi.",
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

  if (has("gussa", "naraz", "shikayat", "complaint", "angry", "worst", "bekar", "bekaar", "kharab service", "غصہ", "ناراض", "شکایت", "بیکار"))
    return { key: "anger" };
  if (has("pehle dhoka", "pehle agency", "pehle wala", "bura tajurba", "bad experience", "cheated before", "پہلے دھوکا", "برا تجربہ"))
    return { key: "previous_bad", link: { to: "/about", labelKey: "about" } };
  if (has("why choose", "why you", "kyun choose", "kyun aap", "aap hi kyun", "why arxolon", "کیوں آپ", "آپ ہی کیوں"))
    return { key: "why_us", link: { to: "/about", labelKey: "about" } };
  if (has("comparison", "compare", "comparing", "cheaper", "dusri agency", "doosri agency", "freelancer", "sasta wala", "sasti agency", "competitor", "موازنہ", "دوسری ایجنسی"))
    return { key: "comparison" };
  if (has("hidden charge", "hidden charges", "chhupa charge", "chhupe charges", "extra charge", "چھپا چارج", "اضافی چارج"))
    return { key: "hidden" };
  if (has("discount", "mehnga hai", "bohat mehnga", "sasta karo", "kam karo", "رعایت", "مہنگا ہے", "سستا کرو"))
    return { key: "discount" };
  if (has("ownership", "malkiyat", "meri hogi", "mera hoga", "domain kis", "hosting kis", "files milein", "files milengi", "ملکیت", "میری ہوگی", "فائلیں ملیں"))
    return { key: "ownership" };
  if (has("contract", "agreement", "likha hua", "tehreeri", "معاہدہ", "تحریری"))
    return { key: "contract" };
  if (has("result milega", "results", "sales ayegi", "sale ayegi", "customer ayega", "customers ayenge", "faida hoga", "نتیجہ ملے گا", "فائدہ ہوگا", "گاہک آئے گا"))
    return { key: "results" };
  if (has("soch kar", "soch ke", "baad mein bata", "baad main bata", "family se", "ghar walon se", "mashwara kar", "think about it", "سوچ کر", "بعد میں بتاؤں", "مشورہ"))
    return { key: "hesitation" };
  if (has("insaan se baat", "insan se baat", "human", "owner se baat", "team se baat", "real person", "انسان سے بات", "ٹیم سے بات"))
    return { key: "human" };

  // Trust / concern topics first: the agent deals with these itself, in the
  // customer's own language, instead of pushing every question to contact.
  if (has("scam", "fraud", "dhoka", "dhokha", "fraud hai", "loot", "paisa kha", "paisa le kar", "bhag jao", "bhag jayenge", "fake agency", "دھوکا", "فراڈ", "پیسے کھا"))
    return { key: "scam", link: { to: "/about", labelKey: "about" } };
  if (has("refund", "paisa wapas", "paise wapas", "money back", "wapas milega", "واپسی", "پیسے واپس", "رقم واپس"))
    return { key: "refund" };
  if (has("advance", "advance payment", "pehle paisa", "pehle payment", "advance dena", "ایڈوانس", "پہلے ادائیگی"))
    return { key: "advance" };
  if (has("guarantee", "garantee", "warranty", "guaranteed", "ضمانت", "گارنٹی", "وارنٹی"))
    return { key: "guarantee" };
  if (has("trust", "bharosa", "aitbaar", "aitbar", "yakeen kaise", "yaqeen kaise", "trusted", "reliable", "اعتماد", "بھروسا", "یقین کیسے", "قابل اعتماد"))
    return { key: "trust", link: { to: "/about", labelKey: "about" } };
  if (has("real agency", "asli agency", "real hai", "asli hai", "sach mein hai", "agency hai ya", "real ho", "اصل ایجنسی", "اصلی ہے", "سچ میں"))
    return { key: "real", link: { to: "/about", labelKey: "about" } };
  if (has("proof", "saboot", "sabot", "evidence", "ثبوت"))
    return { key: "proof", link: { to: "/about", labelKey: "about" } };
  if (has("experience", "tajurba", "tajruba", "kab se hai", "kab se ho", "kitne saal", "kitna experience", "since when", "how long have you", "تجربہ", "کب سے", "کتنے سال"))
    return { key: "experience", link: { to: "/about", labelKey: "about" } };
  if (has("office kahan", "office kaha", "daftar kahan", "your office", "office hai", "دفتر کہاں", "آفس کہاں"))
    return { key: "office" };
  if (has("late delivery", "delivery late", "der ho", "deri ho", "late ho jayega", "waqt par milega", "time par milega", "on time", "دیر ہو", "وقت پر ملے گا"))
    return { key: "late" };
  if (has("quality", "quality kaisi", "kaam kaisa hoga", "acha kaam", "معیار", "کوالٹی"))
    return { key: "quality" };
  if (has("revision", "revisions", "tabdeeli ho", "change ho sakta", "changes", "pasand na aaya", "pasand na aya", "تبدیلی", "پسند نہ آیا"))
    return { key: "revision" };
  if (has("support milegi", "support milega", "after delivery", "baad mein support", "baad main madad", "maintenance", "سپورٹ", "بعد میں مدد"))
    return { key: "support" };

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
    wa: ["price", "discount", "contact", "start", "human"].includes(d.key) ? waLink(topic) : undefined,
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

  // Preload the voice list so the best natural female voice is ready
  // before the first call starts (voices load async on mobile Chrome).
  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    const load = () => window.speechSynthesis.getVoices();
    load();
    window.speechSynthesis.addEventListener?.("voiceschanged", load);
    return () =>
      window.speechSynthesis.removeEventListener?.("voiceschanged", load);
  }, []);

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
        // Soft, clear, unhurried pace (Hope-like): slightly slower than
        // default with a gentle pitch, never shrill or robotic.
        utter.rate = speakLang === "ur" ? 0.94 : 0.96;
        utter.pitch = 1.08;
        utter.volume = 1;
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

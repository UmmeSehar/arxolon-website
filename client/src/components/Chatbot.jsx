import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Bot, X, Send, MessageCircle, Phone, PhoneOff } from "lucide-react";

// Arxolon Technologies — free smart FAQ chatbot (no paid API, all in code)
// Select Language: English (default) + 19 more world languages (20 total).
// Voice answers in every language; auto-detect switches without selection.
// Keyword matching understands English + Roman Urdu in every language.
// Price rule: never quote a price — always direct to WhatsApp contact.

const WA = "https://wa.me/923241282633";

const LANGS = [
  { id: "en", label: "English" },
  { id: "ur", label: "Urdu" },
  { id: "es", label: "Español" },
  { id: "ar", label: "العربية" },
  { id: "tr", label: "Türkçe" },
  { id: "fr", label: "Français" },
  { id: "de", label: "Deutsch" },
  { id: "hi", label: "हिन्दी" },
  { id: "bn", label: "বাংলা" },
  { id: "pt", label: "Português" },
  { id: "it", label: "Italiano" },
  { id: "nl", label: "Nederlands" },
  { id: "ru", label: "Русский" },
  { id: "zh", label: "中文" },
  { id: "ja", label: "日本語" },
  { id: "ko", label: "한국어" },
  { id: "id", label: "Bahasa Indonesia" },
  { id: "ms", label: "Bahasa Melayu" },
  { id: "fa", label: "فارسی" },
  { id: "ps", label: "پښتو" },
];

// Voice call mode: free browser speech recognition + speech synthesis (no paid API).
const VOICE_LOCALE = {
  en: "en-US",
  ur: "ur-PK",
  es: "es-ES",
  ar: "ar-SA",
  tr: "tr-TR",
  fr: "fr-FR",
  de: "de-DE",
  hi: "hi-IN",
  bn: "bn-BD",
  pt: "pt-BR",
  it: "it-IT",
  nl: "nl-NL",
  ru: "ru-RU",
  zh: "zh-CN",
  ja: "ja-JP",
  ko: "ko-KR",
  id: "id-ID",
  ms: "ms-MY",
  fa: "fa-IR",
  ps: "ps-AF",
};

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
  es: {
    call: "Llamada de voz",
    endCall: "Finalizar llamada",
    listening: "Escuchando… habla ahora",
    speaking: "Hablando… habla para interrumpir",
    unsupported:
      "La llamada de voz no es compatible con este navegador. Usa Chrome o escribe tu pregunta abajo.",
    denied:
      "El acceso al micrófono fue bloqueado. Permite el micrófono o escribe tu pregunta abajo.",
  },
  ar: {
    call: "مكالمة صوتية",
    endCall: "إنهاء المكالمة",
    listening: "أستمع… تحدث الآن",
    speaking: "أتحدث… تحدث للمقاطعة",
    unsupported:
      "المكالمة الصوتية غير مدعومة في هذا المتصفح. استخدم Chrome أو اكتب سؤالك بالأسفل.",
    denied:
      "تم حظر الوصول إلى الميكروفون. اسمح بالميكروفون أو اكتب سؤالك بالأسفل.",
  },
  tr: {
    call: "Sesli arama",
    endCall: "Aramayı Bitir",
    listening: "Dinliyorum… şimdi konuşun",
    speaking: "Konuşuyorum… bölmek için konuşun",
    unsupported:
      "Sesli arama bu tarayıcıda desteklenmiyor. Lütfen Chrome kullanın veya sorunuzu aşağıya yazın.",
    denied:
      "Mikrofon erişimi engellendi. Lütfen mikrofona izin verin veya sorunuzu aşağıya yazın.",
  },
  fr: {
    call: "Appel vocal",
    endCall: "Terminer l'appel",
    listening: "À l'écoute… parlez maintenant",
    speaking: "Je parle… parlez pour interrompre",
    unsupported:
      "L'appel vocal n'est pas pris en charge dans ce navigateur. Utilisez Chrome ou écrivez votre question ci-dessous.",
    denied:
      "L'accès au microphone a été bloqué. Autorisez le microphone ou écrivez votre question ci-dessous.",
  },
  de: {
    call: "Sprachanruf",
    endCall: "Anruf beenden",
    listening: "Ich höre zu… sprechen Sie jetzt",
    speaking: "Ich spreche… sprechen Sie zum Unterbrechen",
    unsupported:
      "Sprachanrufe werden in diesem Browser nicht unterstützt. Bitte verwenden Sie Chrome oder schreiben Sie Ihre Frage unten.",
    denied:
      "Der Mikrofonzugriff wurde blockiert. Bitte erlauben Sie das Mikrofon oder schreiben Sie Ihre Frage unten.",
  },
  hi: { call:"वॉइस कॉल", endCall:"कॉल खत्म करें", listening:"सुन रही हूँ… बोलिए", speaking:"बोल रही हूँ… बीच में बोल सकते हैं", unsupported:"इस ब्राउज़र में वॉइस कॉल सपोर्ट नहीं है। Chrome इस्तेमाल करें या नीचे सवाल लिखें।", denied:"माइक्रोफ़ोन की अनुमति ब्लॉक हो गई है। माइक्रोफ़ोन allow करें या नीचे सवाल लिखें।" },
  bn: { call:"ভয়েস কল", endCall:"কল শেষ করুন", listening:"শুনছি… বলুন", speaking:"বলছি… মাঝখানে বলতে পারেন", unsupported:"এই ব্রাউজারে ভয়েস কল সাপোর্ট নেই। Chrome ব্যবহার করুন বা নিচে প্রশ্ন লিখুন।", denied:"মাইক্রোফোনের অনুমতি ব্লক হয়ে গেছে। মাইক্রোফোন allow করুন বা নিচে প্রশ্ন লিখুন।" },
  pt: { call:"Chamada de voz", endCall:"Encerrar chamada", listening:"Ouvindo… fale agora", speaking:"Falando… fale para interromper", unsupported:"A chamada de voz não é compatível com este navegador. Use o Chrome ou escreva sua pergunta abaixo.", denied:"O acesso ao microfone foi bloqueado. Permita o microfone ou escreva sua pergunta abaixo." },
  it: { call:"Chiamata vocale", endCall:"Termina chiamata", listening:"In ascolto… parla ora", speaking:"Sto parlando… parla per interrompere", unsupported:"La chiamata vocale non è supportata in questo browser. Usa Chrome o scrivi la tua domanda qui sotto.", denied:"L'accesso al microfono è stato bloccato. Consenti il microfono o scrivi la tua domanda qui sotto." },
  nl: { call:"Spraakgesprek", endCall:"Gesprek beëindigen", listening:"Ik luister… spreek nu", speaking:"Ik spreek… spreek om te onderbreken", unsupported:"Spraakgesprekken worden niet ondersteund in deze browser. Gebruik Chrome of typ je vraag hieronder.", denied:"Toegang tot de microfoon is geblokkeerd. Sta de microfoon toe of typ je vraag hieronder." },
  ru: { call:"Голосовой звонок", endCall:"Завершить звонок", listening:"Слушаю… говорите", speaking:"Говорю… говорите, чтобы прервать", unsupported:"Голосовой звонок не поддерживается в этом браузере. Используйте Chrome или напишите вопрос ниже.", denied:"Доступ к микрофону заблокирован. Разрешите микрофон или напишите вопрос ниже." },
  zh: { call:"语音通话", endCall:"结束通话", listening:"正在听…请说话", speaking:"正在说…说话即可打断", unsupported:"此浏览器不支持语音通话。请使用 Chrome，或在下方输入您的问题。", denied:"麦克风访问被阻止。请允许麦克风，或在下方输入您的问题。" },
  ja: { call:"音声通話", endCall:"通話を終了", listening:"聞いています…話してください", speaking:"話しています…話せば中断できます", unsupported:"このブラウザでは音声通話に対応していません。Chrome を使うか、下に質問を入力してください。", denied:"マイクへのアクセスがブロックされました。マイクを許可するか、下に質問を入力してください。" },
  ko: { call:"음성 통화", endCall:"통화 종료", listening:"듣고 있어요… 말씀하세요", speaking:"말하고 있어요… 말씀하시면 중단됩니다", unsupported:"이 브라우저에서는 음성 통화가 지원되지 않습니다. Chrome을 사용하거나 아래에 질문을 입력하세요.", denied:"마이크 접근이 차단되었습니다. 마이크를 허용하거나 아래에 질문을 입력하세요." },
  id: { call:"Panggilan suara", endCall:"Akhiri panggilan", listening:"Mendengarkan… silakan bicara", speaking:"Sedang bicara… bicara untuk menyela", unsupported:"Panggilan suara tidak didukung di browser ini. Gunakan Chrome atau ketik pertanyaan Anda di bawah.", denied:"Akses mikrofon diblokir. Izinkan mikrofon atau ketik pertanyaan Anda di bawah." },
  ms: { call:"Panggilan suara", endCall:"Tamatkan panggilan", listening:"Mendengar… sila bercakap", speaking:"Sedang bercakap… bercakap untuk menyampuk", unsupported:"Panggilan suara tidak disokong dalam pelayar ini. Gunakan Chrome atau taip soalan anda di bawah.", denied:"Akses mikrofon disekat. Benarkan mikrofon atau taip soalan anda di bawah." },
  fa: { call:"تماس صوتی", endCall:"پایان تماس", listening:"گوش می‌دهم… صحبت کنید", speaking:"صحبت می‌کنم… برای قطع کردن صحبت کنید", unsupported:"تماس صوتی در این مرورگر پشتیبانی نمی‌شود. از Chrome استفاده کنید یا پرسش خود را پایین بنویسید.", denied:"دسترسی به میکروفون مسدود شده است. میکروفون را اجازه دهید یا پرسش خود را پایین بنویسید." },
  ps: { call:"غږیز زنګ", endCall:"زنګ پای ته ورسوئ", listening:"اورم… خبرې وکړئ", speaking:"خبرې کوم… د پرې کولو لپاره خبرې وکړئ", unsupported:"په دې براوزر کې غږیز زنګ نه ملاتړ کېږي. Chrome وکاروئ یا لاندې خپله پوښتنه ولیکئ.", denied:"مایکروفون ته لاسرسی بند شوی دی. مایکروفون اجازه ورکړئ یا لاندې پوښتنه ولیکئ." },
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
  es: "¡Claro! Ahora hablaré en español. ¿En qué puedo ayudarte?",
  ar: "بالتأكيد! سأتحدث بالعربية الآن. كيف يمكنني مساعدتك؟",
  tr: "Tabii! Artık Türkçe konuşacağım. Size nasıl yardımcı olabilirim?",
  fr: "Bien sûr ! Je vais parler en français maintenant. Comment puis-je vous aider ?",
  de: "Natürlich! Ich spreche jetzt Deutsch. Wie kann ich Ihnen helfen?",
  hi: "ठीक है! अब मैं आपसे हिन्दी में बात करूँगी। बताइए, मैं आपकी क्या मदद कर सकती हूँ?",
  bn: "ঠিক আছে! এখন আমি আপনার সঙ্গে বাংলায় কথা বলব। বলুন, আমি কীভাবে সাহায্য করতে পারি?",
  pt: "Claro! Agora vou falar em português. Como posso ajudar você?",
  it: "Certo! Ora parlerò in italiano. Come posso aiutarti?",
  nl: "Natuurlijk! Ik spreek nu Nederlands. Hoe kan ik je helpen?",
  ru: "Конечно! Теперь я буду говорить по-русски. Чем могу помочь?",
  zh: "好的！我现在用中文和您说话。我能帮您什么？",
  ja: "かしこまりました！これからは日本語で話します。どのようにお手伝いできますか？",
  ko: "네! 이제 한국어로 말씀드리겠습니다. 무엇을 도와드릴까요?",
  id: "Tentu! Sekarang saya akan berbicara dalam Bahasa Indonesia. Bagaimana saya bisa membantu?",
  ms: "Sudah tentu! Sekarang saya akan bercakap dalam Bahasa Melayu. Bagaimana saya boleh membantu?",
  fa: "حتماً! حالا به فارسی صحبت می‌کنم. چطور می‌توانم کمک کنم؟",
  ps: "ښه ده! اوس به زه په پښتو خبرې وکړم. څنګه مرسته کولای شم؟",
};

// Auto language switch: "Urdu mein baat karo", "speak in Urdu", "reply in
// Spanish", "Türkçe konuş" etc. switch without using the language buttons.
const LANG_NAMES = [
  ["ur", ["urdu", "اردو"]],
  ["en", ["english", "angrezi", "inglish", "انگریزی", "ingilizce", "inglés", "ingles", "anglais", "englisch"]],
  ["es", ["spanish", "español", "espanol", "spanisch", "ispanyolca", "espagnol"]],
  ["ar", ["arabic", "العربية", "عربي", "arabisch", "arapça", "arapca", "árabe", "arabe"]],
  ["tr", ["turkish", "türkçe", "turkce", "turco", "türkisch", "turc"]],
  ["fr", ["french", "français", "francais", "französisch", "francés", "frances", "fransızca"]],
  ["de", ["german", "deutsch", "alemán", "aleman", "almanca", "allemand"]],
  ["hi", ["hindi", "हिन्दी", "हिंदी"]],
  ["bn", ["bengali", "bangla", "বাংলা"]],
  ["pt", ["portuguese", "português", "portugues"]],
  ["it", ["italian", "italiano"]],
  ["nl", ["dutch", "nederlands"]],
  ["ru", ["russian", "русский", "russisch"]],
  ["zh", ["chinese", "中文", "mandarin"]],
  ["ja", ["japanese", "日本語"]],
  ["ko", ["korean", "한국어"]],
  ["id", ["indonesian", "bahasa indonesia"]],
  ["ms", ["malay", "bahasa melayu"]],
  ["fa", ["persian", "farsi", "فارسی"]],
  ["ps", ["pashto", "پښتو"]],
];
const LANG_INTENT = [
  "speak", "talk", "reply", "answer", "switch", "change", "chat",
  "baat", "bolo", "bolain", "bolen", "batao", "jawab", "karo", "karein", "karain",
  "zubaan", "zaban", "language", "please",
  "konuş", "konus", "dilinde",
  "habla", "hablar", "responde", "idioma",
  "parle", "parler", "réponds", "reponds", "langue",
  "sprich", "sprechen", "antworte", "sprache",
  "تحدث", "تكلم", "لغة", "باللغة", "बात", "बोलो", "ভাষা", "বলুন", "fala", "falar", "idioma", "parla", "parlare", "lingua", "spreek", "taal", "говори", "язык", "说", "语言", "話して", "言語", "말해", "언어", "bicara", "bahasa", "bercakap", "صحبت", "زبان", "خبرې", "ژبه",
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
  en: [["how are you", 4], ["what services", 3], ["tell me", 3], ["i want", 3], ["i need", 3], ["how much", 3], ["your number", 3], ["thank you", 3], ["hello", 3], ["please", 2], ["price", 2], ["services", 2], ["website", 1], ["logo", 1], ["video", 1], ["contact", 1]],
  ur: [["assalam o alaikum", 5], ["assalamualaikum", 5], ["kya haal", 4], ["kaise ho", 4], ["kaisay ho", 4], ["banwani", 4], ["banwana", 4], ["chup karo", 4], ["number batao", 4], ["mujhe", 3], ["mujhay", 3], ["muje", 3], ["chahiye", 3], ["chahye", 3], ["chaiye", 3], ["batao", 3], ["bataein", 3], ["bataen", 3], ["batayein", 3], ["karwana", 3], ["karwani", 3], ["theek hai", 3], ["theek", 2], ["shukriya", 3], ["kitna", 2], ["kitni", 2], ["kitne", 2], ["aap", 2], ["ap", 1], ["ruko", 2], ["kya", 2], ["hai", 1], ["hain", 2], ["kaise", 2], ["kaisay", 2], ["liye", 2], ["apne", 2], ["apnay", 2], ["apni", 2], ["baare", 2], ["bare", 1], ["mein", 1], ["sakte", 2], ["sakty", 2], ["karna", 2], ["karni", 2], ["bana", 1], ["nahi", 2], ["nahin", 2], ["aur", 1], ["bhi", 1], ["mera", 2], ["meri", 2], ["hamari", 2], ["hamara", 2], ["yeh", 1], ["ye", 1], ["woh", 1], ["wo", 1], ["kuch", 1], ["sab", 1], ["abhi", 1], ["phir", 1], ["acha", 1], ["accha", 1], ["detail batao", 4], ["tafseel", 3], ["maloomat", 3]],
  es: [["cómo estás", 5], ["como estas", 5], ["qué tal", 4], ["que tal", 4], ["hola", 4], ["quiero", 3], ["necesito", 3], ["precio", 3], ["cuánto", 3], ["cuanto", 3], ["servicios", 3], ["gracias", 3], ["por favor", 3], ["dime", 3], ["número", 3], ["sitio web", 3], ["tienda", 3], ["numero", 2], ["para mi", 2], ["negocio", 3], ["quiero una", 3], ["cuesta", 3]],
  ar: [["marhaba", 5], ["kaifa halak", 5], ["kayf halak", 5], ["ahlan", 4], ["shukran", 4], ["urid", 3], ["ana", 1], ["min fadlak", 3], ["kam", 1], ["saaer", 3], ["khadamat", 3], ["raqam", 3], ["mawqi", 3]],
  tr: [["merhaba", 5], ["nasılsın", 5], ["nasilsin", 5], ["istiyorum", 3], ["fiyat", 3], ["ne kadar", 3], ["hizmet", 3], ["teşekkür", 3], ["tesekkur", 3], ["lütfen", 3], ["lutfen", 3], ["numara", 3], ["söyle", 3], ["web sitesi", 3], ["benim", 2], ["icin", 2], ["istiyorum", 3], ["anlat", 3]],
  fr: [["bonjour", 5], ["comment allez", 5], ["je voudrais", 4], ["s'il vous plaît", 4], ["je veux", 3], ["combien", 3], ["prix", 3], ["merci", 3], ["numéro", 3], ["site web", 3], ["services", 2], ["numero", 2], ["pour mon", 3], ["entreprise", 3], ["je cherche", 3]],
  de: [["wie geht", 5], ["guten tag", 5], ["ich möchte", 4], ["ich moechte", 4], ["wie viel", 3], ["preis", 3], ["danke", 3], ["nummer", 3], ["leistungen", 3], ["hallo", 3], ["bitte", 2], ["website", 1], ["fur mein", 2], ["fuer mein", 2], ["geschaft", 3], ["ich brauche", 3]],
  hi: [["namaste", 5], ["kaise hain", 4], ["mujhe chahiye", 3], ["kitna hoga", 3], ["dhanyavaad", 4], ["shukriya", 2], ["website banwani", 3]],
  bn: [["kemon achen", 5], ["ami chai", 3], ["koto hobe", 3], ["dhonnobad", 4], ["website banate", 3]],
  pt: [["olá", 4], ["ola", 3], ["como você está", 5], ["quero", 3], ["preciso", 3], ["quanto custa", 4], ["preço", 3], ["obrigado", 3], ["obrigada", 3], ["serviços", 3], ["número", 2]],
  it: [["ciao", 4], ["come stai", 5], ["vorrei", 3], ["voglio", 3], ["quanto costa", 4], ["prezzo", 3], ["grazie", 3], ["servizi", 3], ["numero", 2]],
  nl: [["hallo", 3], ["hoe gaat het", 5], ["ik wil", 3], ["wat kost", 4], ["prijs", 3], ["dank je", 3], ["diensten", 3], ["nummer", 2]],
  ru: [["privet", 5], ["kak dela", 4], ["ya khochu", 3], ["skolko stoit", 4], ["tsena", 3], ["spasibo", 4], ["uslugi", 3], ["nomer", 2]],
  zh: [["ni hao", 5], ["wo xiang", 3], ["duo shao qian", 4], ["xie xie", 4], ["fuwu", 3]],
  ja: [["konnichiwa", 5], ["arigatou", 4], ["arigato", 4], ["ikura", 3], ["hoshii", 3]],
  ko: [["annyeong", 5], ["annyeonghaseyo", 5], ["gamsahamnida", 4], ["eolma", 3], ["wonhaeyo", 3]],
  id: [["halo", 3], ["apa kabar", 5], ["saya ingin", 3], ["saya mau", 3], ["berapa harga", 4], ["terima kasih", 4], ["layanan", 3], ["nomor", 2]],
  ms: [["apa khabar", 5], ["saya ingin", 3], ["saya mahu", 3], ["berapa harga", 4], ["terima kasih", 4], ["perkhidmatan", 3], ["nombor", 2]],
  fa: [["salam", 3], ["chetori", 4], ["mikham", 3], ["gheymat", 3], ["mamnun", 4], ["khadamat", 3]],
  ps: [["salam", 2], ["tsanga ye", 5], ["ghwaram", 3], ["manana", 4], ["khedmatuna", 3]],
};
const ARABIC_WORDS = ["مرحبا", "كيف حالك", "كيف", "شكرا", "أهلا", "اهلا", "هل", "أريد", "اريد", "عندكم", "خدماتكم", "خدمات", "رقم", "سعر", "موقع", "ما هي", "صباح الخير", "مساء الخير"];
const URDU_SCRIPT_WORDS = ["آپ", "کیسے", "ہیں", "مجھے", "چاہیے", "بتائیں", "کتنا", "کتنی", "میرا", "میری", "ہماری", "نمبر", "شکریہ", "ویب سائٹ", "بنانی", "کرنا", "ہے", "ہو"];

function detectSpokenLanguage(raw, currentLang) {
  const text = (raw || "").trim();
  if (!text) return null;
  // Script detection first: each script maps straight to its language.
  if (/[\u3040-\u30FF]/.test(text)) return "ja"; // Hiragana/Katakana
  if (/[\uAC00-\uD7AF]/.test(text)) return "ko"; // Hangul
  if (/[\u4E00-\u9FFF]/.test(text)) return "zh"; // Han
  if (/[\u0900-\u097F]/.test(text)) return "hi"; // Devanagari
  if (/[\u0980-\u09FF]/.test(text)) return "bn"; // Bengali
  if (/[\u0400-\u04FF]/.test(text)) return "ru"; // Cyrillic
  // Pashto-specific letters, then Persian, then Urdu, then Arabic.
  if (/[ښږړڼېۍ]/.test(text)) return "ps";
  if (/[گچپژ]/.test(text) && /(می|نمی|است|شما|من|چه|قیمت|خدمات)/.test(text)) return "fa";
  // Urdu-specific letters only exist in Urdu, never in Arabic.
  if (/[ےھٹڈڑچپگں]/.test(text)) return "ur";
  const arabicChars = (text.match(/[\u0600-\u06FF]/g) || []).length;
  if (arabicChars >= 2) {
    if (/(سلام|قیمت|خدمات|وب‌سایت|می‌خواهم|چطور|ممنون)/.test(text) && /[گچپژ]/.test(text)) return "fa";
    if (/(سلام|بیه|خدمتونه|څنګه|مننه|غواړم)/.test(text) && /[ښږړڼېۍ]/.test(text)) return "ps";
    const norm = normalizeText(text);
    const arScore = ARABIC_WORDS.filter((w) => norm.includes(normalizeText(w))).length;
    const urScore = URDU_SCRIPT_WORDS.filter((w) => norm.includes(normalizeText(w))).length;
    if (urScore > arScore) return "ur";
    // Already in Urdu and nothing clearly Arabic: stay in Urdu.
    if (currentLang === "ur" && arScore < 2) return "ur";
    return "ar";
  }
  const q = normalizeText(text);
  const tokens = new Set(q.split(/[^a-zà-ÿğışçöüñãõâêôçàèé]+/i).filter(Boolean));
  const scores = {};
  for (const [id, signals] of Object.entries(LANG_SIGNALS)) {
    let score = 0;
    for (const [phrase, weight] of signals) {
      if (phrase.includes(" ") ? q.includes(phrase) : tokens.has(phrase)) score += weight;
    }
    scores[id] = score;
  }
  // Diacritic hints from the transcript itself.
  if (/[ñ¿¡]/.test(text)) scores.es += 3;
  if (/[şğışİ]/.test(text)) scores.tr += 3;
  if (/[äöüß]/.test(text)) scores.de += 2;
  if (/[ãõ]/.test(text)) scores.pt += 3;
  if (/[àèéìòù]/.test(text) && scores.it) scores.it += 1;
  // Roman Urdu spoken into an English-locale recogniser comes back as
  // English-looking words, so count distinct Roman Urdu words: two or more
  // in one sentence means Urdu, whatever the English score says. Hindi-only
  // greetings (namaste/dhanyavaad) keep it Hindi.
  const ROMAN_URDU = ["mujhe","mujhay","chahiye","chahye","batao","bataein","bataen","kya","hai","hain","aap","kaise","kaisay","liye","apne","apnay","apni","baare","sakte","karna","karwana","banwana","banwani","nahi","mera","meri","hamari","tafseel","maloomat","shukriya","theek","kitna","kitni","ruko","chup"];
  const urduHits = ROMAN_URDU.filter((w) => tokens.has(w)).length;
  if (tokens.has("namaste") || tokens.has("dhanyavaad")) return "hi";
  if (urduHits >= 2) return "ur";
  const ranked = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const [bestId, bestScore] = ranked[0];
  if (bestScore < 3) return null;
  if (bestId === currentLang) return bestId;
  // Switch only on a clear signal, not one shared word like "logo".
  if (bestScore < (scores[currentLang] || 0) + 2) return null;
  return bestId;
}

// ---- Stop / interrupt words, every language ----
// "Chup karo, mujhe number batao" -> stop talking, then answer the rest.
const STOP_PHRASES = [
  "chup karo", "chup karain", "chup karein", "khamosh ho jao", "khamosh", "ruk jao", "ruko", "bas karo",
  "be quiet", "hold on", "stop", "wait", "pause", "shut up", "listen to me", "listen",
  "cállate", "callate", "detente", "espera", "silencio",
  "tais-toi", "tais toi", "arrête", "arrete", "attends", "silence",
  "sei still", "stopp", "halt", "warte", "ruhig",
  "sessiz ol", "bekle", "sus", "dur",
  "چپ کرو", "چپ کریں", "خاموش", "رک جاؤ", "رکو", "بس کرو",
  "اسكت", "اصمت", "توقف", "انتظر", "لحظة",
  "चुप करो", "रुको", "ठहरो", "থামুন", "চুপ করুন", "espera aí", "silêncio", "fermati", "aspetta", "silenzio", "stop even", "wacht", "stil", "стоп", "подожди", "тихо", "停", "等一下", "安静", "待って", "止めて", "잠깐", "멈춰", "조용히", "tunggu", "diam", "berhenti", "tunggu dulu", "diamlah", "صبر کن", "ساکت", "ودرېږه", "چوپ شه",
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
  es: "Vale, te escucho. Adelante.",
  ar: "حسناً، أنا أستمع. تفضل.",
  tr: "Tamam, dinliyorum. Buyurun.",
  fr: "D'accord, je vous écoute. Allez-y.",
  de: "Gut, ich höre zu. Bitte sprechen Sie.",
  hi: "ठीक है, मैं सुन रही हूँ। बताइए।",
  bn: "ঠিক আছে, আমি শুনছি। বলুন।",
  pt: "Tudo bem, estou ouvindo. Pode falar.",
  it: "Va bene, ti ascolto. Dimmi pure.",
  nl: "Goed, ik luister. Zeg het maar.",
  ru: "Хорошо, я слушаю. Говорите.",
  zh: "好的，我在听。请说。",
  ja: "はい、聞いています。どうぞ。",
  ko: "네, 듣고 있습니다. 말씀하세요.",
  id: "Baik, saya mendengarkan. Silakan.",
  ms: "Baik, saya mendengar. Silakan.",
  fa: "باشه، گوش می‌دهم. بفرمایید.",
  ps: "ښه ده، زه اورم. ووایاست.",
};
const STOP_ACK_TEXT = {
  ...STOP_ACK,
  ur: "Theek hai, main sun rahi hoon. Bataiye.",
};
const FOLLOW_UP = {
  en: "Anything else you'd like to know?",
  ur: "اور کچھ پوچھنا چاہتے ہیں؟",
  es: "¿Quieres saber algo más?",
  ar: "هل تريد معرفة شيء آخر؟",
  tr: "Başka bir şey öğrenmek ister misiniz?",
  fr: "Souhaitez-vous savoir autre chose ?",
  de: "Möchten Sie noch etwas wissen?",
  hi: "और कुछ जानना चाहेंगे?",
  bn: "আর কিছু জানতে চান?",
  pt: "Quer saber mais alguma coisa?",
  it: "Vuoi sapere altro?",
  nl: "Wil je nog iets weten?",
  ru: "Хотите узнать что-нибудь ещё?",
  zh: "还想了解其他信息吗？",
  ja: "他に知りたいことはありますか？",
  ko: "더 알고 싶은 것이 있으신가요?",
  id: "Ada lagi yang ingin Anda ketahui?",
  ms: "Ada lagi yang ingin anda tahu?",
  fa: "چیز دیگری می‌خواهید بدانید؟",
  ps: "بل څه پوهېدل غواړئ؟",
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
  es: {
    welcome: "¡Hola! Soy la asistente de Arxolon. ¿Qué quieres saber: sitio web, redes sociales, logotipo o video?",
    greeting: "¡Hola! ¿En qué puedo ayudarte hoy?",
    price: "El precio depende de tu proyecto. Escríbenos por WhatsApp con tu requisito y te daremos una cotización clara.",
    time: "Un sitio web típico tarda de una a tres semanas. El diseño tarda unos días.",
    portfolio: "Puedes ver nuestro trabajo en la vitrina creativa de la página principal.",
    contact: "Puedes llamarnos o escribirnos por WhatsApp al +92 324 1282633.",
    location: "Estamos en Model Town, Lahore, y trabajamos en línea en todo Pakistán y el extranjero.",
    seo: "Configuramos el SEO básico en cada sitio web para que Google encuentre tus páginas.",
    website: "Creamos sitios web rápidos y adaptados al móvil, con botón de WhatsApp y formulario de contacto.",
    app: "Desarrollamos aplicaciones para Android e iOS y ayudamos a publicarlas.",
    logo: "Diseñamos logotipos originales y te entregamos archivos listos para imprimir.",
    video: "Editamos Reels, TikTok, anuncios y videos de YouTube, listos para publicar.",
    ecommerce: "Creamos tiendas en Shopify o WooCommerce con pago contra entrega.",
    social: "Gestionamos redes sociales y hacemos publicidad que trae consultas por WhatsApp.",
    graphic: "Diseñamos publicaciones, folletos y empaques con los colores de tu marca.",
    services: "Ofrecemos sitios web, redes sociales, aplicaciones, diseño, video, comercio electrónico y logotipos. ¿Cuál necesitas?",
    start: "Envíanos tu requisito por WhatsApp y te daremos precio y plazo claros.",
    thanks: "¡De nada!",
    fallback: "Entiendo. Para una respuesta detallada, escribe a nuestro equipo por WhatsApp.",
  },
  ar: {
    welcome: "مرحباً! أنا مساعدة أركسولون. ماذا تريد أن تعرف: موقع إلكتروني، وسائل التواصل، شعار أم فيديو؟",
    greeting: "مرحباً! كيف يمكنني مساعدتك اليوم؟",
    price: "السعر يعتمد على مشروعك. راسلنا على واتساب بمتطلباتك وسنعطيك عرض سعر واضحاً.",
    time: "الموقع الإلكتروني عادة يستغرق من أسبوع إلى ثلاثة أسابيع. التصميم يستغرق أياماً قليلة.",
    portfolio: "يمكنك رؤية أعمالنا في معرض الأعمال في الصفحة الرئيسية.",
    contact: "يمكنك الاتصال بنا أو مراسلتنا على واتساب على الرقم +92 324 1282633.",
    location: "نحن في مودل تاون، لاهور، ونعمل عبر الإنترنت في باكستان وخارجها.",
    seo: "نضبط أساسيات تحسين محركات البحث في كل موقع حتى يجد جوجل صفحاتك.",
    website: "نبني مواقع سريعة ومناسبة للجوال مع زر واتساب ونموذج تواصل.",
    app: "نطور تطبيقات أندرويد وآيفون ونساعد في نشرها.",
    logo: "نصمم شعارات أصلية ونسلمك ملفات جاهزة للطباعة تملكها أنت.",
    video: "نحرر فيديوهات ريلز وتيك توك وإعلانات ويوتيوب جاهزة للنشر.",
    ecommerce: "نبني متاجر على شوبيفاي أو ووكومرس مع الدفع عند الاستلام.",
    social: "ندير حسابات التواصل الاجتماعي ونشغل إعلانات تجلب استفسارات على واتساب.",
    graphic: "نصمم منشورات ونشرات وتغليفاً بألوان علامتك التجارية.",
    services: "نقدم المواقع الإلكترونية، التواصل الاجتماعي، التطبيقات، التصميم، الفيديو، المتاجر الإلكترونية والشعارات. أي خدمة تحتاج؟",
    start: "أرسل متطلباتك على واتساب وسنعطيك سعراً ومدة واضحين.",
    thanks: "على الرحب والسعة!",
    fallback: "فهمت عليك. لإجابة مفصلة، راسل فريقنا على واتساب.",
  },
  tr: {
    welcome: "Merhaba! Ben Arxolon asistanıyım. Ne öğrenmek istersiniz: web sitesi, sosyal medya, logo mu video mu?",
    greeting: "Merhaba! Bugün size nasıl yardımcı olabilirim?",
    price: "Fiyat projenize bağlıdır. Gereksiniminizi WhatsApp'tan gönderin, size net bir teklif verelim.",
    time: "Tipik bir web sitesi bir ila üç hafta sürer. Logo ve tasarım birkaç gün sürer.",
    portfolio: "Çalışmalarımızı ana sayfadaki yaratıcı vitrinde görebilirsiniz.",
    contact: "Bizi +92 324 1282633 numarasından arayabilir veya WhatsApp'tan yazabilirsiniz.",
    location: "Model Town, Lahor'dayız ve Pakistan genelinde ve yurt dışında çevrimiçi çalışıyoruz.",
    seo: "Google sayfalarınızı bulabilsin diye her web sitesine temel SEO kuruyoruz.",
    website: "WhatsApp düğmesi ve iletişim formuyla hızlı, mobil uyumlu web siteleri yapıyoruz.",
    app: "Android ve iOS uygulamaları geliştiriyor, yayınlamanıza da yardım ediyoruz.",
    logo: "Özgün logolar tasarlıyor, baskıya hazır dosyaları size teslim ediyoruz.",
    video: "Reels, TikTok, reklam ve YouTube videolarını yayınlamaya hazır düzenliyoruz.",
    ecommerce: "Kapıda ödeme ile Shopify veya WooCommerce mağazaları kuruyoruz.",
    social: "Sosyal medya hesaplarını yönetiyor, WhatsApp soruları getiren reklamlar yapıyoruz.",
    graphic: "Marka renklerinizle gönderiler, broşürler ve ambalaj tasarlıyoruz.",
    services: "Web sitesi, sosyal medya, uygulama, tasarım, video, e-ticaret ve logo sunuyoruz. Hangisine ihtiyacınız var?",
    start: "Gereksiniminizi WhatsApp'tan gönderin, size net fiyat ve süre verelim.",
    thanks: "Rica ederim!",
    fallback: "Anladım. Ayrıntılı cevap için ekibimize WhatsApp'tan yazın.",
  },
  fr: {
    welcome: "Bonjour ! Je suis l'assistante d'Arxolon. Que voulez-vous savoir : site web, réseaux sociaux, logo ou vidéo ?",
    greeting: "Bonjour ! Comment puis-je vous aider aujourd'hui ?",
    price: "Le prix dépend de votre projet. Écrivez-nous sur WhatsApp avec votre besoin pour un devis clair.",
    time: "Un site web prend en général une à trois semaines. Le design prend quelques jours.",
    portfolio: "Vous pouvez voir nos travaux dans la vitrine créative de la page d'accueil.",
    contact: "Vous pouvez nous appeler ou nous écrire sur WhatsApp au +92 324 1282633.",
    location: "Nous sommes à Model Town, Lahore, et nous travaillons en ligne au Pakistan et à l'étranger.",
    seo: "Nous configurons le SEO de base sur chaque site pour que Google trouve vos pages.",
    website: "Nous créons des sites rapides et adaptés au mobile, avec bouton WhatsApp et formulaire de contact.",
    app: "Nous développons des applications Android et iOS et aidons à les publier.",
    logo: "Nous créons des logos originaux et vous remettons des fichiers prêts à imprimer.",
    video: "Nous montons des Reels, TikTok, publicités et vidéos YouTube, prêts à publier.",
    ecommerce: "Nous créons des boutiques Shopify ou WooCommerce avec paiement à la livraison.",
    social: "Nous gérons les réseaux sociaux et la publicité qui apporte des demandes sur WhatsApp.",
    graphic: "Nous concevons publications, flyers, brochures et emballages aux couleurs de votre marque.",
    services: "Nous proposons sites web, réseaux sociaux, applications, design, vidéo, e-commerce et logos. Lequel vous faut-il ?",
    start: "Envoyez votre besoin sur WhatsApp et nous vous donnerons un prix et un délai clairs.",
    thanks: "Avec plaisir !",
    fallback: "Je comprends. Pour une réponse détaillée, écrivez à notre équipe sur WhatsApp.",
  },
  de: {
    welcome: "Hallo! Ich bin die Arxolon-Assistentin. Was möchten Sie wissen: Website, Social Media, Logo oder Video?",
    greeting: "Hallo! Wie kann ich Ihnen heute helfen?",
    price: "Der Preis hängt von Ihrem Projekt ab. Schreiben Sie uns auf WhatsApp mit Ihrer Anforderung für ein klares Angebot.",
    time: "Eine typische Website dauert ein bis drei Wochen. Design dauert wenige Tage.",
    portfolio: "Unsere Arbeiten sehen Sie in der kreativen Galerie auf der Startseite.",
    contact: "Sie können uns unter +92 324 1282633 anrufen oder auf WhatsApp schreiben.",
    location: "Wir sind in Model Town, Lahore, und arbeiten online in ganz Pakistan und im Ausland.",
    seo: "Wir richten grundlegendes SEO auf jeder Website ein, damit Google Ihre Seiten findet.",
    website: "Wir bauen schnelle, mobilfreundliche Websites mit WhatsApp-Button und Kontaktformular.",
    app: "Wir entwickeln Android- und iOS-Apps und helfen beim Veröffentlichen.",
    logo: "Wir gestalten originelle Logos und übergeben Ihnen druckfertige Dateien.",
    video: "Wir schneiden Reels, TikTok, Werbung und YouTube-Videos, bereit zum Posten.",
    ecommerce: "Wir bauen Shopify- oder WooCommerce-Shops mit Zahlung bei Lieferung.",
    social: "Wir betreuen Social-Media-Konten und schalten Werbung, die WhatsApp-Anfragen bringt.",
    graphic: "Wir gestalten Beiträge, Flyer, Broschüren und Verpackungen in Ihren Markenfarben.",
    services: "Wir bieten Websites, Social Media, Apps, Design, Video, E-Commerce und Logos. Was brauchen Sie?",
    start: "Senden Sie Ihre Anforderung auf WhatsApp, wir geben Ihnen Preis und Zeitrahmen klar an.",
    thanks: "Gern geschehen!",
    fallback: "Verstanden. Für eine ausführliche Antwort schreiben Sie unserem Team auf WhatsApp.",
  },
  hi: {
    welcome: "हाय! मैं Arxolon की असिस्टेंट हूँ। वेबसाइट, सोशल मीडिया, लोगो या वीडियो — क्या जानना चाहेंगे?",
    greeting: "हाय! बताइए, मैं आपकी क्या मदद कर सकती हूँ?",
    price: "कीमत प्रोजेक्ट देखकर बताई जाती है। WhatsApp पर अपनी ज़रूरत भेजिए, हम साफ़ और अंतिम कीमत बता देंगे।",
    time: "आम वेबसाइट एक से तीन हफ़्तों में तैयार हो जाती है। लोगो का काम कुछ दिनों में हो जाता है।",
    portfolio: "हमारा काम होमपेज के Creative Showcase में देखा जा सकता है।",
    contact: "हमारा नंबर है: +92 324 1282633। इसी पर WhatsApp भी है।",
    location: "हम Model Town, Lahore में हैं और पूरे Pakistan के साथ ऑनलाइन काम करते हैं।",
    seo: "हर वेबसाइट के साथ बेसिक SEO लगाते हैं ताकि Google आपके पेज ढूँढ सके।",
    website: "हम तेज़ और मोबाइल-फ्रेंडली वेबसाइट बनाते हैं, WhatsApp बटन के साथ।",
    app: "हम Android और iOS दोनों के ऐप बनाते हैं।",
    logo: "हम असली लोगो बनाते हैं और प्रिंट-रेडी फ़ाइलें देते हैं जो आपकी होती हैं।",
    video: "हम Reels, TikTok, विज्ञापन और YouTube वीडियो एडिट करते हैं।",
    ecommerce: "हम Shopify या WooCommerce पर ऑनलाइन स्टोर बनाते हैं, Cash on Delivery के साथ।",
    social: "हम सोशल मीडिया अकाउंट संभालते हैं और विज्ञापन चलाते हैं जो WhatsApp पर पूछताछ लाएँ।",
    graphic: "हम पोस्ट, फ्लायर, ब्रोशर और पैकेजिंग आपके ब्रांड रंगों में बनाते हैं।",
    services: "हमारी सेवाएँ हैं: वेबसाइट, सोशल मीडिया, ऐप, डिज़ाइन, वीडियो, ऑनलाइन स्टोर और लोगो। आपको किसकी जानकारी चाहिए?",
    start: "WhatsApp पर अपनी ज़रूरत भेजिए, हम साफ़ कीमत और समय बता देंगे।",
    thanks: "बहुत धन्यवाद!",
    fallback: "समझ गई। विस्तार से जवाब के लिए WhatsApp पर हमारी टीम से बात कीजिए।",
  },
  bn: {
    welcome: "হাই! আমি Arxolon-এর অ্যাসিস্ট্যান্ট। ওয়েবসাইট, সোশ্যাল মিডিয়া, লোগো নাকি ভিডিও — কী জানতে চান?",
    greeting: "হাই! বলুন, আমি কীভাবে সাহায্য করতে পারি?",
    price: "দাম প্রজেক্ট দেখে জানানো হয়। WhatsApp-এ আপনার প্রয়োজন পাঠান, আমরা পরিষ্কার ও চূড়ান্ত দাম জানিয়ে দেব।",
    time: "সাধারণ ওয়েবসাইট এক থেকে তিন সপ্তাহে তৈরি হয়ে যায়। লোগোর কাজ কয়েক দিনে হয়ে যায়।",
    portfolio: "আমাদের কাজ হোমপেজের Creative Showcase-এ দেখা যাবে।",
    contact: "আমাদের নম্বর: +92 324 1282633। এতেই WhatsApp-ও আছে।",
    location: "আমরা Model Town, Lahore-এ আছি এবং সারা Pakistan-এর সঙ্গে অনলাইনে কাজ করি।",
    seo: "প্রতিটি ওয়েবসাইটে বেসিক SEO লাগাই যাতে Google আপনার পেজ খুঁজে পায়।",
    website: "আমরা দ্রুত ও মোবাইল-ফ্রেন্ডলি ওয়েবসাইট বানাই, WhatsApp বাটনসহ।",
    app: "আমরা Android ও iOS দুটোরই অ্যাপ বানাই।",
    logo: "আমরা আসল লোগো বানাই এবং প্রিন্ট-রেডি ফাইল দিই যা আপনারই থাকে।",
    video: "আমরা Reels, TikTok, বিজ্ঞাপন ও YouTube ভিডিও এডিট করি।",
    ecommerce: "আমরা Shopify বা WooCommerce-এ অনলাইন স্টোর বানাই, Cash on Delivery সহ।",
    social: "আমরা সোশ্যাল মিডিয়া অ্যাকাউন্ট সামলাই এবং বিজ্ঞাপন চালাই যা WhatsApp-এ জিজ্ঞাসা আনে।",
    graphic: "আমরা পোস্ট, ফ্লায়ার, ব্রোশার ও প্যাকেজিং আপনার ব্র্যান্ড রঙে বানাই।",
    services: "আমাদের সেবা: ওয়েবসাইট, সোশ্যাল মিডিয়া, অ্যাপ, ডিজাইন, ভিডিও, অনলাইন স্টোর ও লোগো। কোনটির তথ্য চান?",
    start: "WhatsApp-এ আপনার প্রয়োজন পাঠান, আমরা পরিষ্কার দাম ও সময় জানিয়ে দেব।",
    thanks: "অনেক ধন্যবাদ!",
    fallback: "বুঝেছি। বিস্তারিত উত্তরের জন্য WhatsApp-এ আমাদের টিমের সঙ্গে কথা বলুন।",
  },
  pt: {
    welcome: "Oi! Sou a assistente da Arxolon. O que você quer saber: site, redes sociais, logotipo ou vídeo?",
    greeting: "Oi! Como posso ajudar você hoje?",
    price: "O preço depende do seu projeto. Envie sua necessidade pelo WhatsApp e daremos um orçamento claro e final.",
    time: "Um site típico leva de uma a três semanas. O logotipo leva alguns dias.",
    portfolio: "Você pode ver nosso trabalho na vitrine criativa da página inicial.",
    contact: "Nosso número é +92 324 1282633, também no WhatsApp.",
    location: "Estamos em Model Town, Lahore, e trabalhamos online em todo o Paquistão e no exterior.",
    seo: "Configuramos o SEO básico em cada site para o Google encontrar suas páginas.",
    website: "Criamos sites rápidos e adaptados ao celular, com botão de WhatsApp.",
    app: "Desenvolvemos aplicativos para Android e iOS.",
    logo: "Criamos logotipos originais e entregamos arquivos prontos para impressão.",
    video: "Editamos Reels, TikTok, anúncios e vídeos do YouTube.",
    ecommerce: "Criamos lojas no Shopify ou WooCommerce com pagamento na entrega.",
    social: "Gerenciamos redes sociais e anúncios que trazem consultas no WhatsApp.",
    graphic: "Criamos posts, folhetos, brochuras e embalagens nas cores da sua marca.",
    services: "Oferecemos sites, redes sociais, aplicativos, design, vídeo, loja online e logotipos. Qual você precisa?",
    start: "Envie sua necessidade pelo WhatsApp e daremos preço e prazo claros.",
    thanks: "Muito obrigada!",
    fallback: "Entendi. Para uma resposta detalhada, fale com nossa equipe no WhatsApp.",
  },
  it: {
    welcome: "Ciao! Sono l'assistente di Arxolon. Cosa vuoi sapere: sito web, social media, logo o video?",
    greeting: "Ciao! Come posso aiutarti oggi?",
    price: "Il prezzo dipende dal tuo progetto. Scrivici su WhatsApp con la tua esigenza e ti daremo un preventivo chiaro e finale.",
    time: "Un sito tipico richiede da una a tre settimane. Il logo richiede pochi giorni.",
    portfolio: "Puoi vedere i nostri lavori nella vetrina creativa della homepage.",
    contact: "Il nostro numero è +92 324 1282633, anche su WhatsApp.",
    location: "Siamo a Model Town, Lahore, e lavoriamo online in tutto il Pakistan e all'estero.",
    seo: "Impostiamo il SEO di base su ogni sito così Google trova le tue pagine.",
    website: "Creiamo siti veloci e adatti al cellulare, con pulsante WhatsApp.",
    app: "Sviluppiamo app per Android e iOS.",
    logo: "Creiamo loghi originali e consegniamo file pronti per la stampa.",
    video: "Montiamo Reels, TikTok, annunci e video YouTube.",
    ecommerce: "Creiamo negozi su Shopify o WooCommerce con pagamento alla consegna.",
    social: "Gestiamo i social media e annunci che portano richieste su WhatsApp.",
    graphic: "Creiamo post, volantini, brochure e packaging nei colori del tuo marchio.",
    services: "Offriamo siti web, social media, app, design, video, negozio online e loghi. Quale ti serve?",
    start: "Inviaci la tua esigenza su WhatsApp e ti daremo prezzo e tempi chiari.",
    thanks: "Grazie mille!",
    fallback: "Capito. Per una risposta dettagliata, scrivi al nostro team su WhatsApp.",
  },
  nl: {
    welcome: "Hoi! Ik ben de assistente van Arxolon. Wat wil je weten: website, social media, logo of video?",
    greeting: "Hoi! Hoe kan ik je vandaag helpen?",
    price: "De prijs hangt af van je project. Stuur je wens via WhatsApp en wij geven een duidelijke, definitieve offerte.",
    time: "Een typische website duurt één tot drie weken. Een logo duurt een paar dagen.",
    portfolio: "Je kunt ons werk zien in de creatieve etalage op de homepage.",
    contact: "Ons nummer is +92 324 1282633, ook op WhatsApp.",
    location: "Wij zijn in Model Town, Lahore, en werken online in heel Pakistan en daarbuiten.",
    seo: "Wij stellen basis-SEO in op elke website zodat Google je pagina's vindt.",
    website: "Wij maken snelle, mobielvriendelijke websites met een WhatsApp-knop.",
    app: "Wij ontwikkelen apps voor Android en iOS.",
    logo: "Wij ontwerpen originele logo's en leveren drukklare bestanden.",
    video: "Wij bewerken Reels, TikTok, advertenties en YouTube-video's.",
    ecommerce: "Wij maken winkels op Shopify of WooCommerce met betalen bij levering.",
    social: "Wij beheren social media en advertenties die WhatsApp-vragen opleveren.",
    graphic: "Wij ontwerpen posts, flyers, brochures en verpakkingen in je merkkleuren.",
    services: "Wij bieden websites, social media, apps, design, video, webshop en logo's. Welke heb je nodig?",
    start: "Stuur je wens via WhatsApp en wij geven prijs en termijn duidelijk aan.",
    thanks: "Hartelijk dank!",
    fallback: "Begrepen. Voor een uitgebreid antwoord kun je ons team op WhatsApp berichten.",
  },
  ru: {
    welcome: "Привет! Я ассистент Arxolon. Что вы хотите узнать: сайт, соцсети, логотип или видео?",
    greeting: "Привет! Чем могу помочь сегодня?",
    price: "Цена зависит от вашего проекта. Напишите нам в WhatsApp вашу задачу, и мы дадим чёткую итоговую цену.",
    time: "Обычный сайт занимает от одной до трёх недель. Логотип — несколько дней.",
    portfolio: "Наши работы можно посмотреть в творческой витрине на главной странице.",
    contact: "Наш номер: +92 324 1282633, он же в WhatsApp.",
    location: "Мы находимся в Model Town, Lahore, и работаем онлайн по всему Пакистану и за рубежом.",
    seo: "Мы настраиваем базовое SEO на каждом сайте, чтобы Google находил ваши страницы.",
    website: "Мы создаём быстрые мобильные сайты с кнопкой WhatsApp.",
    app: "Мы разрабатываем приложения для Android и iOS.",
    logo: "Мы создаём оригинальные логотипы и передаём файлы, готовые к печати.",
    video: "Мы монтируем Reels, TikTok, рекламу и видео для YouTube.",
    ecommerce: "Мы создаём магазины на Shopify или WooCommerce с оплатой при доставке.",
    social: "Мы ведём соцсети и рекламу, которая приводит запросы в WhatsApp.",
    graphic: "Мы создаём посты, флаеры, брошюры и упаковку в цветах вашего бренда.",
    services: "Мы предлагаем сайты, соцсети, приложения, дизайн, видео, онлайн-магазин и логотипы. Что вам нужно?",
    start: "Отправьте вашу задачу в WhatsApp, и мы чётко назовём цену и сроки.",
    thanks: "Большое спасибо!",
    fallback: "Поняла. Для подробного ответа напишите нашей команде в WhatsApp.",
  },
  zh: {
    welcome: "您好！我是 Arxolon 的助手。您想了解网站、社交媒体、标志还是视频？",
    greeting: "您好！今天我能帮您什么？",
    price: "价格取决于您的项目。请通过 WhatsApp 发送您的需求，我们会给出清晰的最终报价。",
    time: "普通网站需要一到三周。标志设计需要几天。",
    portfolio: "您可以在主页的创意展示中查看我们的作品。",
    contact: "我们的号码是 +92 324 1282633，WhatsApp 也是这个号码。",
    location: "我们在 Lahore 的 Model Town，并在线为巴基斯坦各地和海外客户工作。",
    seo: "我们为每个网站设置基础 SEO，让 Google 能找到您的页面。",
    website: "我们制作快速、适合手机的网站，带 WhatsApp 按钮。",
    app: "我们开发 Android 和 iOS 应用。",
    logo: "我们设计原创标志，并交付可印刷的文件，归您所有。",
    video: "我们剪辑 Reels、TikTok、广告和 YouTube 视频。",
    ecommerce: "我们在 Shopify 或 WooCommerce 上建在线商店，支持货到付款。",
    social: "我们管理社交媒体账户，并投放能带来 WhatsApp 咨询的广告。",
    graphic: "我们用您的品牌色设计帖子、传单、手册和包装。",
    services: "我们提供网站、社交媒体、应用、设计、视频、在线商店和标志。您需要哪一项？",
    start: "通过 WhatsApp 发送您的需求，我们会明确告诉您价格和时间。",
    thanks: "非常感谢！",
    fallback: "明白了。如需详细回答，请通过 WhatsApp 联系我们的团队。",
  },
  ja: {
    welcome: "こんにちは！Arxolon のアシスタントです。ウェブサイト、SNS、ロゴ、動画のどれを知りたいですか？",
    greeting: "こんにちは！今日はどのようにお手伝いできますか？",
    price: "価格はプロジェクトによります。WhatsApp で要件を送ってください。明確な最終見積もりをお出しします。",
    time: "通常のウェブサイトは1〜3週間かかります。ロゴは数日です。",
    portfolio: "私たちの仕事はホームページのクリエイティブショーケースでご覧いただけます。",
    contact: "私たちの番号は +92 324 1282633 で、WhatsApp も同じです。",
    location: "私たちは Lahore の Model Town におり、パキスタン全土と海外とオンラインで仕事をしています。",
    seo: "Google がページを見つけられるよう、各サイトに基本SEOを設定します。",
    website: "WhatsApp ボタン付きの高速でモバイル対応のウェブサイトを作ります。",
    app: "Android と iOS 両方のアプリを開発します。",
    logo: "オリジナルのロゴをデザインし、印刷可能なファイルを納品します。所有権はあなたのものです。",
    video: "Reels、TikTok、広告、YouTube 動画を編集します。",
    ecommerce: "Shopify または WooCommerce でオンラインストアを作り、代金引換にも対応します。",
    social: "SNS アカウントを管理し、WhatsApp の問い合わせにつながる広告を運用します。",
    graphic: "ブランドカラーで投稿、チラシ、パンフレット、パッケージをデザインします。",
    services: "ウェブサイト、SNS、アプリ、デザイン、動画、オンラインストア、ロゴを提供しています。どれが必要ですか？",
    start: "WhatsApp で要件を送ってください。価格と期間を明確にお伝えします。",
    thanks: "ありがとうございます！",
    fallback: "承知しました。詳しい回答は WhatsApp でチームにお問い合わせください。",
  },
  ko: {
    welcome: "안녕하세요! Arxolon 어시스턴트입니다. 웹사이트, 소셜 미디어, 로고, 동영상 중 무엇이 궁금하신가요?",
    greeting: "안녕하세요! 오늘 무엇을 도와드릴까요?",
    price: "가격은 프로젝트에 따라 다릅니다. WhatsApp으로 요구사항을 보내주시면 명확한 최종 견적을 드리겠습니다.",
    time: "일반 웹사이트는 1~3주 걸립니다. 로고는 며칠이면 됩니다.",
    portfolio: "저희 작업은 홈페이지의 크리에이티브 쇼케이스에서 보실 수 있습니다.",
    contact: "저희 번호는 +92 324 1282633이며 WhatsApp도 같습니다.",
    location: "저희는 Lahore의 Model Town에 있으며 파키스탄 전역과 해외와 온라인으로 일합니다.",
    seo: "Google이 페이지를 찾을 수 있도록 모든 사이트에 기본 SEO를 설정합니다.",
    website: "WhatsApp 버튼이 있는 빠르고 모바일 친화적인 웹사이트를 만듭니다.",
    app: "Android와 iOS 앱을 모두 개발합니다.",
    logo: "독창적인 로고를 디자인하고 인쇄 가능한 파일을 드리며 소유권은 고객님 것입니다.",
    video: "Reels, TikTok, 광고, YouTube 동영상을 편집합니다.",
    ecommerce: "Shopify 또는 WooCommerce로 온라인 스토어를 만들며 착불 결제도 가능합니다.",
    social: "소셜 미디어 계정을 관리하고 WhatsApp 문의를 가져오는 광고를 운영합니다.",
    graphic: "브랜드 색상으로 게시물, 전단지, 브로슈어, 포장을 디자인합니다.",
    services: "웹사이트, 소셜 미디어, 앱, 디자인, 동영상, 온라인 스토어, 로고를 제공합니다. 어떤 것이 필요하신가요?",
    start: "WhatsApp으로 요구사항을 보내주시면 가격과 기간을 명확히 알려드리겠습니다.",
    thanks: "대단히 감사합니다!",
    fallback: "알겠습니다. 자세한 답변은 WhatsApp으로 저희 팀에 문의해 주세요.",
  },
  id: {
    welcome: "Hai! Saya asisten Arxolon. Apa yang ingin Anda ketahui: situs web, media sosial, logo, atau video?",
    greeting: "Hai! Bagaimana saya bisa membantu hari ini?",
    price: "Harga tergantung proyek Anda. Kirim kebutuhan Anda lewat WhatsApp dan kami beri penawaran akhir yang jelas.",
    time: "Situs web biasa butuh satu sampai tiga minggu. Logo butuh beberapa hari.",
    portfolio: "Anda bisa melihat karya kami di Creative Showcase di halaman utama.",
    contact: "Nomor kami +92 324 1282633, juga di WhatsApp.",
    location: "Kami di Model Town, Lahore, dan bekerja online di seluruh Pakistan dan luar negeri.",
    seo: "Kami memasang SEO dasar di setiap situs agar Google menemukan halaman Anda.",
    website: "Kami membuat situs cepat dan ramah seluler dengan tombol WhatsApp.",
    app: "Kami mengembangkan aplikasi Android dan iOS.",
    logo: "Kami mendesain logo orisinal dan menyerahkan file siap cetak milik Anda.",
    video: "Kami mengedit Reels, TikTok, iklan, dan video YouTube.",
    ecommerce: "Kami membuat toko di Shopify atau WooCommerce dengan bayar di tempat.",
    social: "Kami mengelola media sosial dan iklan yang mendatangkan pertanyaan WhatsApp.",
    graphic: "Kami mendesain postingan, selebaran, brosur, dan kemasan dengan warna merek Anda.",
    services: "Kami menawarkan situs web, media sosial, aplikasi, desain, video, toko online, dan logo. Mana yang Anda butuhkan?",
    start: "Kirim kebutuhan Anda lewat WhatsApp dan kami beri harga serta waktu yang jelas.",
    thanks: "Terima kasih banyak!",
    fallback: "Saya mengerti. Untuk jawaban rinci, hubungi tim kami di WhatsApp.",
  },
  ms: {
    welcome: "Hai! Saya pembantu Arxolon. Apa yang anda ingin tahu: laman web, media sosial, logo atau video?",
    greeting: "Hai! Bagaimana saya boleh membantu hari ini?",
    price: "Harga bergantung pada projek anda. Hantar keperluan anda melalui WhatsApp dan kami beri sebut harga akhir yang jelas.",
    time: "Laman web biasa mengambil masa satu hingga tiga minggu. Logo mengambil masa beberapa hari.",
    portfolio: "Anda boleh melihat kerja kami dalam Creative Showcase di halaman utama.",
    contact: "Nombor kami +92 324 1282633, juga di WhatsApp.",
    location: "Kami di Model Town, Lahore, dan bekerja dalam talian di seluruh Pakistan dan luar negara.",
    seo: "Kami memasang SEO asas pada setiap laman supaya Google menemui halaman anda.",
    website: "Kami membina laman pantas dan mesra mudah alih dengan butang WhatsApp.",
    app: "Kami membangunkan aplikasi Android dan iOS.",
    logo: "Kami mereka logo asal dan menyerahkan fail sedia cetak milik anda.",
    video: "Kami menyunting Reels, TikTok, iklan dan video YouTube.",
    ecommerce: "Kami membina kedai di Shopify atau WooCommerce dengan bayar semasa penghantaran.",
    social: "Kami mengurus media sosial dan iklan yang membawa pertanyaan WhatsApp.",
    graphic: "Kami mereka siaran, risalah, brosur dan pembungkusan dengan warna jenama anda.",
    services: "Kami menawarkan laman web, media sosial, aplikasi, reka bentuk, video, kedai dalam talian dan logo. Yang mana anda perlukan?",
    start: "Hantar keperluan anda melalui WhatsApp dan kami beri harga serta masa yang jelas.",
    thanks: "Terima kasih banyak!",
    fallback: "Saya faham. Untuk jawapan terperinci, hubungi pasukan kami di WhatsApp.",
  },
  fa: {
    welcome: "سلام! من دستیار Arxolon هستم. چه می‌خواهید بدانید: وب‌سایت، شبکه‌های اجتماعی، لوگو یا ویدیو؟",
    greeting: "سلام! امروز چطور می‌توانم کمک کنم؟",
    price: "قیمت به پروژه شما بستگی دارد. نیازتان را در WhatsApp بفرستید تا قیمت نهایی و شفاف بدهیم.",
    time: "وب‌سایت معمولی یک تا سه هفته طول می‌کشد. لوگو چند روز طول می‌کشد.",
    portfolio: "کارهای ما را در Creative Showcase صفحه اصلی می‌توانید ببینید.",
    contact: "شماره ما +92 324 1282633 است و WhatsApp هم همین است.",
    location: "ما در Model Town لاهور هستیم و در سراسر پاکستان و خارج از کشور آنلاین کار می‌کنیم.",
    seo: "روی هر وب‌سایت SEO پایه تنظیم می‌کنیم تا Google صفحه‌هایتان را پیدا کند.",
    website: "وب‌سایت‌های سریع و مناسب موبایل با دکمه WhatsApp می‌سازیم.",
    app: "برای Android و iOS برنامه می‌سازیم.",
    logo: "لوگوی اصیل طراحی می‌کنیم و فایل آماده چاپ تحویل می‌دهیم که مال شماست.",
    video: "Reels و TikTok و تبلیغات و ویدیوهای YouTube را ویرایش می‌کنیم.",
    ecommerce: "در Shopify یا WooCommerce فروشگاه آنلاین می‌سازیم با پرداخت هنگام تحویل.",
    social: "حساب‌های شبکه اجتماعی را مدیریت می‌کنیم و تبلیغاتی اجرا می‌کنیم که پرسش WhatsApp بیاورد.",
    graphic: "پست، تراکت، بروشور و بسته‌بندی را با رنگ‌های برند شما طراحی می‌کنیم.",
    services: "وب‌سایت، شبکه‌های اجتماعی، برنامه، طراحی، ویدیو، فروشگاه آنلاین و لوگو ارائه می‌دهیم. کدام را نیاز دارید؟",
    start: "نیازتان را در WhatsApp بفرستید تا قیمت و زمان را شفاف بگوییم.",
    thanks: "خیلی ممنون!",
    fallback: "متوجه شدم. برای پاسخ دقیق، در WhatsApp با تیم ما صحبت کنید.",
  },
  ps: {
    welcome: "سلام! زه د Arxolon مرستیاله یم. څه پوهېدل غواړئ: وېب پاڼه، ټولنیزې رسنۍ، لوګو که ویډیو؟",
    greeting: "سلام! نن څنګه مرسته کولای شم؟",
    price: "بیه ستاسو په پروژې پورې اړه لري. خپله اړتیا په WhatsApp راولېږئ، موږ به روښانه وروستۍ بیه درکړو.",
    time: "عادي وېب پاڼه له یوې تر درې اونیو وخت نیسي. لوګو څو ورځې نیسي.",
    portfolio: "زموږ کار د کور پاڼې په Creative Showcase کې لیدلای شئ.",
    contact: "زموږ شمېره +92 324 1282633 ده، WhatsApp هم همدا دی.",
    location: "موږ په Model Town, Lahore کې یو او په ټول پاکستان او بهر کې آنلاین کار کوو.",
    seo: "په هره وېب پاڼه بنسټیز SEO لګوو تر څو Google ستاسو پاڼې ومومي.",
    website: "ګړندۍ او موبایل ته مناسبې وېب پاڼې جوړوو د WhatsApp تڼۍ سره.",
    app: "د Android او iOS دواړو لپاره اپلیکېشن جوړوو.",
    logo: "اصلي لوګو ډیزاین کوو او چاپ ته چمتو فایلونه درکوو چې ستاسو دي.",
    video: "Reels، TikTok، اعلانونه او YouTube ویډیوګانې ایډیټ کوو.",
    ecommerce: "په Shopify یا WooCommerce آنلاین هټۍ جوړوو د سپارلو پر وخت تادیې سره.",
    social: "ټولنیزې رسنۍ سمبالوو او اعلانونه چلوو چې WhatsApp پوښتنې راوړي.",
    graphic: "پوسټونه، پاڼې، بروشر او بسته‌بندي ستاسو د برانډ په رنګونو ډیزاین کوو.",
    services: "موږ وېب پاڼه، ټولنیزې رسنۍ، اپلیکېشن، ډیزاین، ویډیو، آنلاین هټۍ او لوګو وړاندې کوو. کوم یو غواړئ؟",
    start: "خپله اړتیا په WhatsApp راولېږئ، موږ به بیه او وخت روښانه درته ووایو.",
    thanks: "ډېره مننه!",
    fallback: "پوه شوم. د تفصیلي ځواب لپاره په WhatsApp زموږ له ټیم سره خبرې وکړئ.",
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
  tr: {
    selectLanguage: "Dil Seçin",
    openLabel: "Let's Chat",
    closeLabel: "Kapat",
    headerSub: "Çevrimiçi · anında yanıt verir",
    typing: "Yazıyor…",
    placeholder: "Sorunuzu yazın…",
    sendLabel: "Mesaj gönder",
    closeChat: "Sohbeti kapat",
    waBtn: "WhatsApp'tan Sohbet Et",
    waAria: "WhatsApp'tan sohbet et",
    quick: ["Hangi hizmetleri sunuyorsunuz?","Fiyatı ne kadar?","Ne kadar sürer?","Portföyü göster","İletişim"],
    welcome: "Merhaba! Ben Arxolon Technologies asistanıyım. Web siteleri, sosyal medya, logolar veya videolar hakkında bana her şeyi sorabilirsiniz — ya da aşağıdaki bir düğmeye dokunun.",
    linkLabels: { services:"Hizmetleri Gör", allServices:"Tüm Hizmetleri Gör", seo:"SEO İpuçlarını Oku", website:"Web Sitesi Geliştirme Detayları", app:"Mobil Uygulama Detayları", logo:"Logo ve Marka Detayları", video:"Video Düzenleme Detayları", ecommerce:"E-Ticaret Mağazası Detayları", social:"Sosyal Medya Pazarlama Detayları", graphic:"Grafik Tasarım Detayları" },
    waTopics: { price:"Projem için fiyat teklifi istiyorum. Gereksinimim şu:", time:"Projemin zaman çizelgesini öğrenmek istiyorum.", portfolio:"Portföyünüzü / örnek çalışmalarınızı görmek istiyorum.", contact:"Arxolon Technologies ile konuşmak istiyorum.", location:"Konumunuz / bir toplantı hakkında sormak istiyorum.", seo:"Web sitemin SEO'su hakkında konuşmak istiyorum.", website:"İşletmem için bir web sitesi istiyorum.", app:"Bir mobil uygulama geliştirmek istiyorum.", logo:"Bir logo / marka kimliği tasarlatmak istiyorum.", video:"Video düzenleme hizmetine ihtiyacım var.", ecommerce:"Bir çevrimiçi mağaza istiyorum.", social:"Sosyal medya pazarlama / yönetimine ihtiyacım var.", graphic:"Grafik tasarım çalışmasına ihtiyacım var.", services:"Hizmetleriniz hakkında bilgi istiyorum.", start:"Projeme başlamak istiyorum. Gereksinimim şu:", thanks:"", fallback:(raw)=>`Sorum şu: ${raw}` },
    answers: {
      greeting:"Merhaba! Ben Arxolon Technologies asistanıyım. Web siteleri, sosyal medya, logolar, videolar veya uygulamalar hakkında bana her şeyi sorabilirsiniz — ya da aşağıdaki düğmelerden birine dokunun.",
      price:"Fiyatı projenizi inceledikten sonra teklif ediyoruz, çünkü her işletmenin ihtiyaçları farklıdır — örneğin 5 sayfalık bir web sitesi ile bir çevrimiçi mağaza aynı fiyata mal olmaz. Lütfen gereksiniminizle WhatsApp üzerinden bizimle iletişime geçin, gizli ücret olmadan net ve nihai bir teklif verelim.",
      time:"Süre projeye bağlıdır. Tipik bir işletme web sitesi, içerik hazır olduktan sonra genellikle 1 ila 3 hafta içinde hazır olur. Logo ve tasarım çalışması birkaç gün sürer, sosyal medya yönetimi aylık devam eder. Projenizi anlatın, size net bir zaman çizelgesi verelim.",
      portfolio:"Çalışmalarımızı ana sayfadaki Creative Showcase'de görebilirsiniz, her hizmet sayfasında da detayları var. Sektörünüzden belirli bir örnek isterseniz WhatsApp'tan bize yazın, ilgili çalışmaları gönderelim.",
      contact:"Bize +92 324 1282633 numarasından WhatsApp ile ulaşabilir veya info.arxolontech@gmail.com adresine e-posta gönderebilirsiniz. Model Town, Lahor'dayız ve Pakistan genelindeki müşterilerle çevrimiçi çalışıyoruz.",
      location:"Arxolon Technologies, Model Town, Lahor, Pakistan'dadır. Lahor'un yanı sıra Pakistan genelinde ve yurt dışındaki müşterilerle de çevrimiçi çalışıyoruz — toplantılar WhatsApp üzerinden yapılır.",
      seo:"Her web sitesi temel sayfa içi SEO kurulumu içerir — sayfa başlıkları, açıklamalar, başlıklar ve site haritası — böylece Google sayfalarınızı dizine ekleyebilir. Daha fazla trafik için hizmet sayfaları, blog içeriği ve düzenli sosyal medya paylaşımları yardımcı olur, bu konuda da sizi yönlendiririz.",
      website:"Hızlı, mobil uyumlu işletme web siteleri oluşturuyoruz — şirket profilleri, hizmet sayfaları, çevrimiçi mağazalar veya özel web uygulamaları. Her web sitesi WhatsApp düğmesi, iletişim formu ve temel SEO kurulumu içerir, böylece ziyaretçiler size doğrudan ulaşabilir.",
      app:"Hem Android hem iOS için, temiz tasarım ve güvenli giriş ile mobil uygulamalar geliştiriyoruz. Play Store ve App Store'da yayınlamaya da yardımcı oluyoruz. Çok sayıda tekrar müşteriniz varsa uygulama değerlidir, aksi halde önce web sitesi daha iyidir — sizi dürüstçe yönlendireceğiz.",
      logo:"Birden fazla özgün logo konsepti sunuyor, sonra beğendiğinizi geliştiriyoruz. Nihai dosyalar şeffaf PNG, baskıya hazır ve düzenlenebilir vektör dosyaları (AI, SVG, PDF) içerir ve bunlar size aittir. Kartvizit ve sosyal medya kiti de eklenebilir.",
      video:"Instagram Reels, TikTok kısa videoları, tanıtım reklamları ve YouTube videoları düzenliyoruz — altyazı, akıcı geçişler ve temiz ses ile. Ham kliplerinizi gönderin, yayınlamaya hazır videoları geri gönderelim. Aylık paketler de mevcuttur.",
      ecommerce:"Moda ve perakende markaları için Shopify veya WooCommerce üzerinde çevrimiçi mağazalar oluşturuyoruz — ürün kataloğu, beden/renk seçenekleri, hızlı ödeme ve kapıda ödeme. Sipariş yönetimi de basit tutulur.",
      social:"Sosyal medyanın her iki tarafını da yapıyoruz: hesap yönetimi (aylık takvim, düzenli paylaşımlar, açıklamalar) ve ücretli pazarlama (WhatsApp sorguları getiren Facebook, Instagram ve TikTok reklamları). Haftalık raporlama paranızın nereye gittiğini gösterir.",
      graphic:"Grafik tasarımımız sosyal medya paylaşımları, el ilanları, broşürler, reklam bannerları, ambalaj ve şirket profillerini kapsar — marka renklerinizle tutarlı. Baskıya hazır, yüksek çözünürlüklü dosyalar alırsınız.",
      services:"Arxolon Technologies 9 hizmet sunar: Web Sitesi Geliştirme, Web Tasarımı, Sosyal Medya Pazarlaması, Sosyal Medya Hesap Yönetimi, Mobil Uygulama Geliştirme, Grafik Tasarım, Video Düzenleme, E-Ticaret Moda ve Perakende Mağazası ve Logolar ve Marka Kimliği. Hangi hizmet hakkında detay istersiniz?",
      start:"Başlamak çok kolay: gereksiniminizi WhatsApp üzerinden gönderin. Önce ihtiyaçlarınızı anlıyor, sonra net bir teklif ve zaman çizelgesi veriyoruz. Çalışma aşamalar halinde ilerler, böylece her adımda ilerlemeyi görebilirsiniz.",
      thanks:"Teşekkürler! Başka bir şey sormak isterseniz buraya yazın veya doğrudan WhatsApp üzerinden bizimle konuşun — sizi yönlendirmekten mutluluk duyarız.",
      fallback:"Anlaşıldı. Bu konuda daha iyi bir yanıt için lütfen WhatsApp üzerinden ekibimizle doğrudan konuşun veya aşağıdaki düğmelerden birini seçin — hizmetler, fiyat, süre veya iletişim. Yardım etmek için buradayım.",
    },
  },
  fr: {
    selectLanguage: "Choisir la langue",
    openLabel: "Let's Chat",
    closeLabel: "Fermer",
    headerSub: "En ligne · répond instantanément",
    typing: "Écrit…",
    placeholder: "Écrivez votre question…",
    sendLabel: "Envoyer le message",
    closeChat: "Fermer le chat",
    waBtn: "Discuter sur WhatsApp",
    waAria: "Discuter sur WhatsApp",
    quick: ["Quels services proposez-vous ?","Combien ça coûte ?","Combien de temps cela prendra-t-il ?","Voir le portfolio","Contact"],
    welcome: "Bonjour ! Je suis l'assistant d'Arxolon Technologies. Posez-moi vos questions sur les sites web, les réseaux sociaux, les logos ou les vidéos — ou touchez un bouton ci-dessous.",
    linkLabels: { services:"Voir les services", allServices:"Voir tous les services", seo:"Lire les conseils SEO", website:"Détails du développement web", app:"Détails de l'application mobile", logo:"Détails logo et marque", video:"Détails du montage vidéo", ecommerce:"Détails de la boutique en ligne", social:"Détails du marketing sur les réseaux sociaux", graphic:"Détails du design graphique" },
    waTopics: { price:"Je souhaite un devis pour mon projet. Mon besoin est :", time:"Je souhaite connaître le délai de mon projet.", portfolio:"Je souhaite voir votre portfolio / exemples de travaux.", contact:"Je souhaite parler à Arxolon Technologies.", location:"Je souhaite poser une question sur votre emplacement / un rendez-vous.", seo:"Je souhaite discuter du SEO de mon site web.", website:"Je souhaite un site web pour mon entreprise.", app:"Je souhaite développer une application mobile.", logo:"Je souhaite créer un logo / une identité de marque.", video:"J'ai besoin de services de montage vidéo.", ecommerce:"Je souhaite une boutique en ligne.", social:"J'ai besoin de marketing / gestion des réseaux sociaux.", graphic:"J'ai besoin de travaux de design graphique.", services:"Je souhaite des informations sur vos services.", start:"Je souhaite démarrer mon projet. Mon besoin est :", thanks:"", fallback:(raw)=>`Ma question est : ${raw}` },
    answers: {
      greeting:"Bonjour ! Je suis l'assistant d'Arxolon Technologies. Vous pouvez me poser vos questions sur les sites web, les réseaux sociaux, les logos, les vidéos ou les applications — ou toucher l'un des boutons ci-dessous.",
      price:"Nous établissons le prix après avoir examiné votre projet, car chaque entreprise a des besoins différents — par exemple, un site web de 5 pages et une boutique en ligne ne coûtent pas le même prix. Veuillez nous contacter sur WhatsApp avec votre besoin et nous vous donnerons un devis clair et final, sans frais cachés.",
      time:"Le délai dépend du projet. Un site web d'entreprise typique est généralement prêt en 1 à 3 semaines une fois le contenu prêt. Le travail de logo et de design prend quelques jours, et la gestion des réseaux sociaux est mensuelle. Parlez-nous de votre projet et nous vous donnerons un délai clair.",
      portfolio:"Vous pouvez voir notre travail dans le Creative Showcase de la page d'accueil, et chaque page de service contient aussi ses détails. Si vous souhaitez un exemple précis de votre secteur, écrivez-nous sur WhatsApp et nous vous enverrons des travaux pertinents.",
      contact:"Vous pouvez nous contacter sur WhatsApp au +92 324 1282633, ou par e-mail à info.arxolontech@gmail.com. Nous sommes à Model Town, Lahore, et travaillons en ligne avec des clients dans tout le Pakistan.",
      location:"Arxolon Technologies se trouve à Model Town, Lahore, au Pakistan. Outre Lahore, nous travaillons aussi en ligne avec des clients dans tout le Pakistan et à l'étranger — les réunions se font sur WhatsApp.",
      seo:"Chaque site web comprend une configuration SEO de base sur la page — titres, descriptions, en-têtes et plan du site — afin que Google puisse indexer vos pages. Pour plus de trafic, les pages de services, le contenu de blog et les publications régulières sur les réseaux sociaux aident, et nous vous guidons aussi là-dessus.",
      website:"Nous créons des sites web d'entreprise rapides et adaptés aux mobiles — profils d'entreprise, pages de services, boutiques en ligne ou applications web personnalisées. Chaque site comprend un bouton WhatsApp, un formulaire de contact et un SEO de base pour que les visiteurs vous contactent directement.",
      app:"Nous développons des applications mobiles pour Android et iOS, avec un design épuré et une connexion sécurisée. Nous aidons aussi à publier sur le Play Store et l'App Store. Si vous avez beaucoup de clients fidèles, une application vaut le coup, sinon un site web d'abord est préférable — nous vous guiderons honnêtement.",
      logo:"Nous proposons plusieurs concepts de logo originaux, puis affinons celui que vous aimez. Les fichiers finaux comprennent un PNG transparent, des fichiers prêts à imprimer et des fichiers vectoriels modifiables (AI, SVG, PDF) qui vous appartiennent. Une carte de visite et un kit réseaux sociaux peuvent aussi être ajoutés.",
      video:"Nous montons des Reels Instagram, des vidéos courtes TikTok, des publicités promotionnelles et des vidéos YouTube — avec sous-titres, transitions fluides et audio propre. Envoyez-nous vos clips bruts et nous vous renverrons des vidéos prêtes à publier. Des forfaits mensuels sont aussi disponibles.",
      ecommerce:"Nous créons des boutiques en ligne pour les marques de mode et de vente au détail sur Shopify ou WooCommerce — catalogue de produits, options de taille/couleur, paiement rapide et paiement à la livraison. La gestion des commandes reste simple aussi.",
      social:"Nous faisons les deux aspects des réseaux sociaux : la gestion de comptes (calendrier mensuel, publications régulières, légendes) et le marketing payant (publicités Facebook, Instagram et TikTok qui apportent des demandes WhatsApp). Les rapports hebdomadaires montrent où va votre argent.",
      graphic:"Notre design graphique couvre les publications sur les réseaux sociaux, les flyers, les brochures, les bannières publicitaires, l'emballage et les profils d'entreprise — en cohérence avec les couleurs de votre marque. Vous recevez des fichiers haute résolution prêts à imprimer.",
      services:"Arxolon Technologies propose 9 services : Développement Web, Design Web, Marketing sur les Réseaux Sociaux, Gestion de Comptes de Réseaux Sociaux, Développement d'Applications Mobiles, Design Graphique, Montage Vidéo, Boutique E-Commerce Mode et Retail, et Logos et Identité de Marque. Sur quel service souhaitez-vous des détails ?",
      start:"Commencer est très facile : envoyez votre besoin sur WhatsApp. Nous comprenons d'abord vos besoins, puis donnons un devis et un délai clairs. Le travail se fait par étapes pour que vous voyiez l'avancement à chaque pas.",
      thanks:"Merci ! Si vous avez autre chose à demander, écrivez-le ici ou parlez-nous directement sur WhatsApp — nous serons heureux de vous guider.",
      fallback:"Compris. Pour une meilleure réponse, parlez directement à notre équipe sur WhatsApp ou choisissez l'un des boutons ci-dessous — services, prix, délai ou contact. Je suis là pour vous aider.",
    },
  },
  de: {
    selectLanguage: "Sprache auswählen",
    openLabel: "Let's Chat",
    closeLabel: "Schließen",
    headerSub: "Online · antwortet sofort",
    typing: "Schreibt…",
    placeholder: "Schreiben Sie Ihre Frage…",
    sendLabel: "Nachricht senden",
    closeChat: "Chat schließen",
    waBtn: "Auf WhatsApp chatten",
    waAria: "Auf WhatsApp chatten",
    quick: ["Welche Leistungen bieten Sie an?","Was kostet das?","Wie lange dauert das?","Portfolio zeigen","Kontakt"],
    welcome: "Hallo! Ich bin der Assistent von Arxolon Technologies. Fragen Sie mich alles über Websites, Social Media, Logos oder Videos — oder tippen Sie unten auf eine Schaltfläche.",
    linkLabels: { services:"Leistungen ansehen", allServices:"Alle Leistungen ansehen", seo:"SEO-Tipps lesen", website:"Details zur Website-Entwicklung", app:"Details zur mobilen App", logo:"Details zu Logo & Marke", video:"Details zum Videoschnitt", ecommerce:"Details zum Online-Shop", social:"Details zum Social-Media-Marketing", graphic:"Details zum Grafikdesign" },
    waTopics: { price:"Ich brauche ein Preisangebot für mein Projekt. Meine Anforderung ist:", time:"Ich möchte den Zeitrahmen für mein Projekt wissen.", portfolio:"Ich möchte Ihr Portfolio / Arbeitsbeispiele sehen.", contact:"Ich möchte mit Arxolon Technologies sprechen.", location:"Ich möchte nach Ihrem Standort / einem Termin fragen.", seo:"Ich möchte über SEO für meine Website sprechen.", website:"Ich möchte eine Website für mein Unternehmen.", app:"Ich möchte eine mobile App entwickeln lassen.", logo:"Ich möchte ein Logo / eine Markenidentität gestalten lassen.", video:"Ich brauche Videoschnitt-Leistungen.", ecommerce:"Ich möchte einen Online-Shop.", social:"Ich brauche Social-Media-Marketing / -Betreuung.", graphic:"Ich brauche Grafikdesign-Arbeiten.", services:"Ich brauche Informationen über Ihre Leistungen.", start:"Ich möchte mein Projekt starten. Meine Anforderung ist:", thanks:"", fallback:(raw)=>`Meine Frage ist: ${raw}` },
    answers: {
      greeting:"Hallo! Ich bin der Assistent von Arxolon Technologies. Sie können mich alles über Websites, Social Media, Logos, Videos oder Apps fragen — oder tippen Sie auf eine der Schaltflächen unten.",
      price:"Wir erstellen den Preis nach Prüfung Ihres Projekts, weil jedes Unternehmen andere Bedürfnisse hat — zum Beispiel kosten eine 5-seitige Website und ein Online-Shop nicht gleich viel. Bitte kontaktieren Sie uns mit Ihrer Anforderung über WhatsApp, und wir geben Ihnen ein klares, endgültiges Angebot ohne versteckte Kosten.",
      time:"Der Zeitrahmen hängt vom Projekt ab. Eine typische Unternehmenswebsite ist in der Regel in 1 bis 3 Wochen fertig, sobald die Inhalte bereit sind. Logo- und Designarbeiten dauern ein paar Tage, und Social-Media-Betreuung läuft monatlich. Erzählen Sie uns von Ihrem Projekt, und wir geben Ihnen einen klaren Zeitrahmen.",
      portfolio:"Sie können unsere Arbeit im Creative Showcase auf der Startseite sehen, und jede Leistungsseite enthält auch ihre Details. Wenn Sie ein bestimmtes Beispiel aus Ihrer Branche möchten, schreiben Sie uns auf WhatsApp, und wir senden Ihnen relevante Arbeiten.",
      contact:"Sie können uns über WhatsApp unter +92 324 1282633 erreichen oder per E-Mail an info.arxolontech@gmail.com. Wir sind in Model Town, Lahore, und arbeiten online mit Kunden in ganz Pakistan.",
      location:"Arxolon Technologies befindet sich in Model Town, Lahore, Pakistan. Neben Lahore arbeiten wir auch online mit Kunden in ganz Pakistan und im Ausland — Besprechungen finden über WhatsApp statt.",
      seo:"Jede Website enthält eine grundlegende On-Page-SEO-Einrichtung — Seitentitel, Beschreibungen, Überschriften und eine Sitemap — damit Google Ihre Seiten indexieren kann. Für mehr Traffic helfen Leistungsseiten, Blog-Inhalte und regelmäßige Social-Media-Beiträge, und wir beraten Sie auch dazu.",
      website:"Wir erstellen schnelle, mobilfreundliche Unternehmenswebsites — Unternehmensprofile, Leistungsseiten, Online-Shops oder individuelle Web-Apps. Jede Website enthält eine WhatsApp-Schaltfläche, ein Kontaktformular und grundlegende SEO-Einrichtung, damit Besucher Sie direkt erreichen können.",
      app:"Wir entwickeln mobile Apps für Android und iOS, mit sauberem Design und sicherem Login. Wir helfen auch bei der Veröffentlichung im Play Store und App Store. Wenn Sie viele Stammkunden haben, lohnt sich eine App, sonst ist zuerst eine Website besser — wir beraten Sie ehrlich.",
      logo:"Wir liefern mehrere originelle Logo-Konzepte und verfeinern dann das, das Ihnen gefällt. Die finalen Dateien umfassen transparentes PNG, druckfertige und bearbeitbare Vektordateien (AI, SVG, PDF), die Ihnen gehören. Eine Visitenkarte und ein Social-Media-Kit können auch hinzugefügt werden.",
      video:"Wir schneiden Instagram Reels, TikTok-Kurzvideos, Werbeclips und YouTube-Videos — mit Untertiteln, flüssigen Übergängen und sauberem Ton. Senden Sie uns Ihre Rohclips, und wir senden Ihnen veröffentlichungsfertige Videos zurück. Monatliche Pakete sind ebenfalls verfügbar.",
      ecommerce:"Wir erstellen Online-Shops für Mode- und Einzelhandelsmarken auf Shopify oder WooCommerce — Produktkatalog, Größen-/Farboptionen, schneller Checkout und Nachnahme. Auch die Bestellverwaltung bleibt einfach.",
      social:"Wir machen beide Seiten von Social Media: Kontobetreuung (Monatskalender, regelmäßige Beiträge, Texte) und bezahltes Marketing (Facebook-, Instagram- und TikTok-Anzeigen, die WhatsApp-Anfragen bringen). Wöchentliche Berichte zeigen Ihnen, wohin Ihr Geld geht.",
      graphic:"Unser Grafikdesign umfasst Social-Media-Beiträge, Flyer, Broschüren, Werbebanner, Verpackungen und Unternehmensprofile — abgestimmt auf Ihre Markenfarben. Sie erhalten druckfertige, hochauflösende Dateien.",
      services:"Arxolon Technologies bietet 9 Leistungen: Website-Entwicklung, Webdesign, Social-Media-Marketing, Social-Media-Kontobetreuung, Entwicklung mobiler Apps, Grafikdesign, Videoschnitt, E-Commerce-Mode- und Einzelhandels-Shop sowie Logos & Markenidentität. Zu welcher Leistung möchten Sie Details?",
      start:"Der Start ist sehr einfach: Senden Sie Ihre Anforderung über WhatsApp. Wir verstehen zuerst Ihre Bedürfnisse und geben dann ein klares Angebot und einen Zeitrahmen. Die Arbeit erfolgt in Meilensteinen, damit Sie bei jedem Schritt den Fortschritt sehen können.",
      thanks:"Vielen Dank! Wenn Sie noch etwas fragen möchten, schreiben Sie es hier oder sprechen Sie direkt mit uns auf WhatsApp — wir beraten Sie gerne.",
      fallback:"Verstanden. Für eine bessere Antwort sprechen Sie bitte direkt mit unserem Team auf WhatsApp oder wählen Sie eine der Schaltflächen unten — Leistungen, Preis, Zeit oder Kontakt. Ich bin hier, um zu helfen.",
    },
  },
  hi: {
    selectLanguage:"भाषा चुनें", openLabel:"Let's Chat", closeLabel:"बंद करें", headerSub:"Online · जवाब तुरंत मिलता है", typing:"लिख रही है…", placeholder:"अपना सवाल लिखें…", sendLabel:"मैसेज भेजें", closeChat:"चैट बंद करें", waBtn:"WhatsApp पर बात करें", waAria:"WhatsApp पर बात करें",
    quick:["सेवाएँ क्या हैं?", "कीमत कितनी होगी?", "समय कितना लगेगा?", "Portfolio दिखाओ", "Contact"], welcome:"हाय! मैं Arxolon Technologies की असिस्टेंट हूँ। वेबसाइट, सोशल मीडिया, लोगो या वीडियो — जो पूछना है लिखिए, या नीचे बटन दबाइए।",
    linkLabels:{ services:"View Services", allServices:"View All Services", seo:"Read SEO Tips", website:"Website Development Details", app:"Mobile App Details", logo:"Logo & Branding Details", video:"Video Editing Details", ecommerce:"E-Commerce Store Details", social:"Social Media Marketing Details", graphic:"Graphic Design Details" },
    waTopics:{ price:"I need a price quote for my project. My requirement is:", time:"I want to know the timeline for my project.", portfolio:"I want to see your portfolio / sample work.", contact:"I want to talk to Arxolon Technologies.", location:"I want to ask about your location / a meeting.", seo:"I want to discuss SEO for my website.", website:"I want a website for my business.", app:"I want a mobile app developed.", logo:"I want a logo / brand identity designed.", video:"I need video editing services.", ecommerce:"I want an online store.", social:"I need social media marketing / management.", graphic:"I need graphic design work.", services:"I need information about your services.", start:"I want to start my project. My requirement is:", thanks:"", fallback:(raw)=>`My question is: ${raw}` },
    answers:{"greeting": "हाय! बताइए, मैं आपकी क्या मदद कर सकती हूँ?", "price": "कीमत प्रोजेक्ट देखकर बताई जाती है। WhatsApp पर अपनी ज़रूरत भेजिए, हम साफ़ और अंतिम कीमत बता देंगे।", "time": "आम वेबसाइट एक से तीन हफ़्तों में तैयार हो जाती है। लोगो का काम कुछ दिनों में हो जाता है।", "portfolio": "हमारा काम होमपेज के Creative Showcase में देखा जा सकता है।", "contact": "हमारा नंबर है: +92 324 1282633। इसी पर WhatsApp भी है।", "location": "हम Model Town, Lahore में हैं और पूरे Pakistan के साथ ऑनलाइन काम करते हैं।", "seo": "हर वेबसाइट के साथ बेसिक SEO लगाते हैं ताकि Google आपके पेज ढूँढ सके।", "website": "हम तेज़ और मोबाइल-फ्रेंडली वेबसाइट बनाते हैं, WhatsApp बटन के साथ।", "app": "हम Android और iOS दोनों के ऐप बनाते हैं।", "logo": "हम असली लोगो बनाते हैं और प्रिंट-रेडी फ़ाइलें देते हैं जो आपकी होती हैं।", "video": "हम Reels, TikTok, विज्ञापन और YouTube वीडियो एडिट करते हैं।", "ecommerce": "हम Shopify या WooCommerce पर ऑनलाइन स्टोर बनाते हैं, Cash on Delivery के साथ।", "social": "हम सोशल मीडिया अकाउंट संभालते हैं और विज्ञापन चलाते हैं जो WhatsApp पर पूछताछ लाएँ।", "graphic": "हम पोस्ट, फ्लायर, ब्रोशर और पैकेजिंग आपके ब्रांड रंगों में बनाते हैं।", "services": "हमारी सेवाएँ हैं: वेबसाइट, सोशल मीडिया, ऐप, डिज़ाइन, वीडियो, ऑनलाइन स्टोर और लोगो। आपको किसकी जानकारी चाहिए?", "start": "WhatsApp पर अपनी ज़रूरत भेजिए, हम साफ़ कीमत और समय बता देंगे।", "thanks": "बहुत धन्यवाद!", "fallback": "समझ गई। विस्तार से जवाब के लिए WhatsApp पर हमारी टीम से बात कीजिए।"},
  },
  bn: {
    selectLanguage:"ভাষা বেছে নিন", openLabel:"Let's Chat", closeLabel:"বন্ধ করুন", headerSub:"Online · সঙ্গে সঙ্গে উত্তর", typing:"লিখছে…", placeholder:"আপনার প্রশ্ন লিখুন…", sendLabel:"মেসেজ পাঠান", closeChat:"চ্যাট বন্ধ করুন", waBtn:"WhatsApp-এ কথা বলুন", waAria:"WhatsApp-এ কথা বলুন",
    quick:["সেবা কী কী আছে?", "দাম কত হবে?", "সময় কত লাগবে?", "Portfolio দেখাও", "Contact"], welcome:"হাই! আমি Arxolon Technologies-এর অ্যাসিস্ট্যান্ট। ওয়েবসাইট, সোশ্যাল মিডিয়া, লোগো বা ভিডিও — যা জানতে চান লিখুন, বা নিচে বাটন চাপুন।",
    linkLabels:{ services:"View Services", allServices:"View All Services", seo:"Read SEO Tips", website:"Website Development Details", app:"Mobile App Details", logo:"Logo & Branding Details", video:"Video Editing Details", ecommerce:"E-Commerce Store Details", social:"Social Media Marketing Details", graphic:"Graphic Design Details" },
    waTopics:{ price:"I need a price quote for my project. My requirement is:", time:"I want to know the timeline for my project.", portfolio:"I want to see your portfolio / sample work.", contact:"I want to talk to Arxolon Technologies.", location:"I want to ask about your location / a meeting.", seo:"I want to discuss SEO for my website.", website:"I want a website for my business.", app:"I want a mobile app developed.", logo:"I want a logo / brand identity designed.", video:"I need video editing services.", ecommerce:"I want an online store.", social:"I need social media marketing / management.", graphic:"I need graphic design work.", services:"I need information about your services.", start:"I want to start my project. My requirement is:", thanks:"", fallback:(raw)=>`My question is: ${raw}` },
    answers:{"greeting": "হাই! বলুন, আমি কীভাবে সাহায্য করতে পারি?", "price": "দাম প্রজেক্ট দেখে জানানো হয়। WhatsApp-এ আপনার প্রয়োজন পাঠান, আমরা পরিষ্কার ও চূড়ান্ত দাম জানিয়ে দেব।", "time": "সাধারণ ওয়েবসাইট এক থেকে তিন সপ্তাহে তৈরি হয়ে যায়। লোগোর কাজ কয়েক দিনে হয়ে যায়।", "portfolio": "আমাদের কাজ হোমপেজের Creative Showcase-এ দেখা যাবে।", "contact": "আমাদের নম্বর: +92 324 1282633। এতেই WhatsApp-ও আছে।", "location": "আমরা Model Town, Lahore-এ আছি এবং সারা Pakistan-এর সঙ্গে অনলাইনে কাজ করি।", "seo": "প্রতিটি ওয়েবসাইটে বেসিক SEO লাগাই যাতে Google আপনার পেজ খুঁজে পায়।", "website": "আমরা দ্রুত ও মোবাইল-ফ্রেন্ডলি ওয়েবসাইট বানাই, WhatsApp বাটনসহ।", "app": "আমরা Android ও iOS দুটোরই অ্যাপ বানাই।", "logo": "আমরা আসল লোগো বানাই এবং প্রিন্ট-রেডি ফাইল দিই যা আপনারই থাকে।", "video": "আমরা Reels, TikTok, বিজ্ঞাপন ও YouTube ভিডিও এডিট করি।", "ecommerce": "আমরা Shopify বা WooCommerce-এ অনলাইন স্টোর বানাই, Cash on Delivery সহ।", "social": "আমরা সোশ্যাল মিডিয়া অ্যাকাউন্ট সামলাই এবং বিজ্ঞাপন চালাই যা WhatsApp-এ জিজ্ঞাসা আনে।", "graphic": "আমরা পোস্ট, ফ্লায়ার, ব্রোশার ও প্যাকেজিং আপনার ব্র্যান্ড রঙে বানাই।", "services": "আমাদের সেবা: ওয়েবসাইট, সোশ্যাল মিডিয়া, অ্যাপ, ডিজাইন, ভিডিও, অনলাইন স্টোর ও লোগো। কোনটির তথ্য চান?", "start": "WhatsApp-এ আপনার প্রয়োজন পাঠান, আমরা পরিষ্কার দাম ও সময় জানিয়ে দেব।", "thanks": "অনেক ধন্যবাদ!", "fallback": "বুঝেছি। বিস্তারিত উত্তরের জন্য WhatsApp-এ আমাদের টিমের সঙ্গে কথা বলুন।"},
  },
  pt: {
    selectLanguage:"Selecionar idioma", openLabel:"Let's Chat", closeLabel:"Fechar", headerSub:"Online · responde na hora", typing:"Digitando…", placeholder:"Digite sua pergunta…", sendLabel:"Enviar mensagem", closeChat:"Fechar chat", waBtn:"Conversar no WhatsApp", waAria:"Conversar no WhatsApp",
    quick:["Quais serviços vocês oferecem?", "Quanto custa?", "Quanto tempo leva?", "Mostrar portfólio", "Contato"], welcome:"Oi! Sou a assistente da Arxolon Technologies. Pergunte sobre sites, redes sociais, logotipos ou vídeos, ou toque em um botão abaixo.",
    linkLabels:{ services:"View Services", allServices:"View All Services", seo:"Read SEO Tips", website:"Website Development Details", app:"Mobile App Details", logo:"Logo & Branding Details", video:"Video Editing Details", ecommerce:"E-Commerce Store Details", social:"Social Media Marketing Details", graphic:"Graphic Design Details" },
    waTopics:{ price:"I need a price quote for my project. My requirement is:", time:"I want to know the timeline for my project.", portfolio:"I want to see your portfolio / sample work.", contact:"I want to talk to Arxolon Technologies.", location:"I want to ask about your location / a meeting.", seo:"I want to discuss SEO for my website.", website:"I want a website for my business.", app:"I want a mobile app developed.", logo:"I want a logo / brand identity designed.", video:"I need video editing services.", ecommerce:"I want an online store.", social:"I need social media marketing / management.", graphic:"I need graphic design work.", services:"I need information about your services.", start:"I want to start my project. My requirement is:", thanks:"", fallback:(raw)=>`My question is: ${raw}` },
    answers:{"greeting": "Oi! Como posso ajudar você hoje?", "price": "O preço depende do seu projeto. Envie sua necessidade pelo WhatsApp e daremos um orçamento claro e final.", "time": "Um site típico leva de uma a três semanas. O logotipo leva alguns dias.", "portfolio": "Você pode ver nosso trabalho na vitrine criativa da página inicial.", "contact": "Nosso número é +92 324 1282633, também no WhatsApp.", "location": "Estamos em Model Town, Lahore, e trabalhamos online em todo o Paquistão e no exterior.", "seo": "Configuramos o SEO básico em cada site para o Google encontrar suas páginas.", "website": "Criamos sites rápidos e adaptados ao celular, com botão de WhatsApp.", "app": "Desenvolvemos aplicativos para Android e iOS.", "logo": "Criamos logotipos originais e entregamos arquivos prontos para impressão.", "video": "Editamos Reels, TikTok, anúncios e vídeos do YouTube.", "ecommerce": "Criamos lojas no Shopify ou WooCommerce com pagamento na entrega.", "social": "Gerenciamos redes sociais e anúncios que trazem consultas no WhatsApp.", "graphic": "Criamos posts, folhetos, brochuras e embalagens nas cores da sua marca.", "services": "Oferecemos sites, redes sociais, aplicativos, design, vídeo, loja online e logotipos. Qual você precisa?", "start": "Envie sua necessidade pelo WhatsApp e daremos preço e prazo claros.", "thanks": "Muito obrigada!", "fallback": "Entendi. Para uma resposta detalhada, fale com nossa equipe no WhatsApp."},
  },
  it: {
    selectLanguage:"Seleziona lingua", openLabel:"Let's Chat", closeLabel:"Chiudi", headerSub:"Online · risponde subito", typing:"Sta scrivendo…", placeholder:"Scrivi la tua domanda…", sendLabel:"Invia messaggio", closeChat:"Chiudi chat", waBtn:"Chatta su WhatsApp", waAria:"Chatta su WhatsApp",
    quick:["Quali servizi offrite?", "Quanto costa?", "Quanto tempo ci vuole?", "Mostra portfolio", "Contatto"], welcome:"Ciao! Sono l'assistente di Arxolon Technologies. Chiedimi di siti web, social media, loghi o video, oppure tocca un pulsante qui sotto.",
    linkLabels:{ services:"View Services", allServices:"View All Services", seo:"Read SEO Tips", website:"Website Development Details", app:"Mobile App Details", logo:"Logo & Branding Details", video:"Video Editing Details", ecommerce:"E-Commerce Store Details", social:"Social Media Marketing Details", graphic:"Graphic Design Details" },
    waTopics:{ price:"I need a price quote for my project. My requirement is:", time:"I want to know the timeline for my project.", portfolio:"I want to see your portfolio / sample work.", contact:"I want to talk to Arxolon Technologies.", location:"I want to ask about your location / a meeting.", seo:"I want to discuss SEO for my website.", website:"I want a website for my business.", app:"I want a mobile app developed.", logo:"I want a logo / brand identity designed.", video:"I need video editing services.", ecommerce:"I want an online store.", social:"I need social media marketing / management.", graphic:"I need graphic design work.", services:"I need information about your services.", start:"I want to start my project. My requirement is:", thanks:"", fallback:(raw)=>`My question is: ${raw}` },
    answers:{"greeting": "Ciao! Come posso aiutarti oggi?", "price": "Il prezzo dipende dal tuo progetto. Scrivici su WhatsApp con la tua esigenza e ti daremo un preventivo chiaro e finale.", "time": "Un sito tipico richiede da una a tre settimane. Il logo richiede pochi giorni.", "portfolio": "Puoi vedere i nostri lavori nella vetrina creativa della homepage.", "contact": "Il nostro numero è +92 324 1282633, anche su WhatsApp.", "location": "Siamo a Model Town, Lahore, e lavoriamo online in tutto il Pakistan e all'estero.", "seo": "Impostiamo il SEO di base su ogni sito così Google trova le tue pagine.", "website": "Creiamo siti veloci e adatti al cellulare, con pulsante WhatsApp.", "app": "Sviluppiamo app per Android e iOS.", "logo": "Creiamo loghi originali e consegniamo file pronti per la stampa.", "video": "Montiamo Reels, TikTok, annunci e video YouTube.", "ecommerce": "Creiamo negozi su Shopify o WooCommerce con pagamento alla consegna.", "social": "Gestiamo i social media e annunci che portano richieste su WhatsApp.", "graphic": "Creiamo post, volantini, brochure e packaging nei colori del tuo marchio.", "services": "Offriamo siti web, social media, app, design, video, negozio online e loghi. Quale ti serve?", "start": "Inviaci la tua esigenza su WhatsApp e ti daremo prezzo e tempi chiari.", "thanks": "Grazie mille!", "fallback": "Capito. Per una risposta dettagliata, scrivi al nostro team su WhatsApp."},
  },
  nl: {
    selectLanguage:"Taal selecteren", openLabel:"Let's Chat", closeLabel:"Sluiten", headerSub:"Online · antwoordt direct", typing:"Aan het typen…", placeholder:"Typ je vraag…", sendLabel:"Bericht verzenden", closeChat:"Chat sluiten", waBtn:"Chat op WhatsApp", waAria:"Chat op WhatsApp",
    quick:["Welke diensten bieden jullie aan?", "Wat kost het?", "Hoe lang duurt het?", "Portfolio tonen", "Contact"], welcome:"Hoi! Ik ben de assistente van Arxolon Technologies. Vraag mij over websites, social media, logo's of video's, of tik op een knop hieronder.",
    linkLabels:{ services:"View Services", allServices:"View All Services", seo:"Read SEO Tips", website:"Website Development Details", app:"Mobile App Details", logo:"Logo & Branding Details", video:"Video Editing Details", ecommerce:"E-Commerce Store Details", social:"Social Media Marketing Details", graphic:"Graphic Design Details" },
    waTopics:{ price:"I need a price quote for my project. My requirement is:", time:"I want to know the timeline for my project.", portfolio:"I want to see your portfolio / sample work.", contact:"I want to talk to Arxolon Technologies.", location:"I want to ask about your location / a meeting.", seo:"I want to discuss SEO for my website.", website:"I want a website for my business.", app:"I want a mobile app developed.", logo:"I want a logo / brand identity designed.", video:"I need video editing services.", ecommerce:"I want an online store.", social:"I need social media marketing / management.", graphic:"I need graphic design work.", services:"I need information about your services.", start:"I want to start my project. My requirement is:", thanks:"", fallback:(raw)=>`My question is: ${raw}` },
    answers:{"greeting": "Hoi! Hoe kan ik je vandaag helpen?", "price": "De prijs hangt af van je project. Stuur je wens via WhatsApp en wij geven een duidelijke, definitieve offerte.", "time": "Een typische website duurt één tot drie weken. Een logo duurt een paar dagen.", "portfolio": "Je kunt ons werk zien in de creatieve etalage op de homepage.", "contact": "Ons nummer is +92 324 1282633, ook op WhatsApp.", "location": "Wij zijn in Model Town, Lahore, en werken online in heel Pakistan en daarbuiten.", "seo": "Wij stellen basis-SEO in op elke website zodat Google je pagina's vindt.", "website": "Wij maken snelle, mobielvriendelijke websites met een WhatsApp-knop.", "app": "Wij ontwikkelen apps voor Android en iOS.", "logo": "Wij ontwerpen originele logo's en leveren drukklare bestanden.", "video": "Wij bewerken Reels, TikTok, advertenties en YouTube-video's.", "ecommerce": "Wij maken winkels op Shopify of WooCommerce met betalen bij levering.", "social": "Wij beheren social media en advertenties die WhatsApp-vragen opleveren.", "graphic": "Wij ontwerpen posts, flyers, brochures en verpakkingen in je merkkleuren.", "services": "Wij bieden websites, social media, apps, design, video, webshop en logo's. Welke heb je nodig?", "start": "Stuur je wens via WhatsApp en wij geven prijs en termijn duidelijk aan.", "thanks": "Hartelijk dank!", "fallback": "Begrepen. Voor een uitgebreid antwoord kun je ons team op WhatsApp berichten."},
  },
  ru: {
    selectLanguage:"Выбрать язык", openLabel:"Let's Chat", closeLabel:"Закрыть", headerSub:"Online · отвечает сразу", typing:"Печатает…", placeholder:"Напишите ваш вопрос…", sendLabel:"Отправить сообщение", closeChat:"Закрыть чат", waBtn:"Написать в WhatsApp", waAria:"Написать в WhatsApp",
    quick:["Какие услуги вы предлагаете?", "Сколько это стоит?", "Сколько времени займёт?", "Показать портфолио", "Контакт"], welcome:"Привет! Я ассистент Arxolon Technologies. Спросите меня о сайтах, соцсетях, логотипах или видео, или нажмите кнопку ниже.",
    linkLabels:{ services:"View Services", allServices:"View All Services", seo:"Read SEO Tips", website:"Website Development Details", app:"Mobile App Details", logo:"Logo & Branding Details", video:"Video Editing Details", ecommerce:"E-Commerce Store Details", social:"Social Media Marketing Details", graphic:"Graphic Design Details" },
    waTopics:{ price:"I need a price quote for my project. My requirement is:", time:"I want to know the timeline for my project.", portfolio:"I want to see your portfolio / sample work.", contact:"I want to talk to Arxolon Technologies.", location:"I want to ask about your location / a meeting.", seo:"I want to discuss SEO for my website.", website:"I want a website for my business.", app:"I want a mobile app developed.", logo:"I want a logo / brand identity designed.", video:"I need video editing services.", ecommerce:"I want an online store.", social:"I need social media marketing / management.", graphic:"I need graphic design work.", services:"I need information about your services.", start:"I want to start my project. My requirement is:", thanks:"", fallback:(raw)=>`My question is: ${raw}` },
    answers:{"greeting": "Привет! Чем могу помочь сегодня?", "price": "Цена зависит от вашего проекта. Напишите нам в WhatsApp вашу задачу, и мы дадим чёткую итоговую цену.", "time": "Обычный сайт занимает от одной до трёх недель. Логотип — несколько дней.", "portfolio": "Наши работы можно посмотреть в творческой витрине на главной странице.", "contact": "Наш номер: +92 324 1282633, он же в WhatsApp.", "location": "Мы находимся в Model Town, Lahore, и работаем онлайн по всему Пакистану и за рубежом.", "seo": "Мы настраиваем базовое SEO на каждом сайте, чтобы Google находил ваши страницы.", "website": "Мы создаём быстрые мобильные сайты с кнопкой WhatsApp.", "app": "Мы разрабатываем приложения для Android и iOS.", "logo": "Мы создаём оригинальные логотипы и передаём файлы, готовые к печати.", "video": "Мы монтируем Reels, TikTok, рекламу и видео для YouTube.", "ecommerce": "Мы создаём магазины на Shopify или WooCommerce с оплатой при доставке.", "social": "Мы ведём соцсети и рекламу, которая приводит запросы в WhatsApp.", "graphic": "Мы создаём посты, флаеры, брошюры и упаковку в цветах вашего бренда.", "services": "Мы предлагаем сайты, соцсети, приложения, дизайн, видео, онлайн-магазин и логотипы. Что вам нужно?", "start": "Отправьте вашу задачу в WhatsApp, и мы чётко назовём цену и сроки.", "thanks": "Большое спасибо!", "fallback": "Поняла. Для подробного ответа напишите нашей команде в WhatsApp."},
  },
  zh: {
    selectLanguage:"选择语言", openLabel:"Let's Chat", closeLabel:"关闭", headerSub:"Online · 立即回复", typing:"正在输入…", placeholder:"输入您的问题…", sendLabel:"发送消息", closeChat:"关闭聊天", waBtn:"在 WhatsApp 上聊天", waAria:"在 WhatsApp 上聊天",
    quick:["你们提供哪些服务？", "价格是多少？", "需要多长时间？", "查看作品集", "联系方式"], welcome:"您好！我是 Arxolon Technologies 的助手。您可以问我网站、社交媒体、标志或视频，或点击下方按钮。",
    linkLabels:{ services:"View Services", allServices:"View All Services", seo:"Read SEO Tips", website:"Website Development Details", app:"Mobile App Details", logo:"Logo & Branding Details", video:"Video Editing Details", ecommerce:"E-Commerce Store Details", social:"Social Media Marketing Details", graphic:"Graphic Design Details" },
    waTopics:{ price:"I need a price quote for my project. My requirement is:", time:"I want to know the timeline for my project.", portfolio:"I want to see your portfolio / sample work.", contact:"I want to talk to Arxolon Technologies.", location:"I want to ask about your location / a meeting.", seo:"I want to discuss SEO for my website.", website:"I want a website for my business.", app:"I want a mobile app developed.", logo:"I want a logo / brand identity designed.", video:"I need video editing services.", ecommerce:"I want an online store.", social:"I need social media marketing / management.", graphic:"I need graphic design work.", services:"I need information about your services.", start:"I want to start my project. My requirement is:", thanks:"", fallback:(raw)=>`My question is: ${raw}` },
    answers:{"greeting": "您好！今天我能帮您什么？", "price": "价格取决于您的项目。请通过 WhatsApp 发送您的需求，我们会给出清晰的最终报价。", "time": "普通网站需要一到三周。标志设计需要几天。", "portfolio": "您可以在主页的创意展示中查看我们的作品。", "contact": "我们的号码是 +92 324 1282633，WhatsApp 也是这个号码。", "location": "我们在 Lahore 的 Model Town，并在线为巴基斯坦各地和海外客户工作。", "seo": "我们为每个网站设置基础 SEO，让 Google 能找到您的页面。", "website": "我们制作快速、适合手机的网站，带 WhatsApp 按钮。", "app": "我们开发 Android 和 iOS 应用。", "logo": "我们设计原创标志，并交付可印刷的文件，归您所有。", "video": "我们剪辑 Reels、TikTok、广告和 YouTube 视频。", "ecommerce": "我们在 Shopify 或 WooCommerce 上建在线商店，支持货到付款。", "social": "我们管理社交媒体账户，并投放能带来 WhatsApp 咨询的广告。", "graphic": "我们用您的品牌色设计帖子、传单、手册和包装。", "services": "我们提供网站、社交媒体、应用、设计、视频、在线商店和标志。您需要哪一项？", "start": "通过 WhatsApp 发送您的需求，我们会明确告诉您价格和时间。", "thanks": "非常感谢！", "fallback": "明白了。如需详细回答，请通过 WhatsApp 联系我们的团队。"},
  },
  ja: {
    selectLanguage:"言語を選択", openLabel:"Let's Chat", closeLabel:"閉じる", headerSub:"Online · すぐ返信", typing:"入力中…", placeholder:"質問を入力…", sendLabel:"メッセージを送信", closeChat:"チャットを閉じる", waBtn:"WhatsApp でチャット", waAria:"WhatsApp でチャット",
    quick:["どんなサービスがありますか？", "料金はいくらですか？", "どれくらいかかりますか？", "ポートフォリオを見る", "連絡先"], welcome:"こんにちは！Arxolon Technologies のアシスタントです。ウェブサイト、SNS、ロゴ、動画について聞くか、下のボタンを押してください。",
    linkLabels:{ services:"View Services", allServices:"View All Services", seo:"Read SEO Tips", website:"Website Development Details", app:"Mobile App Details", logo:"Logo & Branding Details", video:"Video Editing Details", ecommerce:"E-Commerce Store Details", social:"Social Media Marketing Details", graphic:"Graphic Design Details" },
    waTopics:{ price:"I need a price quote for my project. My requirement is:", time:"I want to know the timeline for my project.", portfolio:"I want to see your portfolio / sample work.", contact:"I want to talk to Arxolon Technologies.", location:"I want to ask about your location / a meeting.", seo:"I want to discuss SEO for my website.", website:"I want a website for my business.", app:"I want a mobile app developed.", logo:"I want a logo / brand identity designed.", video:"I need video editing services.", ecommerce:"I want an online store.", social:"I need social media marketing / management.", graphic:"I need graphic design work.", services:"I need information about your services.", start:"I want to start my project. My requirement is:", thanks:"", fallback:(raw)=>`My question is: ${raw}` },
    answers:{"greeting": "こんにちは！今日はどのようにお手伝いできますか？", "price": "価格はプロジェクトによります。WhatsApp で要件を送ってください。明確な最終見積もりをお出しします。", "time": "通常のウェブサイトは1〜3週間かかります。ロゴは数日です。", "portfolio": "私たちの仕事はホームページのクリエイティブショーケースでご覧いただけます。", "contact": "私たちの番号は +92 324 1282633 で、WhatsApp も同じです。", "location": "私たちは Lahore の Model Town におり、パキスタン全土と海外とオンラインで仕事をしています。", "seo": "Google がページを見つけられるよう、各サイトに基本SEOを設定します。", "website": "WhatsApp ボタン付きの高速でモバイル対応のウェブサイトを作ります。", "app": "Android と iOS 両方のアプリを開発します。", "logo": "オリジナルのロゴをデザインし、印刷可能なファイルを納品します。所有権はあなたのものです。", "video": "Reels、TikTok、広告、YouTube 動画を編集します。", "ecommerce": "Shopify または WooCommerce でオンラインストアを作り、代金引換にも対応します。", "social": "SNS アカウントを管理し、WhatsApp の問い合わせにつながる広告を運用します。", "graphic": "ブランドカラーで投稿、チラシ、パンフレット、パッケージをデザインします。", "services": "ウェブサイト、SNS、アプリ、デザイン、動画、オンラインストア、ロゴを提供しています。どれが必要ですか？", "start": "WhatsApp で要件を送ってください。価格と期間を明確にお伝えします。", "thanks": "ありがとうございます！", "fallback": "承知しました。詳しい回答は WhatsApp でチームにお問い合わせください。"},
  },
  ko: {
    selectLanguage:"언어 선택", openLabel:"Let's Chat", closeLabel:"닫기", headerSub:"Online · 즉시 답변", typing:"입력 중…", placeholder:"질문을 입력하세요…", sendLabel:"메시지 보내기", closeChat:"채팅 닫기", waBtn:"WhatsApp으로 채팅", waAria:"WhatsApp으로 채팅",
    quick:["어떤 서비스를 제공하나요?", "가격은 얼마인가요?", "얼마나 걸리나요?", "포트폴리오 보기", "연락처"], welcome:"안녕하세요! Arxolon Technologies 어시스턴트입니다. 웹사이트, 소셜 미디어, 로고, 동영상에 대해 묻거나 아래 버튼을 눌러주세요.",
    linkLabels:{ services:"View Services", allServices:"View All Services", seo:"Read SEO Tips", website:"Website Development Details", app:"Mobile App Details", logo:"Logo & Branding Details", video:"Video Editing Details", ecommerce:"E-Commerce Store Details", social:"Social Media Marketing Details", graphic:"Graphic Design Details" },
    waTopics:{ price:"I need a price quote for my project. My requirement is:", time:"I want to know the timeline for my project.", portfolio:"I want to see your portfolio / sample work.", contact:"I want to talk to Arxolon Technologies.", location:"I want to ask about your location / a meeting.", seo:"I want to discuss SEO for my website.", website:"I want a website for my business.", app:"I want a mobile app developed.", logo:"I want a logo / brand identity designed.", video:"I need video editing services.", ecommerce:"I want an online store.", social:"I need social media marketing / management.", graphic:"I need graphic design work.", services:"I need information about your services.", start:"I want to start my project. My requirement is:", thanks:"", fallback:(raw)=>`My question is: ${raw}` },
    answers:{"greeting": "안녕하세요! 오늘 무엇을 도와드릴까요?", "price": "가격은 프로젝트에 따라 다릅니다. WhatsApp으로 요구사항을 보내주시면 명확한 최종 견적을 드리겠습니다.", "time": "일반 웹사이트는 1~3주 걸립니다. 로고는 며칠이면 됩니다.", "portfolio": "저희 작업은 홈페이지의 크리에이티브 쇼케이스에서 보실 수 있습니다.", "contact": "저희 번호는 +92 324 1282633이며 WhatsApp도 같습니다.", "location": "저희는 Lahore의 Model Town에 있으며 파키스탄 전역과 해외와 온라인으로 일합니다.", "seo": "Google이 페이지를 찾을 수 있도록 모든 사이트에 기본 SEO를 설정합니다.", "website": "WhatsApp 버튼이 있는 빠르고 모바일 친화적인 웹사이트를 만듭니다.", "app": "Android와 iOS 앱을 모두 개발합니다.", "logo": "독창적인 로고를 디자인하고 인쇄 가능한 파일을 드리며 소유권은 고객님 것입니다.", "video": "Reels, TikTok, 광고, YouTube 동영상을 편집합니다.", "ecommerce": "Shopify 또는 WooCommerce로 온라인 스토어를 만들며 착불 결제도 가능합니다.", "social": "소셜 미디어 계정을 관리하고 WhatsApp 문의를 가져오는 광고를 운영합니다.", "graphic": "브랜드 색상으로 게시물, 전단지, 브로슈어, 포장을 디자인합니다.", "services": "웹사이트, 소셜 미디어, 앱, 디자인, 동영상, 온라인 스토어, 로고를 제공합니다. 어떤 것이 필요하신가요?", "start": "WhatsApp으로 요구사항을 보내주시면 가격과 기간을 명확히 알려드리겠습니다.", "thanks": "대단히 감사합니다!", "fallback": "알겠습니다. 자세한 답변은 WhatsApp으로 저희 팀에 문의해 주세요."},
  },
  id: {
    selectLanguage:"Pilih Bahasa", openLabel:"Let's Chat", closeLabel:"Tutup", headerSub:"Online · membalas seketika", typing:"Sedang mengetik…", placeholder:"Ketik pertanyaan Anda…", sendLabel:"Kirim pesan", closeChat:"Tutup chat", waBtn:"Chat di WhatsApp", waAria:"Chat di WhatsApp",
    quick:["Layanan apa saja yang ditawarkan?", "Berapa harganya?", "Berapa lama waktunya?", "Lihat portofolio", "Kontak"], welcome:"Hai! Saya asisten Arxolon Technologies. Tanyakan tentang situs web, media sosial, logo, atau video, atau ketuk tombol di bawah.",
    linkLabels:{ services:"View Services", allServices:"View All Services", seo:"Read SEO Tips", website:"Website Development Details", app:"Mobile App Details", logo:"Logo & Branding Details", video:"Video Editing Details", ecommerce:"E-Commerce Store Details", social:"Social Media Marketing Details", graphic:"Graphic Design Details" },
    waTopics:{ price:"I need a price quote for my project. My requirement is:", time:"I want to know the timeline for my project.", portfolio:"I want to see your portfolio / sample work.", contact:"I want to talk to Arxolon Technologies.", location:"I want to ask about your location / a meeting.", seo:"I want to discuss SEO for my website.", website:"I want a website for my business.", app:"I want a mobile app developed.", logo:"I want a logo / brand identity designed.", video:"I need video editing services.", ecommerce:"I want an online store.", social:"I need social media marketing / management.", graphic:"I need graphic design work.", services:"I need information about your services.", start:"I want to start my project. My requirement is:", thanks:"", fallback:(raw)=>`My question is: ${raw}` },
    answers:{"greeting": "Hai! Bagaimana saya bisa membantu hari ini?", "price": "Harga tergantung proyek Anda. Kirim kebutuhan Anda lewat WhatsApp dan kami beri penawaran akhir yang jelas.", "time": "Situs web biasa butuh satu sampai tiga minggu. Logo butuh beberapa hari.", "portfolio": "Anda bisa melihat karya kami di Creative Showcase di halaman utama.", "contact": "Nomor kami +92 324 1282633, juga di WhatsApp.", "location": "Kami di Model Town, Lahore, dan bekerja online di seluruh Pakistan dan luar negeri.", "seo": "Kami memasang SEO dasar di setiap situs agar Google menemukan halaman Anda.", "website": "Kami membuat situs cepat dan ramah seluler dengan tombol WhatsApp.", "app": "Kami mengembangkan aplikasi Android dan iOS.", "logo": "Kami mendesain logo orisinal dan menyerahkan file siap cetak milik Anda.", "video": "Kami mengedit Reels, TikTok, iklan, dan video YouTube.", "ecommerce": "Kami membuat toko di Shopify atau WooCommerce dengan bayar di tempat.", "social": "Kami mengelola media sosial dan iklan yang mendatangkan pertanyaan WhatsApp.", "graphic": "Kami mendesain postingan, selebaran, brosur, dan kemasan dengan warna merek Anda.", "services": "Kami menawarkan situs web, media sosial, aplikasi, desain, video, toko online, dan logo. Mana yang Anda butuhkan?", "start": "Kirim kebutuhan Anda lewat WhatsApp dan kami beri harga serta waktu yang jelas.", "thanks": "Terima kasih banyak!", "fallback": "Saya mengerti. Untuk jawaban rinci, hubungi tim kami di WhatsApp."},
  },
  ms: {
    selectLanguage:"Pilih Bahasa", openLabel:"Let's Chat", closeLabel:"Tutup", headerSub:"Online · membalas serta-merta", typing:"Sedang menaip…", placeholder:"Taip soalan anda…", sendLabel:"Hantar mesej", closeChat:"Tutup sembang", waBtn:"Sembang di WhatsApp", waAria:"Sembang di WhatsApp",
    quick:["Perkhidmatan apa yang ditawarkan?", "Berapa harganya?", "Berapa lama masanya?", "Lihat portfolio", "Hubungi"], welcome:"Hai! Saya pembantu Arxolon Technologies. Tanya tentang laman web, media sosial, logo atau video, atau ketik butang di bawah.",
    linkLabels:{ services:"View Services", allServices:"View All Services", seo:"Read SEO Tips", website:"Website Development Details", app:"Mobile App Details", logo:"Logo & Branding Details", video:"Video Editing Details", ecommerce:"E-Commerce Store Details", social:"Social Media Marketing Details", graphic:"Graphic Design Details" },
    waTopics:{ price:"I need a price quote for my project. My requirement is:", time:"I want to know the timeline for my project.", portfolio:"I want to see your portfolio / sample work.", contact:"I want to talk to Arxolon Technologies.", location:"I want to ask about your location / a meeting.", seo:"I want to discuss SEO for my website.", website:"I want a website for my business.", app:"I want a mobile app developed.", logo:"I want a logo / brand identity designed.", video:"I need video editing services.", ecommerce:"I want an online store.", social:"I need social media marketing / management.", graphic:"I need graphic design work.", services:"I need information about your services.", start:"I want to start my project. My requirement is:", thanks:"", fallback:(raw)=>`My question is: ${raw}` },
    answers:{"greeting": "Hai! Bagaimana saya boleh membantu hari ini?", "price": "Harga bergantung pada projek anda. Hantar keperluan anda melalui WhatsApp dan kami beri sebut harga akhir yang jelas.", "time": "Laman web biasa mengambil masa satu hingga tiga minggu. Logo mengambil masa beberapa hari.", "portfolio": "Anda boleh melihat kerja kami dalam Creative Showcase di halaman utama.", "contact": "Nombor kami +92 324 1282633, juga di WhatsApp.", "location": "Kami di Model Town, Lahore, dan bekerja dalam talian di seluruh Pakistan dan luar negara.", "seo": "Kami memasang SEO asas pada setiap laman supaya Google menemui halaman anda.", "website": "Kami membina laman pantas dan mesra mudah alih dengan butang WhatsApp.", "app": "Kami membangunkan aplikasi Android dan iOS.", "logo": "Kami mereka logo asal dan menyerahkan fail sedia cetak milik anda.", "video": "Kami menyunting Reels, TikTok, iklan dan video YouTube.", "ecommerce": "Kami membina kedai di Shopify atau WooCommerce dengan bayar semasa penghantaran.", "social": "Kami mengurus media sosial dan iklan yang membawa pertanyaan WhatsApp.", "graphic": "Kami mereka siaran, risalah, brosur dan pembungkusan dengan warna jenama anda.", "services": "Kami menawarkan laman web, media sosial, aplikasi, reka bentuk, video, kedai dalam talian dan logo. Yang mana anda perlukan?", "start": "Hantar keperluan anda melalui WhatsApp dan kami beri harga serta masa yang jelas.", "thanks": "Terima kasih banyak!", "fallback": "Saya faham. Untuk jawapan terperinci, hubungi pasukan kami di WhatsApp."},
  },
  fa: {
    selectLanguage:"انتخاب زبان", openLabel:"Let's Chat", closeLabel:"بستن", headerSub:"Online · پاسخ فوری", typing:"در حال نوشتن…", placeholder:"پرسش خود را بنویسید…", sendLabel:"ارسال پیام", closeChat:"بستن گفتگو", waBtn:"گفتگو در WhatsApp", waAria:"گفتگو در WhatsApp",
    quick:["چه خدماتی ارائه می‌دهید؟", "قیمت چقدر است؟", "چقدر طول می‌کشد؟", "نمونه‌کارها را نشان بده", "تماس"], welcome:"سلام! من دستیار Arxolon Technologies هستم. درباره وب‌سایت، شبکه‌های اجتماعی، لوگو یا ویدیو بپرسید یا دکمه‌ای در پایین بزنید.",
    linkLabels:{ services:"View Services", allServices:"View All Services", seo:"Read SEO Tips", website:"Website Development Details", app:"Mobile App Details", logo:"Logo & Branding Details", video:"Video Editing Details", ecommerce:"E-Commerce Store Details", social:"Social Media Marketing Details", graphic:"Graphic Design Details" },
    waTopics:{ price:"I need a price quote for my project. My requirement is:", time:"I want to know the timeline for my project.", portfolio:"I want to see your portfolio / sample work.", contact:"I want to talk to Arxolon Technologies.", location:"I want to ask about your location / a meeting.", seo:"I want to discuss SEO for my website.", website:"I want a website for my business.", app:"I want a mobile app developed.", logo:"I want a logo / brand identity designed.", video:"I need video editing services.", ecommerce:"I want an online store.", social:"I need social media marketing / management.", graphic:"I need graphic design work.", services:"I need information about your services.", start:"I want to start my project. My requirement is:", thanks:"", fallback:(raw)=>`My question is: ${raw}` },
    answers:{"greeting": "سلام! امروز چطور می‌توانم کمک کنم؟", "price": "قیمت به پروژه شما بستگی دارد. نیازتان را در WhatsApp بفرستید تا قیمت نهایی و شفاف بدهیم.", "time": "وب‌سایت معمولی یک تا سه هفته طول می‌کشد. لوگو چند روز طول می‌کشد.", "portfolio": "کارهای ما را در Creative Showcase صفحه اصلی می‌توانید ببینید.", "contact": "شماره ما +92 324 1282633 است و WhatsApp هم همین است.", "location": "ما در Model Town لاهور هستیم و در سراسر پاکستان و خارج از کشور آنلاین کار می‌کنیم.", "seo": "روی هر وب‌سایت SEO پایه تنظیم می‌کنیم تا Google صفحه‌هایتان را پیدا کند.", "website": "وب‌سایت‌های سریع و مناسب موبایل با دکمه WhatsApp می‌سازیم.", "app": "برای Android و iOS برنامه می‌سازیم.", "logo": "لوگوی اصیل طراحی می‌کنیم و فایل آماده چاپ تحویل می‌دهیم که مال شماست.", "video": "Reels و TikTok و تبلیغات و ویدیوهای YouTube را ویرایش می‌کنیم.", "ecommerce": "در Shopify یا WooCommerce فروشگاه آنلاین می‌سازیم با پرداخت هنگام تحویل.", "social": "حساب‌های شبکه اجتماعی را مدیریت می‌کنیم و تبلیغاتی اجرا می‌کنیم که پرسش WhatsApp بیاورد.", "graphic": "پست، تراکت، بروشور و بسته‌بندی را با رنگ‌های برند شما طراحی می‌کنیم.", "services": "وب‌سایت، شبکه‌های اجتماعی، برنامه، طراحی، ویدیو، فروشگاه آنلاین و لوگو ارائه می‌دهیم. کدام را نیاز دارید؟", "start": "نیازتان را در WhatsApp بفرستید تا قیمت و زمان را شفاف بگوییم.", "thanks": "خیلی ممنون!", "fallback": "متوجه شدم. برای پاسخ دقیق، در WhatsApp با تیم ما صحبت کنید."},
  },
  ps: {
    selectLanguage:"ژبه وټاکئ", openLabel:"Let's Chat", closeLabel:"بند کړئ", headerSub:"Online · سمدستي ځواب", typing:"لیکي…", placeholder:"خپله پوښتنه ولیکئ…", sendLabel:"پیغام ولېږئ", closeChat:"چټ بند کړئ", waBtn:"په WhatsApp خبرې وکړئ", waAria:"په WhatsApp خبرې وکړئ",
    quick:["کوم خدمتونه وړاندې کوئ؟", "بیه څومره ده؟", "څومره وخت نیسي؟", "پورټ فولیو وښایه", "اړیکه"], welcome:"سلام! زه د Arxolon Technologies مرستیاله یم. د وېب پاڼې، ټولنیزو رسنیو، لوګو یا ویډیو په اړه وپوښتئ یا لاندې تڼۍ کېکاږئ.",
    linkLabels:{ services:"View Services", allServices:"View All Services", seo:"Read SEO Tips", website:"Website Development Details", app:"Mobile App Details", logo:"Logo & Branding Details", video:"Video Editing Details", ecommerce:"E-Commerce Store Details", social:"Social Media Marketing Details", graphic:"Graphic Design Details" },
    waTopics:{ price:"I need a price quote for my project. My requirement is:", time:"I want to know the timeline for my project.", portfolio:"I want to see your portfolio / sample work.", contact:"I want to talk to Arxolon Technologies.", location:"I want to ask about your location / a meeting.", seo:"I want to discuss SEO for my website.", website:"I want a website for my business.", app:"I want a mobile app developed.", logo:"I want a logo / brand identity designed.", video:"I need video editing services.", ecommerce:"I want an online store.", social:"I need social media marketing / management.", graphic:"I need graphic design work.", services:"I need information about your services.", start:"I want to start my project. My requirement is:", thanks:"", fallback:(raw)=>`My question is: ${raw}` },
    answers:{"greeting": "سلام! نن څنګه مرسته کولای شم؟", "price": "بیه ستاسو په پروژې پورې اړه لري. خپله اړتیا په WhatsApp راولېږئ، موږ به روښانه وروستۍ بیه درکړو.", "time": "عادي وېب پاڼه له یوې تر درې اونیو وخت نیسي. لوګو څو ورځې نیسي.", "portfolio": "زموږ کار د کور پاڼې په Creative Showcase کې لیدلای شئ.", "contact": "زموږ شمېره +92 324 1282633 ده، WhatsApp هم همدا دی.", "location": "موږ په Model Town, Lahore کې یو او په ټول پاکستان او بهر کې آنلاین کار کوو.", "seo": "په هره وېب پاڼه بنسټیز SEO لګوو تر څو Google ستاسو پاڼې ومومي.", "website": "ګړندۍ او موبایل ته مناسبې وېب پاڼې جوړوو د WhatsApp تڼۍ سره.", "app": "د Android او iOS دواړو لپاره اپلیکېشن جوړوو.", "logo": "اصلي لوګو ډیزاین کوو او چاپ ته چمتو فایلونه درکوو چې ستاسو دي.", "video": "Reels، TikTok، اعلانونه او YouTube ویډیوګانې ایډیټ کوو.", "ecommerce": "په Shopify یا WooCommerce آنلاین هټۍ جوړوو د سپارلو پر وخت تادیې سره.", "social": "ټولنیزې رسنۍ سمبالوو او اعلانونه چلوو چې WhatsApp پوښتنې راوړي.", "graphic": "پوسټونه، پاڼې، بروشر او بسته‌بندي ستاسو د برانډ په رنګونو ډیزاین کوو.", "services": "موږ وېب پاڼه، ټولنیزې رسنۍ، اپلیکېشن، ډیزاین، ویډیو، آنلاین هټۍ او لوګو وړاندې کوو. کوم یو غواړئ؟", "start": "خپله اړتیا په WhatsApp راولېږئ، موږ به بیه او وخت روښانه درته ووایو.", "thanks": "ډېره مننه!", "fallback": "پوه شوم. د تفصیلي ځواب لپاره په WhatsApp زموږ له ټیم سره خبرې وکړئ."},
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
    const FALLBACK_LOCALE = { ur: "ar-SA", ps: "ur-PK", fa: "ar-SA", bn: "hi-IN", ms: "id-ID" };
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
    recognition.lang = VOICE_LOCALE[langRef.current] || "en-US";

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
    recognitionRef.current.lang = VOICE_LOCALE[langRef.current] || "en-US";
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
          dir={["ar", "fa", "ps"].includes(lang) ? "rtl" : "ltr"}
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

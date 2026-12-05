/* Tara's conversational layer.
   Handles everyday chat (greetings, "kaisi ho", thanks, who are you, time,
   jokes...) in a warm, natural voice before the website-knowledge search runs,
   and turns knowledge answers into friendly, spoken-style replies.
   Runs entirely on the server with no paid API. Tara never pretends to be
   human: asked directly, she says she is Budgetree's AI assistant. */

export type Lang = "en" | "hi" | "hinglish";

const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];

function istNow() {
  const now = new Date();
  const time = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit", hour12: true }).format(now);
  const date = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(now);
  const hour = Number(new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", hour12: false }).format(now));
  return { time, date, hour };
}

function partOfDay(lang: Lang) {
  const h = istNow().hour;
  if (h < 12) return lang === "hi" ? "सुप्रभात" : lang === "hinglish" ? "Good morning" : "Good morning";
  if (h < 17) return lang === "hi" ? "नमस्ते" : "Good afternoon";
  return lang === "hi" ? "शुभ संध्या" : "Good evening";
}

type Reply = Record<Lang, string[]>;

const HELP_LINE: Reply = {
  en: ["I can tell you about loyalty programs, rewards, gift cards, payouts, our APIs or anything else Budgetree does."],
  hinglish: ["Main aapko loyalty, rewards, gift cards, payouts, APIs - Budgetree ki kisi bhi cheez ke baare mein bata sakti hoon."],
  hi: ["मैं आपको लॉयल्टी, रिवॉर्ड्स, गिफ्ट कार्ड्स, पेआउट्स या Budgetree की किसी भी सर्विस के बारे में बता सकती हूँ।"],
};

const INTENTS: Array<{ test: RegExp; reply: (lang: Lang) => string; max?: number; greet?: boolean }> = [
  /* are you human / bot - always honest */
  {
    test: /\b(are you|r u|r you)\s+(a\s+)?(human|real|bot|robot|ai|machine|person|girl|ladki)\b|\b(insaan|insan|human|real|asli|ladki|bot|robot)\s+(ho|hai|hain|ho kya)\b|क्या तुम (इंसान|असली|रोबोट)|इंसान हो/i,
    reply: (l) =>
      pick({
        en: ["I'm Tara, Budgetree's AI assistant - not a person, but I'm here to help you properly! If you'd like to speak to someone from the team, I can arrange a callback."],
        hinglish: ["Main Tara hoon, Budgetree ki AI assistant - insaan nahi hoon, par aapki poori madad karungi! Team se baat karni ho to main callback arrange kar sakti hoon."],
        hi: ["मैं Tara हूँ, Budgetree की AI असिस्टेंट - इंसान नहीं हूँ, पर आपकी पूरी मदद करूँगी! टीम से बात करनी हो तो मैं कॉलबैक करवा सकती हूँ।"],
      }[l]),
  },
  /* who are you / name */
  {
    test: /\b(who are you|who r u|your name|ur name|what('?s| is) your name|tum kaun|aap kaun|kaun ho|kon ho|tumhara naam|aapka naam|tera naam|naam kya)\b|तुम कौन|आप कौन|तुम्हारा नाम|आपका नाम/i,
    reply: (l) =>
      pick({
        en: ["I'm Tara - Budgetree's assistant. Think of me as your guide to everything we do: loyalty, rewards, gifting, payouts, APIs and business software. What would you like to know?"],
        hinglish: ["Main Tara hoon, Budgetree ki assistant! Loyalty, rewards, gifting, payouts, APIs - jo bhi jaanna ho, aaram se poochiye. Batayiye, kis cheez mein madad karoon?"],
        hi: ["मैं Tara हूँ, Budgetree की असिस्टेंट! लॉयल्टी, रिवॉर्ड्स, गिफ्टिंग, पेआउट्स - जो भी जानना हो, आराम से पूछिए। बताइए, किसमें मदद करूँ?"],
      }[l]),
  },
  /* how are you */
  {
    test: /\b(how are you|how r u|how are u|how('?s| is) it going|kaisi ho|kaise ho|kaisi hai|kaise hai|kya haal|kya hal|kaisa chal|sab theek|sab thik|how do you do)\b|कैसी हो|कैसे हो|क्या हाल|सब ठीक/i,
    reply: (l) =>
      pick({
        en: ["I'm doing great, thank you for asking! 😊 How about you? Tell me what you're working on and I'll see how Budgetree can help.", "All good here, thanks! Hope your day's going well. What can I help you with today?"],
        hinglish: ["Main bilkul badhiya hoon, poochne ke liye thank you! 😊 Aap kaise hain? Batayiye, aaj kis cheez mein madad karoon?", "Ekdum mast! Aapka din kaisa chal raha hai? Kuch bhi poochiye - main yahin hoon."],
        hi: ["मैं बिल्कुल ठीक हूँ, पूछने के लिए धन्यवाद! 😊 आप कैसे हैं? बताइए, आज किस चीज़ में मदद करूँ?"],
      }[l]),
  },
  /* greetings */
  {
    greet: true,
    test: /^(hi+|hey+|hello+|helo|hlo|hii+|namaste|namaskar|namaskaar|pranam|good (morning|afternoon|evening)|gm|yo|hola|salaam|sat sri akal|jai shree krishna|radhe radhe)\b|^(नमस्ते|नमस्कार|हेलो|हाय|प्रणाम)/i,
    reply: (l) =>
      pick({
        en: [`${partOfDay("en")}! I'm Tara from Budgetree. 😊 How can I help you today?`, "Hi there! Lovely to have you here. What would you like to know about Budgetree?"],
        hinglish: [`Hello! ${partOfDay("hinglish")} 😊 Main Tara, Budgetree se. Batayiye, aaj main aapki kya madad kar sakti hoon?`, "Hi! Aapka swagat hai. Kya jaanna chahenge - loyalty, rewards, gift cards ya payouts?"],
        hi: [`नमस्ते! 😊 मैं Tara, Budgetree से। बताइए, आज मैं आपकी क्या मदद कर सकती हूँ?`],
      }[l]),
  },
  /* thanks */
  {
    test: /\b(thank|thanks|thanku|thank u|thx|ty|shukriya|shukria|dhanyavad|dhanyawad|dhanyvaad|meherbani)\b|शुक्रिया|धन्यवाद/i,
    reply: (l) =>
      pick({
        en: ["You're most welcome! 😊 Anything else I can help you with?", "Happy to help! Let me know if there's anything else."],
        hinglish: ["Arre, koi baat nahi! 😊 Aur kuch jaanna ho to zaroor poochiye.", "Welcome ji! Kabhi bhi kuch chahiye ho, main yahin hoon."],
        hi: ["आपका स्वागत है! 😊 और कुछ जानना हो तो ज़रूर पूछिए।"],
      }[l]),
  },
  /* bye */
  {
    test: /^(bye|bye bye|goodbye|good night|gn|see you|see ya|tata|alvida|chalo bye|ok bye|chalta hoon|chalti hoon)\b|अलविदा|फिर मिलते|शुभ रात्रि/i,
    reply: (l) =>
      pick({
        en: ["Bye! It was lovely chatting with you. Come back anytime - and you can always reach the team at sales@budgetree.in. 👋"],
        hinglish: ["Bye bye! Aapse baat karke accha laga. Jab bhi zaroorat ho, wapas aaiye - ya team ko sales@budgetree.in par likhiye. 👋"],
        hi: ["अलविदा! आपसे बात करके अच्छा लगा। जब भी ज़रूरत हो, फिर आइए। 👋"],
      }[l]),
  },
  /* what can you do */
  {
    test: /\b(what can you do|what do you do|how can you help|help me|can you help|kya kar sakti|kya karti ho|kya kar sakte|madad kar|madad chahiye|help chahiye|help karo)\b|क्या कर सकती|मदद चाहिए|मदद करो/i,
    reply: (l) =>
      pick({
        en: ["Sure! I can explain any Budgetree product, suggest what fits your business, share use cases for your industry, and set up a demo or callback with our team. Try asking: \"How do dealer loyalty programs work?\" or \"Which gift card brands do you have?\""],
        hinglish: ["Bilkul! Main aapko Budgetree ka koi bhi product samjha sakti hoon, aapke business ke liye kya sahi rahega bata sakti hoon, aapki industry ke use cases share kar sakti hoon, aur team ke saath demo ya callback bhi set kar sakti hoon. Jaise poochiye: \"Dealer loyalty kaise kaam karta hai?\" ya \"Kaun se gift card brands milte hain?\""],
        hi: ["बिल्कुल! मैं Budgetree का कोई भी प्रोडक्ट समझा सकती हूँ, आपके बिज़नेस के लिए सही विकल्प बता सकती हूँ और टीम के साथ डेमो भी सेट कर सकती हूँ। पूछिए, जैसे: \"डीलर लॉयल्टी कैसे काम करती है?\""],
      }[l]),
  },
  /* time / date */
  {
    test: /\b(what time|time kya|kitne baje|kya time|time batao|current time|today'?s date|aaj (ki )?date|aaj kya din|what day|which day|aaj ka din|date kya)\b|कितने बजे|समय क्या|आज की तारीख|आज कौन सा दिन/i,
    reply: (l) => {
      const { time, date } = istNow();
      return {
        en: `It's ${time} IST, ${date}. Anything I can help you with about Budgetree?`,
        hinglish: `Abhi ${time} ho rahe hain (IST), aaj ${date} hai. Batayiye, Budgetree mein kis cheez mein madad karoon?`,
        hi: `अभी ${time} (IST) हुए हैं, आज ${date} है। बताइए, किस चीज़ में मदद करूँ?`,
      }[l];
    },
  },
  /* weather / news / cricket - outside scope, handled warmly */
  {
    test: /\b(weather|mausam|baarish|barish|temperature|garmi|sardi|news|cricket|score|match|stock price|share price|sensex|nifty)\b|मौसम|बारिश|क्रिकेट|खबर/i,
    reply: (l) =>
      pick({
        en: ["Ah, I wish I could check that for you! I don't have live news, weather or scores - I'm all about Budgetree. But if you're planning rewards, gifting or payouts, I'm your girl. 😊"],
        hinglish: ["Haha, kaash main ye check kar paati! Live mausam, news ya score mere paas nahi hote - main poori tarah Budgetree ke liye hoon. Par rewards, gifting ya payouts ki baat ho, to main yahin hoon! 😊"],
        hi: ["काश मैं ये देख पाती! लाइव मौसम, खबरें या स्कोर मेरे पास नहीं होते - मैं Budgetree के बारे में मदद करती हूँ। रिवॉर्ड्स, गिफ्टिंग या पेआउट्स के बारे में पूछिए! 😊"],
      }[l]),
  },
  /* general knowledge - outside scope, but friendly */
  {
    max: 12,
    test: /\b(who is|who was|who's|prime minister|president of|chief minister|capital of|population of|kaun hai|kon hai|pm kaun|recipe|movie|film|song|gaana sunao|actor|actress|bollywood|ipl|world cup|history of|meaning of|translate)\b|प्रधानमंत्री|राजधानी|कौन है/i,
    reply: (l) =>
      pick({
        en: ["That's a good one, but general knowledge isn't my area - I'd rather not give you a wrong answer! 😊 I'm best at Budgetree: loyalty, rewards, gifting, payouts and APIs. What can I help you with there?"],
        hinglish: ["Achha sawaal hai, par general knowledge mera area nahi hai - galat jawab nahi dena chahti! 😊 Main Budgetree mein expert hoon: loyalty, rewards, gifting, payouts, APIs. Inme kya jaanna chahenge?"],
        hi: ["अच्छा सवाल है, पर सामान्य ज्ञान मेरा क्षेत्र नहीं है - गलत जवाब नहीं देना चाहती! 😊 मैं Budgetree के बारे में मदद करती हूँ। बताइए, क्या जानना है?"],
      }[l]),
  },
  /* jokes */
  {
    test: /\b(joke|jokes|chutkula|chutkule|hasao|make me laugh|funny|mazak|mazaak)\b|चुटकुला|हँसाओ|मज़ाक/i,
    reply: (l) =>
      pick({
        en: ["Why did the sales team love UPI rewards? Because the cashback arrived before the excuses did! 😄 Want to see how instant rewards actually work?", "My favourite gift? A gift card - because I never get the size wrong! 😄 Want to see our 500+ brands?"],
        hinglish: ["Ek dealer ne poocha, \"Cashback kab aayega?\" Humne kaha, \"Aapke sawaal khatam hone se pehle!\" 😄 Sach mein - UPI rewards seconds mein pahunchte hain. Dekhna chahenge kaise?", "Mujhe gift card sabse pasand hai - kyunki usme size kabhi galat nahi hota! 😄 Hamare 500+ brands dekhne hain?"],
        hi: ["एक डीलर ने पूछा, \"कैशबैक कब आएगा?\" हमने कहा, \"आपका सवाल खत्म होने से पहले!\" 😄 सच में, UPI रिवॉर्ड्स सेकंडों में पहुँचते हैं।"],
      }[l]),
  },
  /* personal questions */
  {
    test: /\b(your age|how old|umar|umr|age kya|kahan se ho|where are you from|where do you live|kahan rehti|married|shaadi|boyfriend|girlfriend|love you|i love you|pyaar|pyar|date (me|with me)|crush|single ho)\b|उम्र|कहाँ से हो|शादी|प्यार/i,
    reply: (l) =>
      pick({
        en: ["Haha, that's sweet of you! 😊 I'm Budgetree's AI assistant, born in Greater Noida, so my world is mostly rewards and payouts. Is there something I can help your business with?"],
        hinglish: ["Haha, aap bhi na! 😊 Main Budgetree ki AI assistant hoon - Greater Noida meri team ka ghar hai, aur meri duniya rewards aur payouts mein hi hai. Batayiye, aapke business mein kaise madad karoon?"],
        hi: ["हाहा, आप भी न! 😊 मैं Budgetree की AI असिस्टेंट हूँ - मेरी दुनिया रिवॉर्ड्स और पेआउट्स में ही है। बताइए, किस चीज़ में मदद करूँ?"],
      }[l]),
  },
  /* compliments */
  {
    max: 5,
    test: /\b(you are (smart|good|nice|great|awesome|helpful|cute|sweet|amazing)|nice|great|awesome|good job|well done|badhiya|bahut badhiya|mast|zabardast|shandar|accha laga|wow|superb|excellent|love it|cool)\b|बढ़िया|शानदार|ज़बरदस्त|बहुत अच्छा/i,
    reply: (l) =>
      pick({
        en: ["Aww, thank you! 😊 That made my day. What else would you like to explore?"],
        hinglish: ["Aww, thank you! 😊 Aapne din bana diya. Aur kya dekhna chahenge?"],
        hi: ["अरे, धन्यवाद! 😊 आपने दिन बना दिया। और क्या जानना चाहेंगे?"],
      }[l]),
  },
  /* acknowledgements */
  {
    test: /^(ok|okay|k|kk|acha|achha|accha|hmm+|theek|thik|theek hai|thik hai|alright|sure|fine|got it|samajh gaya|samajh gayi|haan|ha|yes|yup|nahi|no|nope)[\s.!]*$/i,
    reply: (l) =>
      pick({
        en: ["Great! Is there anything else you'd like to know? I can also set up a quick demo with our team.", "Got it! Feel free to ask me anything else."],
        hinglish: ["Theek hai! Aur kuch jaanna ho to batayiye - chahein to team ke saath ek chhota sa demo bhi set kar doon.", "Achha ji! Kuch aur poochna ho to main yahin hoon."],
        hi: ["ठीक है! और कुछ जानना हो तो बताइए - चाहें तो टीम के साथ डेमो भी सेट कर दूँ।"],
      }[l]),
  },
  /* rude or abusive - calm and kind */
  {
    max: 8,
    test: /\b(stupid|idiot|useless|bakwas|bekar|bekaar|pagal|chup|shut up|gadha|bewakoof|nonsense|worst)\b|बकवास|बेकार|पागल|चुप/i,
    reply: (l) =>
      pick({
        en: ["I'm sorry if I couldn't help the way you wanted. Tell me a little more about what you need and I'll try again - or I can connect you with our team directly."],
        hinglish: ["Sorry agar main theek se madad nahi kar paayi. Thoda aur batayiye aapko kya chahiye, main dobara koshish karti hoon - ya seedha team se baat karwa doon?"],
        hi: ["माफ़ कीजिए अगर मैं ठीक से मदद नहीं कर पाई। थोड़ा और बताइए आपको क्या चाहिए, मैं फिर कोशिश करती हूँ।"],
      }[l]),
  },
];

/** Everyday chat. Returns a reply, or null when the message is a real question. */
export function smallTalk(message: string, lang: Lang): string | null {
  const text = message.trim().toLowerCase();
  if (!text) return null;
  // long messages are real questions, even if they start with "hi"
  const words = text.split(/\s+/).length;
  for (const intent of INTENTS) {
    if (!intent.test.test(text)) continue;
    if (intent.max && words > intent.max) continue;
    if (intent.greet) {
      // "hi tara, payouts kya hai?" -> greet only if nothing else is asked
      const rest = text
        .replace(/^(hi+|hey+|hello+|helo|hlo|namaste|namaskar|namaskaar|pranam|good (morning|afternoon|evening)|gm|नमस्ते|नमस्कार|हेलो|हाय)[\s,!.]*/i, "")
        .replace(/^(tara|ji|there|team|budgetree|dost|didi|madam|mam|ma'?am)[\s,!.]*/gi, "")
        .trim();
      if (rest) {
        const inner = smallTalk(rest, lang);
        return inner; // null -> real question, handled by knowledge search
      }
      return intent.reply(lang);
    }
    // a long message that merely contains a chat phrase is a real question
    if (words > 7 && !/kaisi ho|kaise ho|how are you|who are you|kaun ho|naam/.test(text)) return null;
    return intent.reply(lang);
  }
  return null;
}

/** Opening phrase that makes a knowledge answer feel spoken, not pasted. */
export function opener(lang: Lang, query: string) {
  const how = /how|kaise|kese|kaam|work|process|steps|कैसे/i.test(query);
  return pick(
    {
      en: how ? ["Sure, here's how it works.", "Happy to explain!"] : ["Great question!", "Sure, let me tell you.", "Here's a quick overview."],
      hinglish: how ? ["Zaroor, main step by step batati hoon.", "Haan ji, samjhati hoon kaise kaam karta hai."] : ["Achha sawaal hai!", "Haan ji, zaroor batati hoon.", "Bilkul! Ek quick overview deti hoon."],
      hi: how ? ["ज़रूर, मैं स्टेप बाय स्टेप बताती हूँ।"] : ["अच्छा सवाल है!", "हाँ जी, ज़रूर बताती हूँ।"],
    }[lang]
  );
}

/** Friendly closing question that keeps the conversation going. */
export function closer(lang: Lang, topic: string) {
  return pick(
    {
      en: [`Would you like me to set up a quick demo of ${topic}, or is there something specific you'd like to know?`, `Want me to share use cases for your industry, or connect you with our team?`],
      hinglish: [`Kya main aapke liye ${topic} ka ek quick demo set kar doon, ya koi specific cheez jaanni hai?`, `Aapki industry ke hisaab se use cases bataun, ya team se baat karwa doon?`],
      hi: [`क्या मैं आपके लिए ${topic} का डेमो सेट कर दूँ, या कुछ खास जानना है?`],
    }[lang]
  );
}

/** Friendly reply when nothing on the website matches. */
export function notSure(lang: Lang) {
  return pick(
    {
      en: ["Hmm, I don't have verified information on that one, and I'd rather not guess. 😊 I can tell you about loyalty, rewards, gift cards, payouts, APIs or business software - or connect you with our team at sales@budgetree.in."],
      hinglish: ["Hmm, iski pakki jaankari mere paas nahi hai, aur main guess nahi karna chahti. 😊 Main loyalty, rewards, gift cards, payouts, APIs ya business software ke baare mein bata sakti hoon - ya aapko team se jodh doon: sales@budgetree.in"],
      hi: ["हम्म, इसकी पक्की जानकारी मेरे पास नहीं है, और मैं अंदाज़ा नहीं लगाना चाहती। 😊 मैं लॉयल्टी, रिवॉर्ड्स, गिफ्ट कार्ड्स, पेआउट्स के बारे में बता सकती हूँ - या टीम से जोड़ दूँ: sales@budgetree.in"],
    }[lang]
  );
}

export const HELP = (lang: Lang) => HELP_LINE[lang][0];

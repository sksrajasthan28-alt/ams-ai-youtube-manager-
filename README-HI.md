# AMS AI YouTube Manager

यह Next.js starter app आपके `@creationformarketing` चैनल के लिए हिंदी content planning dashboard है।

## इसमें क्या है
- वीडियो आइडिया जनरेशन
- हिंदी स्क्रिप्ट जनरेशन
- SEO title और description
- बिना API key के demo/fallback mode
- `OPENAI_API_KEY` सेट करने पर server-side AI generation

## Android से deploy करने का आसान तरीका
1. GitHub पर नया repository `ams-ai-youtube-manager` बनाएँ।
2. इस ZIP को डाउनलोड करके extract करें।
3. repository में सभी फाइलें और `app` folder upload करें। GitHub mobile पर Add file / Upload files इस्तेमाल कर सकते हैं।
4. Vercel में GitHub से import करें और इस repository को चुनें।
5. Deploy दबाएँ। ऐप demo mode में भी खुलेगा।

## AI चालू करना
Vercel > Project > Settings > Environment Variables में:
- Name: `OPENAI_API_KEY`
- Value: अपनी निजी API key

फिर Redeploy करें। API key को कभी GitHub code में न डालें। API provider पर खर्च हो सकता है; ₹0 पर demo mode चलता है।

## महत्वपूर्ण
यह starter अभी सीधे YouTube पर वीडियो upload नहीं करता। इसके लिए Google Cloud project, YouTube Data API, OAuth consent/configuration, secure token handling और upload workflow अलग से सेट करना होगा। शुरुआत में पहले content workflow को टेस्ट करें।

# AMS AI YouTube Manager — Version 2.0

Hindi-first YouTube creator dashboard built with Next.js 15.

## Features
- Hindi video ideas, scripts, SEO title/description
- Storyboard and thumbnail prompt generation
- Demo mode works without an AI key
- OpenAI API integration (server-side key)
- Export a complete content pack as TXT
- Responsive mobile-friendly web app / installable PWA manifest
- YouTube OAuth connection and direct video upload (up to 100 MB in this starter)

## Run locally
1. Install Node.js 20 or later.
2. Extract the ZIP and open the folder in a terminal.
3. Run `npm install`.
4. Copy `.env.example` to `.env.local` and fill in keys.
5. Run `npm run dev`, then open http://localhost:3000.

## OpenAI setup
Set `OPENAI_API_KEY` in `.env.local` or Vercel Environment Variables. Keep it private; never commit it to GitHub. Without it, the app uses demo content.

## YouTube upload setup
1. Open Google Cloud Console and create/select a project.
2. Enable **YouTube Data API v3**.
3. Configure OAuth consent screen and add your Google account as a test user while the app is in testing.
4. Create an OAuth Client ID of type **Web application**.
5. Add this exact Authorized redirect URI:
   `https://YOUR-DEPLOYED-DOMAIN/api/youtube/callback`
6. Add these environment variables in Vercel:
   - `YOUTUBE_CLIENT_ID`
   - `YOUTUBE_CLIENT_SECRET`
   - `YOUTUBE_REDIRECT_URI` (must exactly match the URI above)
   - `APP_SESSION_SECRET` (a long random secret, at least 32 characters)
7. Redeploy, open the app, and click **Google से YouTube Connect करें**.

The app encrypts OAuth tokens in an HttpOnly cookie. For production at scale, use a persistent encrypted token store, CSRF/rate limiting, resumable uploads, and a database-backed user/account model. YouTube API verification or quota restrictions may apply to public uploads.

## Important limitations
- This version generates scripts, plans and prompts. It does **not** render an MP4 or generate an actual thumbnail image; connect a video/image generation provider to add that.
- Upload endpoint currently limits video size to 100 MB and is intended as a starter integration, not a high-volume upload service.
- No native Android APK is included. The responsive web app can be opened on Android; browser menu > Add to Home screen can install it as a PWA-style shortcut.
- Review content and rights before publishing. AI-generated content should be checked for accuracy and originality.

# Replylark

Ask a programming question out loud and hear a short reply. This Next.js 16.5 tutorial uses React, TypeScript, Tailwind CSS and AssemblyAI.

## Run locally

1. Install the project dependencies with `npm ci`.
2. Create a file named `.env` in the same folder as `package.json`. Add your own values as shown below. Leave the voice ID blank to use the default library voice, or paste your own voice ID.
3. Run `npm run dev` and open [localhost](http://localhost:3000).
4. Click **Click to talk**, allow microphone access, ask “What is a React prop?” and click **Finish recording**. Try “Can you give me an example?” as a follow-up.

```dotenv
ASSEMBLYAI_API_KEY=
ASSEMBLYAI_VOICE_ID=
```

You need an [AssemblyAI account](https://www.assemblyai.com/dashboard/signup) with access to speech-to-text, LLM Gateway and text-to-speech. [Check current billing](https://www.assemblyai.com/docs/billing-and-pricing) before testing. The LLM Gateway is billed separately. Use only a voice you have permission to use.

## Follow the request

- `hooks/useVoiceConversation.ts` records a question and sends the audio and message history to `/api/talk`.
- `app/api/talk/route.ts` receives the form data and coordinates the three API calls in `lib/assemblyai.ts`.
- The browser displays the transcript and reply, then plays the returned audio. Refreshing the page clears the conversation.

This is a local teaching example. Keep your key server-side and leave `.env` out of Git. The endpoint makes billable requests. Add authentication, rate limiting, input validation and upload limits before making it publicly accessible.

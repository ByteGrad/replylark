# Replylark

> [!WARNING]
> **Demo and educational purposes only. Do not deploy this code as-is or use it in production.**
>
> The `/api/talk` endpoint has no authentication or rate limits. Anyone who can reach it can trigger paid API calls on your account. Keep the demo local, keep your API key on the server, and never commit `.env`.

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

## Rights and disclaimer

© 2026 ByteGrad Sp. z o.o. All rights reserved.

Publishing this repository grants no additional rights or licenses to ByteGrad’s code or materials. No rights may be inferred from this demo beyond those provided by applicable law or [GitHub’s Terms of Service](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service#5-license-grant-to-other-users). Third-party software and services remain subject to their own terms.

ByteGrad provides this demo “as is,” without warranties of any kind, including any guarantee of accuracy, security, availability, or fitness for a particular purpose. You are responsible for reviewing and testing the code and for any third-party charges you incur.

To the fullest extent permitted by law, ByteGrad Sp. z o.o. disclaims liability for losses or damages arising from using or relying on this demo, including data loss, security incidents, and unexpected API charges. Nothing in this notice limits rights or liabilities that cannot legally be excluded.

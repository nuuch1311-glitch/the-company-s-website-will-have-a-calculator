# ТӨГС ТОНОГТ website

Bilingual Mongolian/English Next.js site with facade systems, net-area calculator, FAQ, quote request form and an AI chat widget.

The Next.js baseline was restored from the existing website deployment. The previous repository homepage was only a static placeholder.

## Development and checks

Use the package manager specified in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm exec tsc --noEmit
node scripts/check-features.cjs
pnpm build
```

The calculator measures a single rectangular facade: width × height − window/door area. It does not invent material prices or provide a binding quotation.

## External services

Configure environment variables separately for Preview and Production, then redeploy. Never commit secret values.

- `GEMINI_API_KEY` (or `GOOGLE_GENERATIVE_AI_API_KEY`): server-only Google Gemini access. Without it, chat explicitly reports that setup is pending and offers the company phone number. The chat UI discloses that questions may be sent to Google; visitors should not enter confidential or personal data.
- `WEB3FORMS_ACCESS_KEY`: server-only quote email delivery. Without it, `/api/quote` returns 503 and the UI does not claim successful delivery. A successful HTTP response alone is insufficient; the provider's `success` flag must also be true. Server-side Web3Forms use requires an appropriate paid plan and server IP allowlisting: https://docs.web3forms.com/getting-started/api-reference

File upload is not implemented: the UI explicitly says attachments must be arranged by phone instead of pretending that sending a filename uploads a file. The quote endpoint never logs submitted personal details. Before configuring live credentials for a public high-traffic launch, provision suitable provider quotas and abuse controls.

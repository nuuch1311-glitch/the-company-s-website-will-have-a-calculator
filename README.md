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

## Deploy on Netlify

`netlify.toml` sets the build command to `pnpm run build`, publish directory to `.next`, Node.js to 22, and a frozen dependency install. The package-manager version stays specified by `package.json`. Netlify automatically adapts supported Next.js projects; do not export this site as static HTML because `/api/chat` and `/api/quote` require server functions.

1. In Netlify, open **Projects → Add new project → Import an existing project**, then choose GitHub.
2. Select `nuuch1311-glitch/the-company-s-website-will-have-a-calculator`.
3. For the first deployment, select branch **vercel-agent/complete-website-components**. `main` does not yet contain the website restoration in PR #2. After that PR is merged, you can switch production tracking to `main`.
4. Confirm build command `pnpm run build` and publish directory `.next`, then select **Deploy site**.
5. Test the generated Netlify URL before changing any domain DNS. Verify both logos, language switching, calculator (20 × 10 − 25 = 175 m²), FAQ, chat and quote error handling. No Vercel domain or DNS changes are included in this migration preparation.
6. Configure the server-side service variables described above using Netlify's environment-variable controls, including the Functions scope where available. Enter values directly in Netlify; do not paste keys into chat or commit them. Redeploy after changing variables.

Vercel Analytics is rendered only on Vercel, not on Netlify. Live Gemini responses and email delivery still require the external service configuration described above. Netlify Free's credit limits apply; verify the current plan limits before launch.

References: https://docs.netlify.com/snippets/frameworks/nextjs-config-values/ and https://docs.netlify.com/manage/projects/add-new-project/

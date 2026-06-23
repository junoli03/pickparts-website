# PickParts Website Deployment

This is a static website. Deploy only these items:

- `index.html`
- `styles.css`
- `script.js`
- `assets/`
- `vendor/`

Do not deploy the source PDF files unless the company wants them public.

## Recommended Hosting

Use Cloudflare Pages.

1. Create a GitHub repository and upload the website files above.
2. In Cloudflare, open Workers & Pages.
3. Create a Pages project from the GitHub repository.
4. Use these build settings:
   - Framework preset: None
   - Build command: empty
   - Output directory: `/`
5. Deploy.
6. Add a custom domain after the site is live.

## Domain

`pickparts.com` already has DNS records and appears to be registered. It cannot be used until the company owns or controls that domain.

Current DNS check returned:

- A: `76.223.54.146`
- A: `13.248.169.48`
- NS: `ns1.afternic.com`
- NS: `ns2.afternic.com`

If the company buys or obtains `pickparts.com`, point it to Cloudflare Pages using Cloudflare's custom domain instructions.

## Drag And Drop Package

A ready-to-upload package is available at:

`deploy/pickparts-site.zip`

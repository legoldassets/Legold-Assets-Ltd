# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Hosting on Hostinger (automatic via GitHub)

Every push to `main` runs `.github/workflows/deploy-hostinger.yml`, which builds the site into plain static files and publishes them to the `hostinger` branch.

One-time setup in Hostinger hPanel → **Advanced → Git**:

1. Repository: this GitHub repository (for a private repository, add the SSH key hPanel shows as a Deploy key in GitHub → Settings → Deploy keys).
2. Branch: `hostinger`. Install path: leave empty (deploys into `public_html`, which must be empty first).
3. Click **Auto deployment**, copy the webhook URL, and add it in GitHub → Settings → Webhooks (content type `application/json`, "Just the push event").

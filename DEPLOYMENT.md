# Deploying Brooklyn AI Wizard to Vercel

This guide will help you deploy your website to Vercel as a static site.

## Prerequisites

1. GitHub account with your code pushed
2. Vercel account (free) - sign up at [vercel.com](https://vercel.com)

## Step-by-Step Deployment

### 1. Push Your Code to GitHub

First, make sure all your latest changes are on GitHub:

```bash
# Add your changes
git add .
git commit -m "Ready for Vercel deployment"

# Push to GitHub (use the GIT_URL secret you set up)
git push $GIT_URL main
```

### 2. Import to Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **"Import Git Repository"**
3. Select your GitHub repository: `autowizardsh/brooklyn-ai-wizard`
4. Click **"Import"**

### 3. Configure Build Settings

Vercel should auto-detect the settings from `vercel.json`, but verify:

- **Framework Preset**: Vite
- **Build Command**: `vite build`
- **Output Directory**: `dist/public`
- **Install Command**: `npm install`

### 4. Add Environment Variables

Click **"Environment Variables"** and add these three variables:

| Name | Value |
|------|-------|
| `VITE_EMAILJS_SERVICE_ID` | `service_yj2wb6s` |
| `VITE_EMAILJS_TEMPLATE_ID` | `template_nhq4kp9` |
| `VITE_EMAILJS_PUBLIC_KEY` | `Ky6xNSfqswxS5qisG` |

### 5. Deploy!

Click **"Deploy"** and wait 1-2 minutes. Vercel will:
- Install dependencies
- Build your static site
- Deploy it to a `.vercel.app` URL

### 6. Custom Domain (Optional)

Once deployed, you can add your custom domain:
1. Go to your project settings in Vercel
2. Click **"Domains"**
3. Add your domain and follow DNS instructions

## Important Notes

### Development vs Production

- **Replit (Development)**: Uses Express server (`npm run dev`)
- **Vercel (Production)**: Pure static site (no Express needed)

This is perfectly fine! The Express server is only used for local development on Replit. Your production site on Vercel is 100% static and faster.

### Contact Form

Your contact form uses EmailJS to send emails directly from the browser, so it works perfectly on a static site without any backend!

## Troubleshooting

### Build Fails on Vercel

If you see errors like "Cannot find module 'express'", make sure:
- Build command is exactly: `vite build` (not `npm run build`)
- Output directory is: `dist/public`

### Contact Form Not Working

Make sure all three EmailJS environment variables are added in Vercel settings with the correct values.

### Need Help?

Check Vercel's build logs in the deployments tab - they'll show exactly what went wrong.

---

## Quick Deploy Checklist

- [ ] Code pushed to GitHub
- [ ] Vercel account created
- [ ] Repository imported to Vercel
- [ ] Environment variables added
- [ ] Site deployed successfully
- [ ] Contact form tested on live site
- [ ] (Optional) Custom domain configured

**Your site will be live at**: `https://your-project-name.vercel.app`

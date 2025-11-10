# Deploying to Netlify

This guide will help you deploy your Pocket Bank Studio application to Netlify.

## Prerequisites

1. A Netlify account (sign up at https://www.netlify.com)
2. Your Supabase credentials ready

## Deployment Steps

### Option 1: Deploy via Netlify CLI

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Login to Netlify:
```bash
netlify login
```

3. Initialize your site:
```bash
netlify init
```

4. Deploy:
```bash
netlify deploy --prod
```

### Option 2: Deploy via Git (Recommended)

1. Push your code to GitHub, GitLab, or Bitbucket
2. Go to https://app.netlify.com
3. Click "Add new site" > "Import an existing project"
4. Connect your Git provider
5. Select your repository
6. Configure build settings (should be auto-detected from netlify.toml):
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Node version**: 18

### Option 3: Manual Deploy via Netlify Drop

1. Build your project locally:
```bash
npm run build
```

2. Go to https://app.netlify.com/drop
3. Drag and drop the `dist` folder

## Environment Variables

You need to configure the following environment variables in Netlify:

1. Go to your site dashboard on Netlify
2. Navigate to "Site settings" > "Environment variables"
3. Add these variables:

```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

**Important**: Get these values from your Supabase project dashboard at:
https://app.supabase.com/project/YOUR_PROJECT_ID/settings/api

## Configuration Files

The following files have been created for Netlify deployment:

- **netlify.toml**: Main configuration file with build settings, redirects, and headers
- **public/_redirects**: SPA routing configuration (backup for netlify.toml redirects)

## Post-Deployment Checklist

- [ ] Verify environment variables are set correctly
- [ ] Test all routes (SPA routing should work)
- [ ] Check that authentication works with Supabase
- [ ] Verify security headers are applied (use https://securityheaders.com)
- [ ] Test on mobile devices
- [ ] Configure custom domain (if applicable)

## Migrating from Vercel

### Domain Configuration

If you were using a custom domain on Vercel:

1. Remove the domain from Vercel
2. Add it to Netlify:
   - Go to "Site settings" > "Domain management"
   - Click "Add custom domain"
   - Follow the DNS configuration instructions

### Environment Variables

Your environment variables from Vercel need to be manually copied to Netlify as listed above.

### Continuous Deployment

Netlify will automatically deploy when you push to your main branch (similar to Vercel).

## Troubleshooting

### Build Fails

- Check the build logs in Netlify dashboard
- Ensure Node version is set to 18 in netlify.toml
- Verify all dependencies are in package.json

### 404 Errors on Routes

- Ensure `_redirects` file exists in `public/` folder
- Check that netlify.toml has the redirect configuration

### Environment Variables Not Working

- Ensure variables start with `VITE_` prefix
- Rebuild and redeploy after adding new variables

## Additional Resources

- [Netlify Documentation](https://docs.netlify.com)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html#netlify)
- [Supabase Documentation](https://supabase.com/docs)

## Performance Optimization

The netlify.toml file includes:
- Asset caching for 1 year (immutable assets)
- CSS and JS bundling and minification
- Image compression
- Security headers

Your site should perform optimally out of the box.

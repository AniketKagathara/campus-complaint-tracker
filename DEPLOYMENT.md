# Deployment Guide

## Overview

CTC can be deployed to various platforms. This guide covers the most common options.

## Vercel Deployment (Recommended)

### Prerequisites
- GitHub account
- Vercel account (free tier available)

### Steps

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial CTC deployment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ctc.git
git push -u origin main
```

2. **Connect to Vercel**
- Go to https://vercel.com
- Click "New Project"
- Import your GitHub repository
- Click "Deploy"

3. **Add Environment Variables**
- Go to project Settings → Environment Variables
- Add:
  ```
  NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
  NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
  ```

### Custom Domain
- Go to project Settings → Domains
- Add your custom domain
- Update DNS records with Vercel's values

## GitHub Pages Deployment

### Prerequisites
- GitHub account
- Your own domain (optional)

### Steps

1. **Create GitHub Pages branch**
```bash
git checkout --orphan gh-pages
git reset --hard
git commit --allow-empty -m "Initial gh-pages"
git push origin gh-pages
```

2. **Configure GitHub Pages**
- Go to repository Settings → Pages
- Set source to `gh-pages` branch
- Save

3. **Deploy**
- Push your code to main branch
- GitHub Actions will auto-deploy to gh-pages

4. **Custom Domain (Optional)**
- In Settings → Pages → Custom domain
- Add your domain
- Update DNS CNAME record

## AWS Amplify Deployment

### Prerequisites
- AWS account
- GitHub repository

### Steps

1. **Go to AWS Amplify Console**
2. **Connect repository**
   - Select GitHub as source
   - Authorize and select your repository
   - Select main branch

3. **Add environment variables**
   - NEXT_PUBLIC_SUPABASE_URL
   - NEXT_PUBLIC_SUPABASE_ANON_KEY

4. **Deploy**
   - Review settings
   - Click "Save and Deploy"

## Netlify Deployment

### Prerequisites
- Netlify account
- GitHub repository

### Steps

1. **Connect to Netlify**
   - Go to https://netlify.com
   - Click "New site from Git"
   - Select GitHub
   - Choose your repository

2. **Build settings**
   - Build command: (leave empty for static files)
   - Publish directory: `public`

3. **Add environment variables**
   - Go to Site settings → Build & deploy → Environment
   - Add Supabase credentials

4. **Deploy**
   - Click "Deploy site"

## Docker Deployment

### Dockerfile
```dockerfile
FROM node:16-alpine

WORKDIR /app

COPY public ./public
COPY scripts ./scripts

EXPOSE 3000

CMD ["npx", "http-server", "public", "-p", "3000"]
```

### Build and Run
```bash
docker build -t ctc .
docker run -p 3000:3000 ctc
```

## Environment Variables Required

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# Optional: For email notifications
SENDGRID_API_KEY=your-key
GMAIL_USER=your-email@gmail.com
GMAIL_PASSWORD=your-app-password

# Optional: For production
DOMAIN_URL=https://your-domain.com
```

## Pre-deployment Checklist

- [ ] Database schema created in Supabase
- [ ] Environment variables configured
- [ ] Initial admin user created
- [ ] Initial owner user created
- [ ] All files pushed to repository
- [ ] Domain registered (if using custom domain)
- [ ] Email provider configured (if using notifications)
- [ ] SSL certificate enabled
- [ ] CORS configured in Supabase

## Post-deployment Tasks

1. **Test all features**
   - Student registration and login
   - Create complaint
   - Admin login and dashboard
   - Owner login and settings

2. **Monitor performance**
   - Check Vercel/hosting analytics
   - Monitor Supabase usage
   - Set up error tracking

3. **Backup strategy**
   - Regular Supabase backups
   - Export important data

4. **Update DNS**
   - Update college email/announcements
   - Share platform URL with students
   - Train admin users

## Troubleshooting

### 404 Errors
- Ensure all files are deployed
- Check build settings
- Verify public folder path

### Database Connection Errors
- Verify environment variables
- Check Supabase project is active
- Test connection string

### Authentication Issues
- Clear browser cache
- Verify Supabase credentials
- Check RLS policies

### Performance Issues
- Optimize images
- Enable Supabase caching
- Consider CDN

## Monitoring & Analytics

### Supabase Monitoring
- Go to project → Logs
- Monitor API usage
- Check database performance

### Application Monitoring
- Set up error tracking (Sentry, DataDog)
- Monitor uptime (Pingdom, UptimeRobot)
- Track user analytics (Plausible, Fathom)

## Scaling

As the platform grows:

1. **Database optimization**
   - Add indexes on frequently queried fields
   - Archive old complaints
   - Implement data retention policies

2. **Performance**
   - Implement caching layer (Redis)
   - Use CDN for static assets
   - Optimize database queries

3. **Infrastructure**
   - Increase Supabase compute resources
   - Scale to multiple regions
   - Load balancing

## Support

For deployment issues:
- Check Vercel/hosting documentation
- Review Supabase status page
- Open issue on GitHub

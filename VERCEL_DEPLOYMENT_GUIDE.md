# Campus Complaint Tracker - Complete Vercel Deployment Guide

## Step 1: Prepare Your Project (Local Machine)

### 1.1 Clone or Download the Project
```bash
# If using GitHub
git clone https://github.com/YOUR_USERNAME/campus-complaint-tracker.git
cd campus-complaint-tracker

# OR download as ZIP and extract
unzip campus-complaint-tracker.zip
cd campus-complaint-tracker
```

### 1.2 Install Dependencies
```bash
npm install
# or
pnpm install
```

### 1.3 Set Up Environment Variables Locally
Create a `.env.local` file in the project root:
```
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY
```

Replace `YOUR_PROJECT` and `YOUR_ANON_KEY` with values from your Supabase dashboard.

### 1.4 Test Locally
```bash
npm run dev
```
Visit `http://localhost:3000` to verify everything works.

---

## Step 2: Set Up Supabase Project

### 2.1 Create Supabase Account
1. Go to [supabase.com](https://supabase.com)
2. Click "Start your project" or sign in
3. Create a new account if needed

### 2.2 Create a New Project
1. Click "New project"
2. Choose a name: `campus-complaint-tracker`
3. Create a strong database password
4. Select a region closest to your location
5. Click "Create new project"
6. Wait for project to initialize (2-3 minutes)

### 2.3 Get API Keys
1. Go to Project Settings (gear icon) → API
2. Copy and save:
   - **Project URL** - Your `NEXT_PUBLIC_SUPABASE_URL`
   - **Anon Public Key** - Your `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Keep these safe! You'll need them later

### 2.4 Create Database Tables
1. Go to SQL Editor in Supabase Dashboard
2. Click "New Query"
3. Copy the entire content from `/scripts/01-init-schema.sql`
4. Paste it in the SQL Editor
5. Click "Run"
6. Wait for tables to be created
7. You should see success messages

### 2.5 Enable Row Level Security (RLS)
1. Go to Authentication → Policies
2. For each table (users, complaints, admin_logs):
   - Click the table name
   - Enable "Enable RLS" if not already enabled
   - Click "New Policy" and add default policies (follow the schema comments for guidance)

---

## Step 3: Push Code to GitHub

### 3.1 Initialize Git Repository
```bash
git init
git add .
git commit -m "Initial commit: Campus Complaint Tracker"
```

### 3.2 Create GitHub Repository
1. Go to [github.com](https://github.com)
2. Click "+" → "New repository"
3. Name it: `campus-complaint-tracker`
4. Choose Public or Private
5. Click "Create repository"

### 3.3 Push Code to GitHub
```bash
git remote add origin https://github.com/YOUR_USERNAME/campus-complaint-tracker.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

---

## Step 4: Deploy to Vercel

### 4.1 Create Vercel Account
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub (recommended)
3. Authorize Vercel to access your GitHub account

### 4.2 Import Project
1. Click "Add New..." → "Project"
2. Click "Import Git Repository"
3. Paste your GitHub repo URL: `https://github.com/YOUR_USERNAME/campus-complaint-tracker`
4. Click "Continue"

### 4.3 Configure Environment Variables
1. Under "Environment Variables" section, add:
   - **Key**: `NEXT_PUBLIC_SUPABASE_URL`
   - **Value**: Your Supabase Project URL
   - Click "Add"

2. Add second variable:
   - **Key**: `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **Value**: Your Supabase Anon Key
   - Click "Add"

### 4.4 Deploy
1. Click "Deploy"
2. Wait for deployment to complete (3-5 minutes)
3. You'll get a live URL: `https://your-project.vercel.app`

### 4.5 Test Deployment
1. Visit your live URL
2. Test all features:
   - Student registration and login
   - Complaint submission
   - Admin login and dashboard
   - Owner panel
   - View analytics and reports

---

## Step 5: Update DNS (Optional - for Custom Domain)

If you want to use a custom domain:

### 5.1 Add Domain to Vercel
1. Go to Vercel Dashboard → Settings → Domains
2. Click "Add"
3. Enter your domain (e.g., `complaint-tracker.youruni.edu`)
4. Follow instructions to update DNS records at your registrar

### 5.2 DNS Configuration
Vercel will show you the DNS records to add. Add them to your domain registrar:
- Update A record
- Update CNAME records
- Wait for DNS propagation (up to 24 hours)

---

## Step 6: Set Up Continuous Deployment

### 6.1 Auto-Deploy on Git Push
- By default, Vercel auto-deploys on every push to main
- To change this, go to Vercel → Settings → Git
- Configure branch deployment rules if needed

### 6.2 Preview Deployments
- Every pull request gets a preview URL
- Share preview URLs with team for testing before merging

---

## Step 7: Monitor and Maintain

### 7.1 View Logs
1. Go to Vercel Dashboard → Deployments
2. Click on any deployment to see logs
3. Check for any errors

### 7.2 Performance Analytics
1. Go to Analytics tab in Vercel
2. Monitor page load times and traffic
3. Check Web Vitals scores

### 7.3 Update Environment Variables
1. Go to Settings → Environment Variables
2. Update values as needed
3. Click "Edit" or "Delete" to manage variables

### 7.4 Rollback Deployments
1. Go to Deployments
2. Find the previous successful deployment
3. Click the three dots → "Promote to Production"

---

## Troubleshooting

### Issue: "Build failed"
- Check Vercel logs for error messages
- Verify all environment variables are set
- Ensure Supabase tables are created correctly
- Run `npm run build` locally to test

### Issue: "Environment variables not found"
- Verify variables are added in Vercel → Settings → Environment Variables
- Restart deployment after adding variables
- Check for typos in variable names

### Issue: "Cannot connect to Supabase"
- Verify `NEXT_PUBLIC_SUPABASE_URL` is correct
- Verify `NEXT_PUBLIC_SUPABASE_ANON_KEY` is correct
- Check Supabase project is running (not paused)
- Verify RLS policies allow public access

### Issue: "HTML files not rendering"
- Ensure `public/` folder files are in Git repo
- Check that Next.js is properly configured
- Verify static files are being served correctly

### Issue: "Login not working"
- Check Supabase Auth is enabled
- Verify user table exists with correct columns
- Check RLS policies for auth tables
- Test locally first with `npm run dev`

---

## Security Checklist

- [ ] Environment variables are hidden (never commit `.env.local`)
- [ ] GitHub repo is private if handling sensitive data
- [ ] Supabase RLS policies are configured
- [ ] Database backups are enabled in Supabase
- [ ] CORS is configured in Supabase (if needed)
- [ ] Rate limiting is enabled for auth endpoints
- [ ] Passwords are hashed (default with Supabase)
- [ ] Admin accounts use strong passwords

---

## Next Steps

### After Deployment
1. Share the live URL with your team
2. Gather feedback from users
3. Monitor error logs and performance
4. Plan improvements based on usage

### Features to Add
- Email notifications for complaints
- SMS alerts for urgent cases
- Advanced analytics dashboards
- Mobile app version
- API documentation
- User activity logging

### Performance Optimization
- Enable Vercel Edge Cache
- Optimize images with Next.js Image
- Implement infinite scroll for large lists
- Add database query optimization
- Use Vercel Analytics to identify bottlenecks

---

## Support & Resources

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Supabase Docs**: https://supabase.com/docs
- **Vercel Support**: https://vercel.com/support
- **GitHub Help**: https://docs.github.com

Good luck deploying your Campus Complaint Tracker! 🚀

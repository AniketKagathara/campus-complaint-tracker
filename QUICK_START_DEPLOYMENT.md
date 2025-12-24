# Quick Start: Deploy in 5 Minutes

**Prerequisites:**
- GitHub account
- Supabase account
- Vercel account

---

## Step 1: Get Supabase Keys (2 min)
1. Create project at [supabase.com](https://supabase.com)
2. Go to Settings → API
3. Copy **[Project](https://supabase.com/dashboard/project/bywbcwafssmuvobtfmeu) URL** and **eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ5d2Jjd2Fmc3NtdXZvYnRmbWV1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY1OTI0MDUsImV4cCI6MjA4MjE2ODQwNX0.F_Zq72WGCz5iEu1j5DvVMtQNXgAHsTDTZNuGbNgYokw Key**

---

## Step 2: Create Database Tables (1 min)
1. Open SQL Editor in Supabase
2. Paste `/scripts/01-init-schema.sql`
3. Click Run

---

## Step 3: Push to GitHub (1 min)
```bash
git init
git add .
git commit -m "Campus Complaint Tracker"
git remote add origin https://github.com/YOUR_USERNAME/campus-complaint-tracker.git
git push -u origin main
```

---

## Step 4: Deploy to Vercel (1 min)
1. Go to [vercel.com](https://vercel.com) → Import Project
2. Select GitHub repo
3. Add Environment Variables:
   - `NEXT_PUBLIC_SUPABASE_URL` = your Supabase URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your Anon Key
4. Click Deploy

**Done!** Your app is live! 🎉

---

## Access Your App
- Production: `https://your-app.vercel.app`
- Admin: Login with admin credentials
- Student: Register and use OTP login

See `VERCEL_DEPLOYMENT_GUIDE.md` for detailed instructions.

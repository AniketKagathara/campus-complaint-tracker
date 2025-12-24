# Campus Complaint Tracker (CTC)

## Overview

Campus Complaint Tracker (CTC) is a confidential, transparent platform where students can report campus issues without fear, with guaranteed anonymity and real-time tracking.

### Key Features

- **Student Portal**: Anonymous complaint submission with OTP-based authentication
- **Admin Dashboard**: Manage complaints, send responses, track analytics
- **Owner Panel**: System administration, settings management, admin user management
- **Real-time Tracking**: Students can monitor complaint status
- **Categorized System**: Infrastructure, Cleanliness, Faculty, Ragging, Other
- **Secure & Confidential**: Row Level Security and encrypted communications

## Tech Stack

- **Frontend**: HTML, CSS, JavaScript (Vanilla)
- **Backend**: Supabase (PostgreSQL + Auth)
- **Security**: Row Level Security (RLS), Email OTP verification
- **Hosting**: Cloud-ready (Vercel, AWS, or any static host)

## Project Structure

```
public/
├── index.html                          # Homepage
├── about.html                          # About page
├── student-login.html                  # Student login
├── student-register.html               # Student registration
├── student-dashboard.html              # Student complaint tracking
├── admin-login.html                    # Admin login
├── admin-dashboard.html                # Admin management panel
├── owner-login.html                    # Owner login
├── owner-panel.html                    # Owner system panel
├── styles/
│   ├── main.css                        # Global styles
│   ├── dashboard.css                   # Dashboard layouts
│   ├── admin-dashboard.css             # Admin-specific styles
│   └── owner-panel.css                 # Owner-specific styles
└── scripts/
    ├── supabase-config.js              # Supabase client setup
    ├── student-login.js                # Student auth
    ├── student-register.js             # Student registration
    ├── student-dashboard.js            # Student portal logic
    ├── admin-login.js                  # Admin auth
    ├── admin-dashboard.js              # Admin dashboard logic
    ├── owner-login.js                  # Owner auth
    ├── owner-panel.js                  # Owner panel logic
    ├── index.js                        # Homepage logic
    └── about.js                        # About page logic

scripts/
└── 01-init-schema.sql                  # Database initialization
```

## Setup Instructions

### Prerequisites

- Supabase account (https://supabase.com)
- Node.js (for development server, optional)
- Git for version control

### 1. Create Supabase Project

1. Go to https://supabase.com and create a new project
2. Note your project URL and Anon Key
3. Run the database initialization script:
   - Go to SQL Editor in Supabase
   - Copy contents of `scripts/01-init-schema.sql`
   - Execute the query

### 2. Configure Environment Variables

Create a `.env.local` file (or set in your hosting platform):

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Deploy

**Option A: Vercel (Recommended)**
```bash
npm install -g vercel
vercel
```

**Option B: GitHub Pages**
- Push to GitHub
- Enable GitHub Pages in settings
- Deploy from main branch

**Option C: Any Static Host**
- Simply upload the `public/` folder contents

### 4. Create Initial Admin & Owner

After deployment:

1. Go to Supabase SQL Editor
2. Insert admin user:
```sql
INSERT INTO admins (username, email, full_name, password_hash)
VALUES ('admin1', 'admin@college.edu', 'Admin User', 'hashed_password');
```

3. Insert owner user:
```sql
INSERT INTO owners (username, email, full_name, password_hash)
VALUES ('owner1', 'owner@college.edu', 'Owner User', 'hashed_password');
```

## User Roles

### Student
- Register account with enrollment number
- Submit complaints anonymously
- Track complaint status
- View responses from admins
- Edit profile

### Admin
- View all complaints
- Respond to complaints via email
- Update complaint status
- View analytics and reports
- Filter by category and status

### Owner
- Edit platform settings
- Manage admin users
- Edit About page content
- View system analytics
- Backup and maintenance

## API Endpoints

All API calls use Supabase REST API.

### Complaints
- `GET /rest/v1/complaints` - List complaints
- `POST /rest/v1/complaints` - Create complaint
- `PATCH /rest/v1/complaints` - Update complaint status
- `GET /rest/v1/complaints?student_id=eq.UUID` - Get student's complaints

### Students
- `POST /rest/v1/students` - Create student account
- `GET /rest/v1/students?id=eq.UUID` - Get student profile

### Admins
- `GET /rest/v1/admins` - List admin users
- `POST /rest/v1/admins` - Create admin user
- `PATCH /rest/v1/admins` - Update admin

## Security Features

1. **Row Level Security (RLS)**
   - Students can only view their own complaints
   - Admins can view all complaints
   - Owners have full access

2. **Email Verification**
   - OTP-based authentication for students
   - Supabase Auth handles session management

3. **Data Encryption**
   - Supabase encrypts data at rest
   - HTTPS for all communications

## Future Enhancements

- [ ] Real email notifications via SendGrid/Gmail
- [ ] Advanced analytics dashboard with charts
- [ ] File upload for complaint evidence
- [ ] Mobile app (React Native)
- [ ] SMS notifications
- [ ] Complaint escalation workflow
- [ ] Public complaint statistics dashboard
- [ ] Anonymous feedback on admin responses

## Troubleshooting

### Database Connection Issues
- Verify SUPABASE_URL and SUPABASE_ANON_KEY
- Check network connectivity
- Ensure Supabase project is active

### OTP Not Sending
- Configure email provider in settings
- Verify student email is correct
- Check Supabase email settings

### Admin Can't Login
- Verify admin user exists in database
- Check password hash is correct
- Clear browser cache and try again

## Support

For issues and feature requests, open an issue on the project repository.

## License

Campus Complaint Tracker is built for hackathon purposes. Modify and use as needed.

---

Built with ❤️ for students who deserve to be heard.

# 🚀 Supabase Setup Guide - Arise & Shine VT

Complete setup instructions for the Premium Automotive Digital Garage database.

## ✅ Completed Steps

- [x] Installed `@supabase/supabase-js` and `@supabase/ssr`
- [x] Created `.env.local` with Supabase credentials
- [x] Created Supabase client (`lib/supabase/client.ts`)
- [x] Created Supabase server client (`lib/supabase/server.ts`)
- [x] Created TypeScript database types (`types/database.ts`)
- [x] Created middleware for authentication (`middleware.ts`)
- [x] Created reusable query functions (`lib/supabase/queries.ts`)
- [x] Created database schema SQL (`supabase/schema.sql`)

## 🗄️ Next Steps: Database Setup

### **1. Create Database Tables**

Go to your Supabase Dashboard:
👉 https://[YOUR-PROJECT-REF].supabase.co

1. Click on **SQL Editor** in the left sidebar
2. Click **New Query**
3. Copy and paste the contents of `supabase/schema.sql`
4. Click **Run** (or press Cmd/Ctrl + Enter)

This will create:
- ✅ All database tables (profiles, vehicles, service_records, rewards, appointments)
- ✅ Enums for member status, service types, and appointment status
- ✅ Row Level Security (RLS) policies
- ✅ Indexes for performance
- ✅ Triggers for automatic timestamps
- ✅ Function to auto-create profiles on signup

### **2. Verify Setup**

Run these queries in the SQL Editor to verify:

```sql
-- Check tables exist
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public';

-- Check RLS is enabled
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public';
```

You should see all 5 tables with RLS enabled.

### **3. Enable Email Auth (Optional)**

If you want email/password authentication:

1. Go to **Authentication** → **Providers**
2. Enable **Email** provider
3. Configure email templates (optional)
4. Set up redirect URLs:
   - Site URL: `http://localhost:3000`
   - Redirect URLs: `http://localhost:3000/auth/callback`

### **4. Test with Sample Data (Optional)**

To add test data, uncomment the sample data section in `supabase/schema.sql` and replace `YOUR_USER_ID_HERE` with your actual user ID after signing up.

## 📂 Project Structure

```
arise-shine-vt/
├── lib/
│   └── supabase/
│       ├── client.ts          # Browser-side client
│       ├── server.ts          # Server-side client
│       ├── queries.ts         # Reusable queries
│       └── README.md          # Usage documentation
├── types/
│   └── database.ts            # TypeScript interfaces
├── supabase/
│   └── schema.sql             # Database schema
├── middleware.ts              # Auth middleware
├── .env.local                 # Supabase credentials (NEVER COMMIT!)
└── .gitignore                 # Ignores .env.local
```

## 🔐 Security Notes

### **Environment Variables**
- ✅ `.env.local` is in `.gitignore`
- ✅ Never commit Supabase keys to git
- ✅ Use environment variables in production

### **Row Level Security (RLS)**
All tables have RLS enabled. Users can only:
- View their own data
- Update their own data
- Insert data linked to their account

### **Authentication**
- Middleware protects `/garage` routes
- Unauthenticated users are redirected to `/login`
- Session tokens are automatically refreshed

## 🎨 Database Schema Overview

### **profiles**
User accounts and membership info
- Links to `auth.users.id`
- Tracks reward points and member status

### **vehicles**
Customer vehicles with shine tracking
- Each vehicle belongs to a user
- Tracks shine status (0-100)
- Records service history count

### **service_records**
Complete service history
- Links to vehicles and users
- Calculates points earned
- Stores service type and cost

### **rewards**
Available and redeemed rewards
- Tracks points required
- Records redemption status

### **appointments**
Booking system
- Future service appointments
- Status tracking (Pending → Confirmed → Completed)

## 🚀 Usage Examples

### Fetch User's Vehicles (Server Component)

```tsx
import { getUserVehicles } from '@/lib/supabase/queries'

export default async function GaragePage() {
  const vehicles = await getUserVehicles()
  
  return (
    <div>
      {vehicles.map(vehicle => (
        <VehicleCard key={vehicle.id} {...vehicle} />
      ))}
    </div>
  )
}
```

### Add New Vehicle (Server Action)

```tsx
'use server'

import { addVehicle } from '@/lib/supabase/queries'
import { revalidatePath } from 'next/cache'

export async function createVehicle(formData: FormData) {
  const vehicle = {
    user_id: 'USER_ID',
    make: formData.get('make') as string,
    model: formData.get('model') as string,
    year: parseInt(formData.get('year') as string),
    last_service_date: new Date().toISOString(),
    shine_status: 100,
    total_services: 0,
    total_points_earned: 0,
  }
  
  await addVehicle(vehicle)
  revalidatePath('/garage')
}
```

### Real-Time Updates (Client Component)

```tsx
'use client'

import { supabase } from '@/lib/supabase/client'
import { useEffect } from 'react'

export function LiveVehicles() {
  useEffect(() => {
    const channel = supabase
      .channel('vehicle-changes')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'vehicles'
      }, (payload) => {
        console.log('Vehicle updated!', payload)
        // Refresh your data
      })
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  return <div>Live vehicle tracking...</div>
}
```

## 🛠️ Troubleshooting

### "relation does not exist" error
- Make sure you ran the SQL schema in Supabase dashboard
- Verify tables exist: `SELECT * FROM profiles;`

### RLS policy errors
- Check you're authenticated: `const { data: { user } } = await supabase.auth.getUser()`
- Verify user_id matches in your queries

### Middleware redirect loop
- Check middleware matcher config
- Ensure `/login` route is excluded from protection

## 📚 Additional Resources

- [Supabase Docs](https://supabase.com/docs)
- [Next.js + Supabase Guide](https://supabase.com/docs/guides/auth/server-side/nextjs)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)

## 🎯 Ready to Code!

Your Supabase setup is complete! You can now:
1. ✅ Create authentication flows
2. ✅ Fetch and display vehicles
3. ✅ Track shine status automatically
4. ✅ Record service history
5. ✅ Manage rewards and appointments

---

Built with ❤️ for Premium Automotive Excellence

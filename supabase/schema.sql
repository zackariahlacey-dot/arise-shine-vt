-- ============================================
-- ARISE & SHINE VT - DATABASE SCHEMA
-- ============================================
-- Premium Automotive Digital Garage
-- Run this SQL in your Supabase SQL Editor
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- ENUMS
-- ============================================

CREATE TYPE member_status AS ENUM (
  'Silver Member',
  'Gold Member', 
  'Platinum Member'
);

CREATE TYPE service_type AS ENUM (
  'Full Detail Package',
  'Exterior Wash & Wax',
  'Interior Detail',
  'Ceramic Coating',
  'Paint Correction',
  'Headlight Restoration',
  'Engine Bay Cleaning',
  'Custom Service'
);

CREATE TYPE appointment_status AS ENUM (
  'Pending',
  'Confirmed',
  'In Progress',
  'Completed',
  'Cancelled'
);

-- ============================================
-- PROFILES TABLE
-- ============================================

CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  full_name TEXT,
  email TEXT NOT NULL UNIQUE,
  phone TEXT,
  reward_points INTEGER DEFAULT 0 NOT NULL,
  member_status member_status DEFAULT 'Silver Member' NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Profile trigger for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- VEHICLES TABLE
-- ============================================

CREATE TABLE vehicles (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  make TEXT NOT NULL,
  model TEXT NOT NULL,
  year INTEGER NOT NULL,
  color TEXT,
  vin TEXT,
  license_plate TEXT,
  last_service_date DATE NOT NULL,
  shine_status INTEGER DEFAULT 100 NOT NULL CHECK (shine_status >= 0 AND shine_status <= 100),
  total_services INTEGER DEFAULT 0 NOT NULL,
  total_points_earned INTEGER DEFAULT 0 NOT NULL,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX idx_vehicles_user_id ON vehicles(user_id);
CREATE INDEX idx_vehicles_last_service ON vehicles(last_service_date DESC);

-- Vehicle trigger for updated_at
CREATE TRIGGER update_vehicles_updated_at
  BEFORE UPDATE ON vehicles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- SERVICE RECORDS TABLE
-- ============================================

CREATE TABLE service_records (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  vehicle_id UUID REFERENCES vehicles(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  service_type service_type NOT NULL,
  service_date DATE NOT NULL,
  cost NUMERIC(10, 2) NOT NULL,
  points_earned INTEGER DEFAULT 0 NOT NULL,
  notes TEXT,
  technician TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX idx_service_records_vehicle_id ON service_records(vehicle_id);
CREATE INDEX idx_service_records_user_id ON service_records(user_id);
CREATE INDEX idx_service_records_date ON service_records(service_date DESC);

-- ============================================
-- REWARDS TABLE
-- ============================================

CREATE TABLE rewards (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  reward_name TEXT NOT NULL,
  points_required INTEGER NOT NULL,
  description TEXT NOT NULL,
  is_redeemed BOOLEAN DEFAULT FALSE NOT NULL,
  redeemed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX idx_rewards_user_id ON rewards(user_id);
CREATE INDEX idx_rewards_redeemed ON rewards(is_redeemed, user_id);

-- ============================================
-- APPOINTMENTS TABLE
-- ============================================

CREATE TABLE appointments (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  vehicle_id UUID REFERENCES vehicles(id) ON DELETE CASCADE NOT NULL,
  service_type service_type NOT NULL,
  appointment_date DATE NOT NULL,
  appointment_time TEXT NOT NULL,
  location TEXT NOT NULL,
  status appointment_status DEFAULT 'Pending' NOT NULL,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX idx_appointments_user_id ON appointments(user_id);
CREATE INDEX idx_appointments_date ON appointments(appointment_date);
CREATE INDEX idx_appointments_status ON appointments(status);

-- Appointment trigger for updated_at
CREATE TRIGGER update_appointments_updated_at
  BEFORE UPDATE ON appointments
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE rewards ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view their own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- Vehicles policies
CREATE POLICY "Users can view their own vehicles"
  ON vehicles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own vehicles"
  ON vehicles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own vehicles"
  ON vehicles FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own vehicles"
  ON vehicles FOR DELETE
  USING (auth.uid() = user_id);

-- Service records policies
CREATE POLICY "Users can view their own service records"
  ON service_records FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own service records"
  ON service_records FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Rewards policies
CREATE POLICY "Users can view their own rewards"
  ON rewards FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own rewards"
  ON rewards FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own rewards"
  ON rewards FOR UPDATE
  USING (auth.uid() = user_id);

-- Appointments policies
CREATE POLICY "Users can view their own appointments"
  ON appointments FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own appointments"
  ON appointments FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own appointments"
  ON appointments FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own appointments"
  ON appointments FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================
-- FUNCTIONS
-- ============================================

-- Function to automatically create a profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, reward_points, member_status)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'full_name',
    0,
    'Silver Member'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile on signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- SAMPLE DATA (Optional - for testing)
-- ============================================

-- Uncomment to insert sample data for testing
/*
-- Insert a test user profile (use your actual auth.users ID)
INSERT INTO profiles (id, email, full_name, reward_points, member_status)
VALUES (
  'YOUR_USER_ID_HERE',
  'test@example.com',
  'Alex Thompson',
  750,
  'Silver Member'
);

-- Insert sample vehicles
INSERT INTO vehicles (user_id, make, model, year, color, last_service_date, shine_status, total_services, total_points_earned)
VALUES
  ('YOUR_USER_ID_HERE', 'Tesla', 'Model 3', 2023, 'Pearl White', '2026-01-28', 85, 12, 450),
  ('YOUR_USER_ID_HERE', 'Toyota', '4Runner', 2021, 'Midnight Black', '2025-12-10', 42, 8, 300);

-- Insert sample service records
INSERT INTO service_records (vehicle_id, user_id, service_type, service_date, cost, points_earned, notes)
VALUES
  ((SELECT id FROM vehicles WHERE make = 'Tesla' LIMIT 1), 'YOUR_USER_ID_HERE', 'Full Detail Package', '2026-01-28', 150.00, 150, 'Premium ceramic coating applied'),
  ((SELECT id FROM vehicles WHERE make = 'Tesla' LIMIT 1), 'YOUR_USER_ID_HERE', 'Exterior Wash & Wax', '2026-01-14', 75.00, 75, 'Standard wash and wax');
*/

-- ============================================
-- VERIFICATION QUERIES
-- ============================================

-- Run these to verify your setup
-- SELECT * FROM profiles;
-- SELECT * FROM vehicles;
-- SELECT * FROM service_records;
-- SELECT * FROM rewards;
-- SELECT * FROM appointments;

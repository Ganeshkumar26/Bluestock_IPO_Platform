/*
  # BlueStock IPO Platform Database Schema

  1. New Tables
    - `users`
      - `id` (uuid, primary key)
      - `name` (text)
      - `email` (text, unique)
      - `password` (text, hashed)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `ipos`
      - `id` (uuid, primary key)
      - `company_name` (text)
      - `symbol` (text)
      - `price_range` (text)
      - `open_date` (date)
      - `close_date` (date)
      - `listing_date` (date)
      - `listing_gain` (text)
      - `status` (text)
      - `issue_size` (text)
      - `logo_url` (text, optional)
      - `description` (text)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `ipo_subscriptions`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key)
      - `ipo_id` (uuid, foreign key)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users to manage their own data
    - Add policies for public IPO data access
*/

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text UNIQUE NOT NULL,
  password text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create ipos table
CREATE TABLE IF NOT EXISTS ipos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_name text NOT NULL,
  symbol text NOT NULL,
  price_range text NOT NULL,
  open_date date NOT NULL,
  close_date date,
  listing_date date,
  listing_gain text DEFAULT 'Not Issued',
  status text DEFAULT 'Not Issued',
  issue_size text NOT NULL,
  logo_url text,
  description text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create ipo_subscriptions table
CREATE TABLE IF NOT EXISTS ipo_subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  ipo_id uuid NOT NULL REFERENCES ipos(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, ipo_id)
);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE ipos ENABLE ROW LEVEL SECURITY;
ALTER TABLE ipo_subscriptions ENABLE ROW LEVEL SECURITY;

-- Policies for users table
CREATE POLICY "Users can read own data"
  ON users
  FOR SELECT
  TO authenticated
  USING (auth.uid()::text = id::text);

CREATE POLICY "Users can update own data"
  ON users
  FOR UPDATE
  TO authenticated
  USING (auth.uid()::text = id::text);

-- Policies for ipos table (public read access)
CREATE POLICY "Anyone can read IPOs"
  ON ipos
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Policies for ipo_subscriptions table
CREATE POLICY "Users can read own subscriptions"
  ON ipo_subscriptions
  FOR SELECT
  TO authenticated
  USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can create own subscriptions"
  ON ipo_subscriptions
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid()::text = user_id::text);

-- Insert sample IPO data
INSERT INTO ipos (company_name, symbol, price_range, open_date, issue_size, description) VALUES
('Nava AgriTech Ltd', 'NAVA', '₹25 - 250', '2024-01-15', '640.46 Cr', 'Leading agricultural technology company'),
('EPACK Durable Ltd', 'EPACK', '₹25 - 250', '2024-01-18', '640.46 Cr', 'Durable packaging solutions provider'),
('SK Specialty Ltd', 'SK', '₹25 - 250', '2024-01-20', '640.46 Cr', 'Specialty chemicals manufacturer'),
('Orvital Story Ltd', 'ORVITAL', '₹25 - 250', '2024-01-22', '640.46 Cr', 'Healthcare and wellness products'),
('Imageric Marketing Ltd', 'IMAGERIC', '300 cr', '2024-01-25', '300 Cr', 'Digital marketing solutions'),
('Kala Clinic India Ltd', 'KALA', '300 cr', '2024-01-28', '300 Cr', 'Healthcare services provider'),
('CMR Green Technologies', 'CMR', '₹200 - 300', '2024-02-01', '500 Cr', 'Green technology solutions'),
('Wellness Forever', 'WELLNESS', '₹150 - 200', '2024-02-05', '350 Cr', 'Pharmacy chain and wellness products'),
('Plus Ventures Ltd', 'PLUS', '₹100 - 150', '2024-02-10', '250 Cr', 'Venture capital and investments');
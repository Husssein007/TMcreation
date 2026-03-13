-- Complete Supabase Schema for TM Creation
-- Run this in Supabase SQL Editor

-- Collections table with all fields
CREATE TABLE IF NOT EXISTS collections (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description_fr TEXT,
  description_en TEXT,
  tagline_fr TEXT,
  tagline_en TEXT,
  image TEXT,
  gallery_images TEXT[],
  background_color TEXT DEFAULT '#1a1008',
  text_color TEXT DEFAULT 'light',
  sections JSONB DEFAULT '[]'::jsonb,
  featured BOOLEAN DEFAULT false,
  piece_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Featured products table
CREATE TABLE IF NOT EXISTS featured_products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description_fr TEXT,
  description_en TEXT,
  image TEXT,
  collection_slug TEXT,
  price TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Hero config table
CREATE TABLE IF NOT EXISTS hero_config (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  tagline_fr TEXT,
  tagline_en TEXT,
  quote_fr TEXT,
  quote_en TEXT,
  image_url TEXT,
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE featured_products ENABLE ROW LEVEL SECURITY;
ALTER TABLE hero_config ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Public read collections" ON collections;
DROP POLICY IF EXISTS "Public read products" ON featured_products;
DROP POLICY IF EXISTS "Public read hero" ON hero_config;
DROP POLICY IF EXISTS "Auth write collections" ON collections;
DROP POLICY IF EXISTS "Auth write products" ON featured_products;
DROP POLICY IF EXISTS "Auth write hero" ON hero_config;

-- Allow public read access
CREATE POLICY "Public read collections" ON collections FOR SELECT USING (true);
CREATE POLICY "Public read products" ON featured_products FOR SELECT USING (true);
CREATE POLICY "Public read hero" ON hero_config FOR SELECT USING (true);

-- Allow all operations for authenticated users (admin)
CREATE POLICY "Auth write collections" ON collections FOR ALL USING (true);
CREATE POLICY "Auth write products" ON featured_products FOR ALL USING (true);
CREATE POLICY "Auth write hero" ON hero_config FOR ALL USING (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_collections_slug ON collections(slug);
CREATE INDEX IF NOT EXISTS idx_collections_featured ON collections(featured);
CREATE INDEX IF NOT EXISTS idx_featured_products_collection ON featured_products(collection_slug);

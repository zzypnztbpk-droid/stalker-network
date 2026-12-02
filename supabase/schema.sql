-- STALKER NETWORK — PostgreSQL + PostGIS schema (Supabase)

CREATE EXTENSION IF NOT EXISTS postgis;

CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  callsign TEXT UNIQUE NOT NULL,
  avatar_url TEXT,
  bio TEXT,
  level INT DEFAULT 1,
  xp INT DEFAULT 0,
  reputation INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE markers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL,
  location GEOGRAPHY(POINT, 4326) NOT NULL,
  photos TEXT[],
  trust_rating FLOAT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX markers_location_idx ON markers USING GIST (location);

CREATE TABLE posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  content TEXT,
  media_urls TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW()
);

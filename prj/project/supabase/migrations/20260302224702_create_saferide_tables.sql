/*
  # Saferide Women Safety Monitoring System Database

  1. New Tables
    - `alerts`
      - `id` (uuid, primary key) - Unique alert identifier
      - `emotion_detected` (text) - Type of emotion detected (fear, distress, panic)
      - `confidence_level` (numeric) - Confidence percentage of detection
      - `alert_triggered` (boolean) - Whether alert was sent
      - `conductor_notified` (boolean) - Whether conductor was notified
      - `police_notified` (boolean) - Whether police was notified
      - `bus_id` (text) - Bus identification number
      - `latitude` (numeric) - GPS latitude coordinate
      - `longitude` (numeric) - GPS longitude coordinate
      - `image_url` (text) - URL of captured image during alert
      - `created_at` (timestamptz) - Timestamp of alert
    
    - `bus_routes`
      - `id` (uuid, primary key) - Unique route identifier
      - `bus_id` (text) - Bus identification number
      - `route_name` (text) - Name of the route
      - `start_point` (text) - Starting location
      - `end_point` (text) - Ending location
      - `conductor_phone` (text) - Conductor contact number
      - `driver_phone` (text) - Driver contact number
      - `status` (text) - Active/Inactive status
      - `created_at` (timestamptz) - Creation timestamp
    
    - `police_stations`
      - `id` (uuid, primary key) - Unique station identifier
      - `station_name` (text) - Name of police station
      - `address` (text) - Full address
      - `phone` (text) - Contact number
      - `latitude` (numeric) - GPS latitude
      - `longitude` (numeric) - GPS longitude
      - `created_at` (timestamptz) - Creation timestamp

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access (for demo purposes)
    - Add policies for insert operations
*/

CREATE TABLE IF NOT EXISTS alerts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  emotion_detected text NOT NULL,
  confidence_level numeric DEFAULT 0,
  alert_triggered boolean DEFAULT false,
  conductor_notified boolean DEFAULT false,
  police_notified boolean DEFAULT false,
  bus_id text NOT NULL,
  latitude numeric,
  longitude numeric,
  image_url text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS bus_routes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  bus_id text UNIQUE NOT NULL,
  route_name text NOT NULL,
  start_point text NOT NULL,
  end_point text NOT NULL,
  conductor_phone text NOT NULL,
  driver_phone text NOT NULL,
  status text DEFAULT 'active',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS police_stations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  station_name text NOT NULL,
  address text NOT NULL,
  phone text NOT NULL,
  latitude numeric NOT NULL,
  longitude numeric NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE bus_routes ENABLE ROW LEVEL SECURITY;
ALTER TABLE police_stations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to alerts"
  ON alerts FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow public insert to alerts"
  ON alerts FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Allow public read access to bus_routes"
  ON bus_routes FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow public insert to bus_routes"
  ON bus_routes FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Allow public read access to police_stations"
  ON police_stations FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow public insert to police_stations"
  ON police_stations FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Insert sample bus routes for demo
INSERT INTO bus_routes (bus_id, route_name, start_point, end_point, conductor_phone, driver_phone) VALUES
  ('BUS001', 'Route 45A - City Center', 'Main Station', 'Tech Park', '+1234567890', '+1234567891'),
  ('BUS002', 'Route 12B - University', 'Central Square', 'University Campus', '+1234567892', '+1234567893')
ON CONFLICT (bus_id) DO NOTHING;

-- Insert sample police stations for demo
INSERT INTO police_stations (station_name, address, phone, latitude, longitude) VALUES
  ('Central Police Station', '123 Main Street, City Center', '+1234567800', 37.7749, -122.4194),
  ('North District Police', '456 North Avenue, Northern District', '+1234567801', 37.7849, -122.4094),
  ('East Police Station', '789 East Road, East District', '+1234567802', 37.7649, -122.4294)
ON CONFLICT DO NOTHING;
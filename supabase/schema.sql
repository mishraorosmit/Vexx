-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PRODUCTS TABLE
CREATE TABLE IF NOT EXISTS products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    title TEXT NOT NULL,
    price NUMERIC NOT NULL,
    images TEXT[],
    category TEXT,
    description TEXT,
    active BOOLEAN DEFAULT TRUE,
    stock INT DEFAULT 0
);

-- 2. ORDERS TABLE
CREATE TABLE IF NOT EXISTS orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    customer_name TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    shipping_address JSONB NOT NULL,
    total_amount NUMERIC NOT NULL,
    payment_method TEXT NOT NULL,
    payment_status TEXT NOT NULL DEFAULT 'pending', -- pending, paid, failed
    order_status TEXT NOT NULL DEFAULT 'pending', -- pending, approved, rejected, processing, completed
    admin_note TEXT,
    tracking_id TEXT DEFAULT substring(md5(random()::text), 1, 8), -- Simple public ID
    user_id UUID REFERENCES auth.users(id) -- Optional link to auth user
);

-- 3. ORDER ITEMS TABLE
CREATE TABLE IF NOT EXISTS order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id),
    quantity INT NOT NULL,
    size TEXT NOT NULL,
    price_at_purchase NUMERIC NOT NULL
);

-- 4. CUSTOM ORDERS TABLE
CREATE TABLE IF NOT EXISTS custom_orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    customer_name TEXT NOT NULL,
    contact_info TEXT NOT NULL, -- Email or Phone
    sheet_size TEXT NOT NULL,
    design_type TEXT NOT NULL,
    image_url TEXT,
    notes TEXT,
    status TEXT DEFAULT 'pending' -- pending, approved, rejected, completed
);

-- 5. ADMINS TABLE (For simplistic role management if not using Custom Claims)
CREATE TABLE IF NOT EXISTS admins (
    id UUID PRIMARY KEY REFERENCES auth.users(id),
    email TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- RLS POLICIES

-- PRODUCTS (Public Read, Admin Write)
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Enable read access for all users" ON products
    FOR SELECT USING (true);

CREATE POLICY "Enable insert for admins" ON products
    FOR INSERT WITH CHECK (auth.uid() IN (SELECT id FROM admins));

CREATE POLICY "Enable update for admins" ON products
    FOR UPDATE USING (auth.uid() IN (SELECT id FROM admins));

-- ORDERS (User Read Own, Admin Read All, Public Create)
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "User can see their own orders" ON orders
    FOR SELECT USING (
        auth.uid() = user_id OR 
        auth.uid() IN (SELECT id FROM admins) 
        -- Also allow public lookup by exact ID/Tracking if needed, but safer to restrict
    );

CREATE POLICY "Public create orders" ON orders
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Admins can update orders" ON orders
    FOR UPDATE USING (auth.uid() IN (SELECT id FROM admins));

-- ORDER ITEMS
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Read order items for own orders" ON order_items
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM orders 
            WHERE orders.id = order_items.order_id 
            AND (orders.user_id = auth.uid() OR auth.uid() IN (SELECT id FROM admins))
        )
    );
    
CREATE POLICY "Public create order items" ON order_items
    FOR INSERT WITH CHECK (true);

-- CUSTOM ORDERS
ALTER TABLE custom_orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins read all custom orders" ON custom_orders
    FOR SELECT USING (auth.uid() IN (SELECT id FROM admins));

CREATE POLICY "Public create custom orders" ON custom_orders
    FOR INSERT WITH CHECK (true);
    
CREATE POLICY "Admins update custom orders" ON custom_orders
    FOR UPDATE USING (auth.uid() IN (SELECT id FROM admins));

-- ADMINS
ALTER TABLE admins ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins visible to themselves" ON admins
    FOR SELECT USING (auth.uid() = id);

-- STORAGE BUCKETS (Script cannot create buckets, but here are policies)
-- Bucket: 'product-images' (Public Read), 'custom-uploads' (Private, Admin Read)

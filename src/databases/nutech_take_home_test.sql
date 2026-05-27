-- 1. TENTUKAN STRUKTUR TABEL USERS
CREATE TABLE public.users (
    id BIGSERIAL PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100),
    email VARCHAR(100) UNIQUE NOT NULL,
    password TEXT NOT NULL,
    balance NUMERIC(15,2) DEFAULT 0.00,
    created_at TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    profile_image TEXT
);

-- 2. TENTUKAN STRUKTUR TABEL PRODUCTS PREPAID
CREATE TABLE public.productsprepaid (
    id SERIAL PRIMARY KEY,
    product_name TEXT NOT NULL,
    product_desc TEXT,
    product_category VARCHAR(100),
    product_provider VARCHAR(100),
    product_type VARCHAR(100),
    product_seller VARCHAR(100),
    product_seller_price NUMERIC(12,2),
    product_buyer_price NUMERIC(12,2),
    product_sku VARCHAR(100) UNIQUE,
    product_unlimited_stock BOOLEAN DEFAULT FALSE,
    product_stock INTEGER DEFAULT 0,
    product_multi BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    is_status INTEGER DEFAULT 1,
    icon_url TEXT
);

-- 3. TENTUKAN STRUKTUR TABEL TRANSACTIONS (MENGIKAT RELASI KE USERS & PRODUCTS)
CREATE TABLE public.transactions (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    invoice_number VARCHAR(100) UNIQUE NOT NULL,
    transaction_type VARCHAR(20) NOT NULL,
    amount NUMERIC NOT NULL,
    balance_before NUMERIC,
    balance_after NUMERIC,
    status VARCHAR(20) NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    product_id INTEGER,
    
    -- Menghubungkan transaksi ke ID user dan ID produk di atas
    CONSTRAINT fk_transactions_user FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE,
    CONSTRAINT fk_transactions_product FOREIGN KEY (product_id) REFERENCES public.productsprepaid(id) ON DELETE SET NULL
);
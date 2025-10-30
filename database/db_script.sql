
DROP TABLE IF EXISTS users;

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role SMALLINT,
    enabled BOOLEAN,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

INSERT INTO users (name, username, email, password, role, enabled) 
VALUES 
    ('Juan','Usuario1', 'usuario1@gmail.com.uy',crypt('MiPass.123', gen_salt('bf')), 0, TRUE),
    ('Pedro', 'Usuario2', 'usuario2@gmail.com.ar',crypt('MiPass.123', gen_salt('bf')), 0, TRUE),
    ('Maria','Usuario3', 'usuario3@gmail.com.br',crypt('MiPass.123', gen_salt('bf')), 0, TRUE),
    ('Juana','Usuario4', 'usuario4@gmail.com.mx',crypt('MiPass.123', gen_salt('bf')), 0, TRUE)

CREATE TABLE drinks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    description VARCHAR(100) NOT NULL,
    brand VARCHAR(50) NOT NULL,
    size VARCHAR(50) NOT NULL,
    type VARCHAR(50) NOT NULL,
    enabled BOOLEAN,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);    

INSERT INTO drinks (description, brand, size, type, enabled) 
VALUES 
    ('Coca Cola 1 lts Envase Vidrio','Coca Cola', '1000 ml', 'Refresco', TRUE),
    ('Coca Cola 260 ml Envase Vidrio', 'Coca Cola', '260 ml', 'Refresco', TRUE),
    ('Coca Cola Zero 600 mL Envase descartable','Coca Cola', '600 ml','Refresco Diet', TRUE),
    ('Fanta 600 mL Envase descartable','Coca Cola', '600 mL','Refresco sabor naranja', TRUE)

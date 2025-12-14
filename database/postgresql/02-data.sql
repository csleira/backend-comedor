-- Insertar usuarios de prueba
INSERT INTO users (name, username, email, password, role, enabled) 
VALUES 
    ('Administrador','admin', 'admin@gmail.com.uy',crypt('Password.1234', gen_salt('bf')), 9, TRUE),
    ('Juan','Usuario1', 'usuario1@gmail.com.uy',crypt('Password.1234', gen_salt('bf')), 0, TRUE),
    ('Pedro', 'Usuario2', 'usuario2@gmail.com.ar',crypt('Password.1234', gen_salt('bf')), 0, TRUE),
    ('Maria','Usuario3', 'usuario3@gmail.com.br',crypt('Password.1234', gen_salt('bf')), 0, TRUE),
    ('Ana','Usuario4', 'usuario4@gmail.com.mx',crypt('Password.1234', gen_salt('bf')), 0, TRUE);

-- Insertar bebidas de prueba
INSERT INTO drinks (description, brand, size, type, enabled) 
VALUES 
    ('Coca Cola 1 lts Envase Vidrio','Coca Cola', '1000 ml', 'Refresco', TRUE),
    ('Coca Cola 260 ml Envase Vidrio', 'Coca Cola', '260 ml', 'Refresco', TRUE),
    ('Coca Cola Zero 600 mL Envase descartable','Coca Cola', '600 ml','Refresco Diet', TRUE),
    ('Fanta 600 mL Envase descartable','Coca Cola', '600 mL','Refresco sabor naranja', TRUE),
    ('Spite Zero 600 mL Envase descartable','Coca Cola', '600 mL','Refresco sabor lima-limon', TRUE),
    ('Agua Salus c/Gas 600 mL Envase descartable','Salus', '600 mL','Agua c/Gas', TRUE),
    ('Cafe Express','Lavazza', '25 mL','Cafe', TRUE);

-- Este último tiene imagen, así que debe incluir image_url explícitamente:
INSERT INTO drinks (description, brand, size, type, image_url, enabled) 
VALUES
    ('Agua Salus s/Gas 600 mL Envase descartable','Salus', '600 mL','Agua s/Gas', '/uploads/images/drinks/salus_sgas_600.jpg', TRUE);
insert into categories (name, icon) values
('Minuman', 'coffee'),
('Makanan', 'sandwich'),
('Snack', 'cookie')
on conflict do nothing;

insert into products (name, price, stock, category_id, barcode, is_active)
select 'Kopi Susu Gula Aren', 22000, 40, c.id, '899001', true from categories c where c.name = 'Minuman'
union all
select 'Croissant Butter', 18000, 8, c.id, '899002', true from categories c where c.name = 'Makanan'
union all
select 'Kentang Goreng', 20000, 14, c.id, '899003', true from categories c where c.name = 'Snack'
union all
select 'Es Teh Lemon', 15000, 35, c.id, '899004', true from categories c where c.name = 'Minuman';

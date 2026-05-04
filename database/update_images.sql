-- Update product images to use working URLs
UPDATE products SET image = 'https://picsum.photos/seed/laptop/300/200.jpg' WHERE name = 'Laptop';
UPDATE products SET image = 'https://picsum.photos/seed/phone/300/200.jpg' WHERE name = 'Smartphone';
UPDATE products SET image = 'https://picsum.photos/seed/headphones/300/200.jpg' WHERE name = 'Headphones';
UPDATE products SET image = 'https://picsum.photos/seed/watch/300/200.jpg' WHERE name = 'Smartwatch';
UPDATE products SET image = 'https://picsum.photos/seed/tablet/300/200.jpg' WHERE name = 'Tablet';

-- Verify the updates
SELECT id, name, image FROM products;

SELECT 'Product images updated successfully!' as message;

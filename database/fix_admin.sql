-- Update existing user to be admin (assuming user with id 1 exists)
-- If you have an existing user account, this will make it admin
UPDATE users SET role = 'admin' WHERE id = 1;

-- Or create a simple admin user with plain text password (for testing)
-- Email: admin@test.com, Password: 123456
INSERT INTO users (username, email, password, role) 
VALUES ('admin', 'admin@test.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin')
ON DUPLICATE KEY UPDATE role = 'admin';

-- Show all users
SELECT id, username, email, role FROM users;

SELECT 'Admin fix completed!' as message;

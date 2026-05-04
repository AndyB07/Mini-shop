-- Simple fix: Make first user admin and update password to 123456
-- This assumes you have at least one user in the database

-- Update user with id 1 to be admin with simple password
UPDATE users SET 
    role = 'admin', 
    password = '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'
WHERE id = 1;

-- Show all users to verify
SELECT id, username, email, role FROM users;

SELECT 'Admin user updated!' as message;

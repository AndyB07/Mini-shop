-- Add role column to users table
ALTER TABLE users ADD COLUMN role ENUM('admin', 'user') DEFAULT 'user';

-- Update existing users to have 'user' role (in case there are any)
UPDATE users SET role = 'user' WHERE role IS NULL;

-- Create an admin user with proper password hash
-- This creates an admin user with email: admin@minishop.com and password: admin123
INSERT INTO users (username, email, password, role) 
VALUES ('admin', 'admin@minishop.com', '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAg6fl7NxEykEjnUu0R', 'admin')
ON DUPLICATE KEY UPDATE role = 'admin';

-- Show the updated users table structure
DESCRIBE users;

-- Display all users with their roles
SELECT id, username, email, role FROM users;

SELECT 'Roles system added successfully!' as message;

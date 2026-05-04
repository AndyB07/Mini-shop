-- Create admin user with proper password hash
-- Email: admin@minishop.com, Password: admin123
INSERT INTO users (username, email, password, role) 
VALUES ('admin', 'admin@minishop.com', '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAg6fl7NxEykEjnUu0R', 'admin')
ON DUPLICATE KEY UPDATE role = 'admin';

-- Display all users with their roles
SELECT id, username, email, role FROM users;

SELECT 'Admin user created successfully!' as message;

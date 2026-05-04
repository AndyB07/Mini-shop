@echo off
cd "C:\xampp\mysql\bin"
mysql -u root mini_shop_db < "C:\Users\user\Mini-shop\database\add_roles.sql"
pause

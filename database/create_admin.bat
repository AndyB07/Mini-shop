@echo off
echo Creating admin user...
cd /d "C:\xampp\mysql\bin"
mysql -u root mini_shop_db < "C:\Users\user\Mini-shop\database\create_admin.sql"
echo Done!
pause

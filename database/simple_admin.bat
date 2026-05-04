@echo off
echo Making user admin with password 123456...
cd /d "C:\xampp\mysql\bin"
mysql -u root mini_shop_db < "C:\Users\user\Mini-shop\database\simple_admin.sql"
echo Done! Try logging in with your existing email and password: 123456
pause

@echo off
echo Fixing admin user...
cd /d "C:\xampp\mysql\bin"
mysql -u root mini_shop_db < "C:\Users\user\Mini-shop\database\fix_admin.sql"
echo Done! Check the output above.
pause

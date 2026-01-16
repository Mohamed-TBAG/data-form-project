@echo off
start cmd /k "cd /d front && npm run dev"
start cmd /k "cd /d back && py manage.py runserver"

@echo off
setlocal
cd /d "%~dp0" || exit /b 1
node -e "const fs=require('node:fs'),crypto=require('node:crypto'),hash=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex'),src='about.astro.bak',dst='../../src/pages/about.astro',expected='21cc6cadeee09b288def137b0b4bc8cf86ab8e35766a7007c2e1c894bc502a34'; if(hash(src)!==expected)throw Error('Backup integrity check failed'); if(!fs.existsSync(dst)||hash(dst)!==expected){if(fs.existsSync(dst))fs.copyFileSync(dst,'about-before-restore-'+crypto.randomUUID()+'.bak',fs.constants.COPYFILE_EXCL);fs.copyFileSync(src,dst)} if(hash(dst)!==expected)throw Error('Restore failed');console.log('About Us restored and verified.')"
if errorlevel 1 (pause & exit /b 1)
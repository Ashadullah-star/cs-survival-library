import { defineConfig } from '@playwright/test';
export default defineConfig({ testDir:'./tests',timeout:90000,workers:1,use:{actionTimeout:10000,baseURL:'http://127.0.0.1:3001',viewport:{width:1440,height:1000},launchOptions:{executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium',args:['--no-sandbox']}} });

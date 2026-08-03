const puppeteer = require('puppeteer');
const { generateAiText } = require('../ai/ai.provider');
const fs = require('fs');
const path = require('path');

class InstagramPuppeteerBot {
  constructor() {
    this.username = process.env.IG_USERNAME;
    this.password = process.env.IG_PASSWORD;
    this.cookiesPath = path.resolve(__dirname, '../../../../storage/ig-cookies.json');
    this.browser = null;
    this.page = null;
    this.isPolling = false;
    this.isLoggedIn = false;
    this.myUserId = null;
    this.repliedItems = new Set();
    this._pollingInterval = null;
  }

  async init() {
    if (this.browser) return;
    console.log('[IG Bot] Launching browser...');
    this.browser = await puppeteer.launch({
      headless: process.env.NODE_ENV === "production" ? "new" : false,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-notifications',
        '--window-size=1280,900',
        '--lang=en-US'
      ],
      defaultViewport: null
    });
    this.page = await this.browser.newPage();
    await this.page.setUserAgent(
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'
    );

    // Try to load saved cookies
    if (fs.existsSync(this.cookiesPath)) {
      try {
        const cookies = JSON.parse(fs.readFileSync(this.cookiesPath, 'utf8'));
        await this.page.setCookie(...cookies);
        console.log('[IG Bot] Loaded saved session cookies.');
      } catch (e) {
        console.warn('[IG Bot] Failed to load cookies:', e.message);
      }
    }
  }

  async saveCookies() {
    const cookies = await this.page.cookies();
    const dir = path.dirname(this.cookiesPath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(this.cookiesPath, JSON.stringify(cookies, null, 2));
    console.log('[IG Bot] Session cookies saved.');
  }

  async isSessionValid() {
    const cookies = await this.page.cookies();
    return cookies.some(c => c.name === 'ds_user_id' && c.value);
  }

  async waitForManualLogin(timeoutMs = 300000) {
    console.log('');
    console.log('=================================================');
    console.log('⚠️  MANUAL LOGIN REQUIRED');
    console.log('Please log in to Instagram in the open browser.');
    console.log(`You have ${timeoutMs / 1000 / 60} minutes.`);
    console.log('=================================================');
    console.log('');

    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
      await new Promise(r => setTimeout(r, 3000));
      if (await this.isSessionValid()) {
        const cookies = await this.page.cookies();
        const dsUserId = cookies.find(c => c.name === 'ds_user_id');
        this.myUserId = dsUserId?.value;
        await this.saveCookies();
        console.log('[IG Bot] ✅ Manual login detected! Bot is now active.');
        return true;
      }
    }
    console.error('[IG Bot] ❌ Login timeout. Restart the server and try again.');
    return false;
  }

  async login() {
    await this.init();

    // First try: use saved cookies
    await this.page.goto('https://www.instagram.com/', {
      waitUntil: 'domcontentloaded',
      timeout: 30000
    });
    await new Promise(r => setTimeout(r, 4000));

    if (await this.isSessionValid()) {
      const cookies = await this.page.cookies();
      this.myUserId = cookies.find(c => c.name === 'ds_user_id')?.value;
      console.log('[IG Bot] ✅ Logged in via saved cookies! User ID:', this.myUserId);
      this.isLoggedIn = true;
      return true;
    }

    // Second try: navigate to login page for manual login
    await this.page.goto('https://www.instagram.com/accounts/login/', {
      waitUntil: 'domcontentloaded',
      timeout: 30000
    });
    await new Promise(r => setTimeout(r, 3000));

    // Wait for manual login (5 minutes)
    const success = await this.waitForManualLogin(300000);
    if (success) {
      this.isLoggedIn = true;
    }
    return success;
  }

  async checkMessages() {
    if (this.isPolling) return;
    this.isPolling = true;

    try {
      if (!this.isLoggedIn) {
        const ok = await this.login();
        if (!ok) throw new Error('Login failed');
      }

      console.log('[IG Bot] Checking inbox...');

      const inboxData = await this.page.evaluate(async () => {
        const getCookie = (name) => {
          const value = `; ${document.cookie}`;
          const parts = value.split(`; ${name}=`);
          if (parts.length === 2) return parts.pop().split(';').shift();
        };
        const csrf = getCookie('csrftoken');
        if (!csrf) return { _error: 'No CSRF token' };

        try {
          const res = await fetch(
            '/api/v1/direct_v2/inbox/?persistentBadging=true&folder=0&limit=10&visual_message_return_type=unseen',
            {
              headers: {
                'X-CSRFToken': csrf,
                'X-IG-App-ID': '936619743392459',
              }
            }
          );
          const data = await res.json();
          data._status = res.status;
          return data;
        } catch (e) {
          return { _error: e.message };
        }
      });

      if (inboxData._error) {
        console.warn('[IG Bot] Inbox error:', inboxData._error);
        this.isPolling = false;
        return;
      }

      if (inboxData._status >= 400) {
        console.warn(`[IG Bot] Inbox returned HTTP ${inboxData._status}. Re-login needed.`);
        this.isLoggedIn = false;
        fs.existsSync(this.cookiesPath) && fs.unlinkSync(this.cookiesPath);
        this.isPolling = false;
        return;
      }

      const threads = inboxData?.inbox?.threads || [];
      console.log(`[IG Bot] ${threads.length} conversation(s) found.`);

      for (const thread of threads) {
        const lastItem = thread.items?.[0];
        if (!lastItem) continue;
        if (lastItem.item_type !== 'text') continue;

        const lastSenderId = lastItem.user_id?.toString();
        if (lastSenderId === this.myUserId) continue; // Last message is ours
        if (this.repliedItems.has(lastItem.item_id)) continue; // Already replied

        const otherUser = thread.users?.[0]?.username || 'User';
        const messageText = lastItem.text;
        console.log(`[IG Bot] 📨 Message from @${otherUser}: "${messageText}"`);

        const aiReply = await generateAiText(
          `İstifadəçi sualı: ${messageText}\nSən Bibs Azerbaijan mağazasının köməkçisisən. Müştəriyə qısa, mehriban və Azərbaycan dilində cavab ver.`
        );

        console.log(`[IG Bot] Sending reply to @${otherUser} via UI...`);

        try {
          // Navigate directly to the DM thread
          await this.page.goto(`https://www.instagram.com/direct/t/${thread.thread_id}/`, {
            waitUntil: 'domcontentloaded',
            timeout: 20000
          });
          await new Promise(r => setTimeout(r, 3000));

          // Find the message input box (Instagram uses different selectors)
          const selectors = [
            'textarea[placeholder]',
            '[aria-label="Message"]',
            '[contenteditable="true"]',
            'div[role="textbox"]'
          ];

          let msgBox = null;
          for (const sel of selectors) {
            msgBox = await this.page.$(sel);
            if (msgBox) break;
          }

          if (!msgBox) {
            console.error('[IG Bot] ❌ Message input not found.');
          } else {
            await msgBox.click();
            await new Promise(r => setTimeout(r, 500));
            await this.page.keyboard.type(aiReply, { delay: 30 });
            await new Promise(r => setTimeout(r, 800));
            await this.page.keyboard.press('Enter');
            console.log(`[IG Bot] ✅ Reply sent to @${otherUser}`);
            this.repliedItems.add(lastItem.item_id);
          }
        } catch (sendErr) {
          console.error(`[IG Bot] ❌ Failed to send via UI:`, sendErr.message);
        }

        await new Promise(r => setTimeout(r, 5000));
      }
    } catch (e) {
      console.error('[IG Bot] Error:', e.message);
    } finally {
      this.isPolling = false;
    }
  }

  startPolling(intervalMs = 30000) {
    console.log(`[IG Bot] Polling every ${intervalMs / 1000}s...`);
    this.checkMessages();
    this._pollingInterval = setInterval(() => this.checkMessages(), intervalMs);
  }

  async stopPolling() {
    if (this._pollingInterval) {
      clearInterval(this._pollingInterval);
      this._pollingInterval = null;
      console.log('[IG Bot] Polling stopped.');
    }
    if (this.browser) {
      await this.browser.close().catch(() => {});
      this.browser = null;
      this.page = null;
      console.log('[IG Bot] Browser closed.');
    }
  }
}

const instagramBot = new InstagramPuppeteerBot();
module.exports = instagramBot;

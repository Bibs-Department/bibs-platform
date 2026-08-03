require("dotenv").config({ path: require("path").resolve(__dirname, "../../.env") });
const instagramBot = require('../src/integrations/instagram/instagram.client');

async function test() {
  console.log('Testing Instagram Bot Connection...');
  try {
    await instagramBot.login();
    console.log('Login successful! Waiting for messages...');
    await instagramBot.checkMessages();
    console.log('Test check completed.');
  } catch (error) {
    console.error('Test failed:', error);
  }
}

test();

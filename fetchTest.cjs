require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@sanity/client');
const client = createClient({
  projectId: process.env.VITE_SANITY_PROJECT_ID,
  dataset: process.env.VITE_SANITY_DATASET,
  useCdn: false,
  apiVersion: '2026-08-14'
});
client.fetch('*[_type == "event"]').then(data => console.log("Events:", JSON.stringify(data, null, 2))).catch(console.error);
client.fetch('*[_type == "member"]').then(data => console.log("Members:", JSON.stringify(data, null, 2))).catch(console.error);

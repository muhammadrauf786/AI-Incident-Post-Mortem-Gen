require('dotenv').config();
const { fetchChannelHistory, scrubSecrets } = require('./slack_fetcher');
const { generatePostMortem } = require('./postmortem_ai');
const { writeReport } = require('./report_writer');

async function main() {
    console.log("🚨 Starting AI Post-Mortem Generator...");
    
    const channelId = process.env.INCIDENT_CHANNEL_ID || 'mock_channel_id';

    try {
        console.log(\`📥 Fetching Slack history for channel \${channelId}...\`);
        const rawChat = await fetchChannelHistory(channelId);
        
        console.log("🛡️  Scrubbing secrets and PII from chat log...");
        const cleanChat = scrubSecrets(rawChat);
        
        console.log("🧠 Synthesizing Blameless Post-Mortem (Five Whys)...");
        const markdown = await generatePostMortem(cleanChat);
        
        console.log("📝 Writing report to disk...");
        const filePath = await writeReport(channelId, markdown);
        
        console.log(\`\\n✅ Success! Post-Mortem generated at: \${filePath}\\n\`);

    } catch (error) {
        console.error("❌ Fatal Error:", error.message);
    }
}

main();

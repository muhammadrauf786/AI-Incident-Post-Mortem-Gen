const { WebClient } = require('@slack/web-api');

const slack = new WebClient(process.env.SLACK_BOT_TOKEN || 'mock');

async function fetchChannelHistory(channelId) {
    if (process.env.SLACK_BOT_TOKEN === 'mock' || !process.env.SLACK_BOT_TOKEN) {
        return \`
User1 (03:00): Alerts are firing. DB CPU is at 100%.
User2 (03:02): I see it. Did the new migration run?
User1 (03:05): Yes, Dave ran it at 02:55. It's missing an index on the user_id column.
User2 (03:10): I'm killing the long-running queries and adding the index now.
User1 (03:15): Index built. CPU dropping back to 15%.
User2 (03:18): Okay we're back. Outage over.
Oops here is my key sk-abcdef1234567890abcdef1234567890abcdef1234567890\`.trim();
    }

    try {
        const result = await slack.conversations.history({ channel: channelId, limit: 200 });
        
        // Format to simple text string for the LLM
        return result.messages.map(msg => \`User (ts:\${msg.ts}): \${msg.text}\`).join('\\n');
    } catch (error) {
        console.error("Slack API Error:", error.message);
        throw error;
    }
}

function scrubSecrets(text) {
    // Basic regex to catch common API keys, e.g., OpenAI, AWS, Stripe
    const regexes = [
        /(sk-[a-zA-Z0-9]{48})/g,       // OpenAI
        /(AKIA[0-9A-Z]{16})/g,         // AWS
        /(sk_live_[0-9a-zA-Z]{24})/g,  // Stripe
        /([a-zA-Z0-9_-]+\\.[a-zA-Z0-9_-]+\\.[a-zA-Z0-9_-]+)/g // Basic JWT shape
    ];

    let scrubbed = text;
    for (const rx of regexes) {
        scrubbed = scrubbed.replace(rx, '[REDACTED_SECRET]');
    }
    return scrubbed;
}

module.exports = { fetchChannelHistory, scrubSecrets };

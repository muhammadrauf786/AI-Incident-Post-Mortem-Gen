const OpenAI = require('openai');

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'mock',
});

async function generatePostMortem(chatLog) {
    if (process.env.OPENAI_API_KEY === 'mock' || !process.env.OPENAI_API_KEY) {
        return \`# Incident Post-Mortem

## Summary
A database CPU spike caused an outage due to a missing index on a recently deployed migration.

## Timeline
- **03:00:** Alerts fired, DB CPU at 100%.
- **03:05:** Identified root cause as a missing index on \`user_id\`.
- **03:10:** Long-running queries killed, index creation started.
- **03:15:** Index built, CPU stabilized to 15%.
- **03:18:** Incident resolved.

## Root Cause (Five Whys)
1. Why did the database CPU spike? Because of unoptimized queries.
2. Why were queries unoptimized? Because a migration was deployed without an index.
3. Why was it deployed without an index? Because the review process did not catch the missing index.

## Action Items
- Add automated database schema linting to CI/CD pipeline to ensure new foreign keys have indices.
\`;
    }

    const systemPrompt = \`You are an Expert SRE Manager.
    Analyze the following incident chat transcript.
    Write a professional, BLAMELESS Post-Mortem in Markdown. 
    Never blame individuals (e.g. use "A deployment occurred" instead of "Dave deployed").
    Include sections: Summary, Detailed Timeline, Root Cause (Five Whys), and Action Items.\`;

    try {
        const response = await openai.chat.completions.create({
            model: 'gpt-4',
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: \`Chat Transcript:\\n\${chatLog}\` }
            ],
            temperature: 0.2,
        });

        return response.choices[0].message.content;
    } catch (error) {
        throw new Error(\`AI Post-Mortem Generation Failed: \${error.message}\`);
    }
}

module.exports = { generatePostMortem };

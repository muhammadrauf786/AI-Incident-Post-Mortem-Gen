const { scrubSecrets } = require('../src/slack_fetcher');

describe('Security Scrubber', () => {
    it('should redact OpenAI API keys', () => {
        const text = "Oops my key is sk-abcdef1234567890abcdef1234567890abcdef1234567890 don't share";
        const clean = scrubSecrets(text);
        expect(clean).toContain('[REDACTED_SECRET]');
        expect(clean).not.toContain('sk-abcdef1234567890abcdef1234567890abcdef1234567890');
    });

    it('should redact AWS keys', () => {
        const text = "AWS key: AKIA1234567890QWERTY";
        const clean = scrubSecrets(text);
        expect(clean).toContain('[REDACTED_SECRET]');
        expect(clean).not.toContain('AKIA1234567890QWERTY');
    });
});

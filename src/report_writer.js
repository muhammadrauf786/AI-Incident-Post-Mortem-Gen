const fs = require('fs-extra');
const path = require('path');

async function writeReport(channelId, markdown) {
    const reportsDir = path.join(process.cwd(), 'reports');
    await fs.ensureDir(reportsDir);
    
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = \`postmortem_\${channelId}_\${timestamp}.md\`;
    const fullPath = path.join(reportsDir, filename);
    
    await fs.writeFile(fullPath, markdown, 'utf-8');
    return fullPath;
}

module.exports = { writeReport };

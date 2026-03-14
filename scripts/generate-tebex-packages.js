const fs = require('fs');
const path = require('path');

const inputPath = path.join(__dirname, '..', 'categories', 'tebex-categories.json');
const outputPath = path.join(__dirname, '..', 'output', 'packages-preview.md');

const data = JSON.parse(fs.readFileSync(inputPath, 'utf8'));

const lines = [];
lines.push(`# ${data.store_name} - Tebex Package Preview`);
lines.push('');
lines.push(`**Currency:** ${data.currency}`);
lines.push('');

for (const category of data.categories) {
  lines.push(`## ${category.name}`);
  lines.push('');

  for (const pkg of category.packages) {
    lines.push(`### ${pkg.name}`);
    lines.push(`- Price: ${pkg.price.toFixed(2)} ${data.currency}`);
    lines.push(`- Description: ${pkg.description}`);
    lines.push('- Commands:');

    for (const cmd of pkg.commands) {
      lines.push(`  - \`${cmd}\``);
    }

    lines.push('');
  }
}

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, `${lines.join('\n')}\n`);

console.log(`Generated ${outputPath}`);

const fs = require("fs");
const path = require("path");

const rootDir = path.resolve("./");
const output = [];

function scan(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      scan(fullPath);
    } else if (
      fullPath.endsWith(".ts") ||
      fullPath.endsWith(".tsx") ||
      fullPath.endsWith(".js")
    ) {
      output.push(fullPath);
    }
  }
}

scan(rootDir);

fs.writeFileSync("project-file-map.json", JSON.stringify(output, null, 2));
console.log("DONE. Created project-file-map.json");

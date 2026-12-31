// Reverse the lines of a text file.
//
// Grader interface (make.fun program/v1): the program is started with no
// argument. It reads the single <id>.in file in MAKEFUN_INPUT_DIR
// (default /input) and writes the reversed lines to MAKEFUN_OUTPUT_DIR
// (default /output) as <id>.out.
// Brief interface: node main.ts <input-file> writes the result to stdout.
//
// Lines are split on LF only. A trailing LF ends the last line; it does not
// create an extra empty line. Every line keeps its exact bytes, including
// any CR and a leading byte-order mark. An empty input produces empty output.
const fs = require('node:fs');
const path = require('node:path');

const LF = 0x0a;
const LF_BUF = Buffer.from([LF]);

function reverseLines(data) {
  const lines = [];
  let start = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === LF) {
      lines.push(data.subarray(start, i));
      start = i + 1;
    }
  }
  if (start < data.length) {
    lines.push(data.subarray(start));
  }
  lines.reverse();
  if (lines.length === 0) {
    return Buffer.alloc(0);
  }
  const parts = [];
  for (const line of lines) {
    parts.push(line, LF_BUF);
  }
  return Buffer.concat(parts);
}

function main() {
  const inputPath = process.argv[2];
  if (inputPath !== undefined) {
    process.stdout.write(reverseLines(fs.readFileSync(inputPath)));
    return;
  }
  const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  fs.mkdirSync(outputDir, { recursive: true });
  const names = fs.readdirSync(inputDir).filter((name) => name.endsWith('.in'));
  for (const name of names) {
    const id = name.slice(0, -3);
    const data = fs.readFileSync(path.join(inputDir, name));
    fs.writeFileSync(path.join(outputDir, id + '.out'), reverseLines(data));
  }
}

main();

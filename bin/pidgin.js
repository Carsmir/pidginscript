#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { tokenize } = require('../src/lexer');
const { parseAndGenerate } = require('../src/parser');

// 1. Parse CLI sub-commands and parameters
const command = process.argv[2];
const inputFile = process.argv[3];

// Check if the developer typed the instructions correctly
if (command !== 'compile' || !inputFile) {
    console.log("\n🇳🇬  PidginScript CLI Help Menu");
    console.log("-------------------------------");
    console.log("Abeg use correct command format:\n");
    console.log("  pidgin compile <filename.pidgin>   - To cook your pidgin into web code\n");
    process.exit(0);
}

try {
    // 2. Fetch the target source code file safely
    const sourceCode = fs.readFileSync(path.resolve(inputFile), 'utf-8');

    // Phase 1: Lexical Analysis (Tokenize the code contextually)
    const tokens = tokenize(sourceCode);

    // Phase 2: Parsing & Code Generation
    const compiledJS = parseAndGenerate(tokens);

    // 3. Output the generated standard JavaScript file next to it
    const outputFile = inputFile.replace('.pidgin', '.js');
    fs.writeFileSync(path.resolve(outputFile), compiledJS, 'utf-8');

    console.log(`\n🔥 Code cooked safely with True Parser engine! Saved to: ${outputFile}\n`);
} catch (error) {
    console.error("💡 Hold Am! Mistake dey your code format:", error.message);
}
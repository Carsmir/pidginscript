// lexer.js

// Define our token configurations
const TOKEN_TYPES = {
    KEYWORD: 'KEYWORD',
    IDENTIFIER: 'IDENTIFIER',
    NUMBER: 'NUMBER',
    STRING: 'STRING',
    OPERATOR: 'OPERATOR',
    PUNCTUATION: 'PUNCTUATION'
};

// The list of absolute reserved words from your notebook definitions
const reservedKeywords = new Set([
    'make', 'work', 'yarn', 'bringCome', 'if', 'orElse', 
    'asLong', 'round', 'breakAm', 'carryGo', 'na-Truth', 'na-Lie',
    'checkWeb', 'changeGbedu', 'whenDemClick'
]);

function tokenize(sourceCode) {
    let current = 0;
    const tokens = [];

    while (current < sourceCode.length) {
        let char = sourceCode[current];

        // 1. Skip Whitespace characters smoothly
        if (/\s/.test(char)) {
            current++;
            continue;
        }

        // 2. Handle Comments (gist ...)
        if (sourceCode.slice(current, current + 4) === 'gist') {
            let value = '';
            current += 4; // Skip past 'gist'
            while (current < sourceCode.length && sourceCode[current] !== '\n') {
                value += sourceCode[current];
                current++;
            }
            // Optional: Store comments if needed, or skip them
            continue;
        }

        // 3. Handle Strings (e.g., "Omo!")
        if (char === '"' || char === "'") {
            let quoteType = char;
            let value = '';
            current++; // Skip opening quote
            
            while (current < sourceCode.length && sourceCode[current] !== quoteType) {
                value += sourceCode[current];
                current++;
            }
            current++; // Skip closing quote
            tokens.push({ type: TOKEN_TYPES.STRING, value: value });
            continue;
        }

        // 4. Handle Alphabetic Words (Keywords and Identifiers)
        if (/[a-zA-Z_\-]/.test(char)) {
            let value = '';
            while (current < sourceCode.length && /[a-zA-Z0-9_\-]/.test(sourceCode[current])) {
                value += sourceCode[current];
                current++;
            }
            
            // Check if this specific word is an official language keyword
            if (reservedKeywords.has(value)) {
                tokens.push({ type: TOKEN_TYPES.KEYWORD, value: value });
            } else {
                tokens.push({ type: TOKEN_TYPES.IDENTIFIER, value: value });
            }
            continue;
        }

        // 5. Handle Numeric Constants
        if (/[0-9]/.test(char)) {
            let value = '';
            while (current < sourceCode.length && /[0-9]/.test(sourceCode[current])) {
                value += sourceCode[current];
                current++;
            }
            tokens.push({ type: TOKEN_TYPES.NUMBER, value: value });
            continue;
        }

        // 6. Handle Operators and Punctuations
        if (/[\=\+\-\*\/\(\)\{\}\;\,\<\>]/.test(char)) {
            tokens.push({ type: TOKEN_TYPES.PUNCTUATION, value: char });
            current++;
            continue;
        }

        // Fallback for unexpected characters
        current++;
    }

    return tokens;
}

module.exports = { tokenize, TOKEN_TYPES };
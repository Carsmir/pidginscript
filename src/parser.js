// parser.js

function parseAndGenerate(tokens) {
    let current = 0;
    let jsOutput = '';

    // Simple mappings for our word-based operators and values
    const valueMappings = {
        'na-Truth': 'true',
        'na-Lie': 'false',
        'notwing': 'null',
        'pass': '>',
        'smallPass': '<',
        'theSame': '===',
        'nobeTheSame': '!=='
    };

    while (current < tokens.length) {
        let token = tokens[current];

        // 1. Handle KEYWORDS
        if (token.type === 'KEYWORD') {
            
            if (token.value === 'make') {
                jsOutput += 'let ';
                current++;
            } 
            else if (token.value === 'yarn') {
                jsOutput += 'console.log';
                current++;
            } 
            else if (token.value === 'work') {
                jsOutput += 'function ';
                current++;
            } 
            else if (token.value === 'bringCome') {
                jsOutput += 'return ';
                current++;
            } 
            else if (token.value === 'breakAm') {
                jsOutput += 'break';
                current++;
            } 
            else if (token.value === 'carryGo') {
                jsOutput += 'continue';
                current++;
            }
            // WEB MACROS 🌐
            else if (token.value === 'checkWeb') {
                jsOutput += 'document.getElementById';
                current++;
            }
            else if (token.value === 'changeGbedu') {
                // Syntax: changeGbedu(element, text) -> element.innerText = "text"
                current++; // skip changeGbedu
                if (tokens[current] && tokens[current].value === '(') current++; 
                
                let element = tokens[current].value; 
                current += 2; // skip element and comma
                
                let textTokens = [];
                while (current < tokens.length && tokens[current].value !== ')') {
                    let val = tokens[current].value;
                    // If it's already a string token from the lexer, we don't need to alter it
                    textTokens.push(valueMappings[val] || val);
                    current++;
                }
                current++; // skip closing ')'
                
                // Wrap the collected text tokens safely in quotes for JavaScript
                jsOutput += `${element}.innerText = "${textTokens.join(' ').replace(/"/g, '')}"`;
            }
            else if (token.value === 'whenDemClick') {
                // Syntax: whenDemClick(element, callback) -> element.addEventListener("click", callback)
                current++; // skip whenDemClick
                if (tokens[current] && tokens[current].value === '(') current++;
                
                let element = tokens[current].value;
                current += 2; // skip element and comma
                
                let callback = tokens[current].value;
                current += 2; // skip callback and closing ')'
                
                jsOutput += `${element}.addEventListener("click", ${callback})`;
            }
            else {
                // Fallback for keywords that map 1:1 (if, orElse, asLong, round)
                let map = { 'orElse': 'else', 'asLong': 'while', 'round': 'for' };
                jsOutput += (map[token.value] || token.value) + ' ';
                current++;
            }
            continue;
        }

        // 2. Handle Identifiers, Values, Operators, Strings and Punctuations
        if (token.type === 'IDENTIFIER' || token.type === 'NUMBER' || token.type === 'PUNCTUATION') {
            // Apply value translations safely on the fly (e.g., pass -> >)
            jsOutput += (valueMappings[token.value] || token.value) + ' ';
            current++;
            continue;
        }

        if (token.type === 'STRING') {
            jsOutput += `"${token.value}" `;
            current++;
            continue;
        }

        current++;
    }

    return jsOutput;
}

module.exports = { parseAndGenerate };
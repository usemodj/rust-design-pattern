(() => {
    const KEYWORDS = new Set([
        'as', 'async', 'await', 'break', 'const', 'continue', 'crate', 'dyn', 'else', 'enum', 'extern',
        'false', 'fn', 'for', 'if', 'impl', 'in', 'let', 'loop', 'match', 'mod', 'move', 'mut', 'pub',
        'ref', 'return', 'self', 'Self', 'static', 'struct', 'super', 'trait', 'true', 'type', 'unsafe',
        'use', 'where', 'while',
    ]);
    const PRIMITIVES = new Set([
        'i8', 'i16', 'i32', 'i64', 'i128', 'isize', 'u8', 'u16', 'u32', 'u64', 'u128', 'usize',
        'f32', 'f64', 'bool', 'char', 'str',
    ]);

    function escapeHtml(text) {
        return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function wrap(kind, text) {
        return `<span class="tok-${kind}">${escapeHtml(text)}</span>`;
    }

    // Splits Rust source into highlighted HTML. The plain text is preserved exactly.
    function highlightRust(code) {
        const rules = [
            ['comment', /^\/\/[^\n]*/],
            ['comment', /^\/\*[\s\S]*?(?:\*\/|$)/],
            ['string', /^b?"(?:\\[\s\S]|[^"\\])*"/],
            ['string', /^b?'(?:\\.|[^\\'\n])'/],
            ['attr', /^#!?\[[^\]\n]*\]/],
            ['lifetime', /^'[A-Za-z_][A-Za-z0-9_]*/],
            ['number', /^(?:0x[0-9A-Fa-f_]+|0b[01_]+|0o[0-7_]+|\d[\d_]*(?:\.\d[\d_]*)?(?:[eE][+-]?\d+)?(?:[iuf](?:8|16|32|64|128|size))?)/],
            ['macro', /^[A-Za-z_][A-Za-z0-9_]*!(?=[\s(\[{])/],
            ['ident', /^[A-Za-z_][A-Za-z0-9_]*/],
        ];
        let html = '';
        let rest = code;
        outer: while (rest.length > 0) {
            for (const [kind, pattern] of rules) {
                const match = pattern.exec(rest);
                if (!match) continue;
                const text = match[0];
                if (kind === 'ident') {
                    const next = rest.slice(text.length);
                    if (KEYWORDS.has(text)) html += wrap('keyword', text);
                    else if (PRIMITIVES.has(text)) html += wrap('type', text);
                    else if (/^[A-Z]/.test(text)) html += wrap('type', text);
                    else if (/^\s*(?:::<[^>]*>)?\(/.test(next)) html += wrap('function', text);
                    else html += escapeHtml(text);
                } else {
                    html += wrap(kind, text);
                }
                rest = rest.slice(text.length);
                continue outer;
            }
            html += escapeHtml(rest[0]);
            rest = rest.slice(1);
        }
        return html;
    }

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = { highlightRust };
    }
    if (typeof document === 'undefined') return;

    document.querySelectorAll('article pre > code[class^="language-rust"]').forEach((code) => {
        code.innerHTML = highlightRust(code.textContent);
        code.classList.add('is-highlighted');
    });
})();

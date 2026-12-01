(() => {
    const PLAYGROUND = 'https://play.rust-lang.org/';

    function playgroundSource(source) {
        // Snippets without main are wrapped so items and statements both compile.
        return /\bfn\s+main\s*\(/.test(source) ? source : `fn main() {\n${source}\n}`;
    }

    document.querySelectorAll('article pre > code').forEach((code) => {
        const pre = code.parentElement;
        const wrapper = document.createElement('div');
        const toolbar = document.createElement('div');
        const label = document.createElement('span');
        const actions = document.createElement('div');
        const status = document.createElement('span');
        const copy = document.createElement('button');

        const lang = /language-([^\s]+)/.exec(code.className);
        wrapper.className = 'code-block';
        toolbar.className = 'code-block-toolbar';
        label.className = 'code-lang';
        label.textContent = lang ? lang[1].split(',')[0] : 'text';
        actions.className = 'code-actions';
        status.className = 'code-copy-status';
        status.setAttribute('role', 'status');
        copy.className = 'code-copy-button';
        copy.type = 'button';
        copy.textContent = '복사';

        pre.before(wrapper);
        wrapper.append(toolbar, pre);
        toolbar.append(label, actions);
        actions.append(status, copy);

        let resetTimer;
        copy.addEventListener('click', async () => {
            clearTimeout(resetTimer);
            try {
                if (!navigator.clipboard || !navigator.clipboard.writeText) {
                    throw new Error('클립보드 API를 사용할 수 없습니다.');
                }
                await navigator.clipboard.writeText(code.textContent);
                copy.textContent = '복사됨 ✓';
                status.textContent = '코드를 복사했습니다.';
                resetTimer = setTimeout(() => {
                    copy.textContent = '복사';
                    status.textContent = '';
                }, 2500);
            } catch (error) {
                console.error('코드 복사 실패:', error);
                const selection = window.getSelection();
                if (selection) {
                    const range = document.createRange();
                    range.selectNodeContents(code);
                    selection.removeAllRanges();
                    selection.addRange(range);
                }
                status.textContent = '복사하지 못했습니다. 선택된 코드를 직접 복사하세요.';
            }
        });

        if (code.className.trim() === 'language-rust') {
            const run = document.createElement('button');
            run.type = 'button';
            run.className = 'code-run-button';
            run.textContent = '▶ Playground';
            run.addEventListener('click', async () => {
                const source = playgroundSource(code.textContent);
                const url = `${PLAYGROUND}?version=stable&mode=debug&edition=2021&code=${encodeURIComponent(source)}`;
                if (url.length <= 7000) {
                    window.open(url, '_blank', 'noopener');
                    return;
                }
                try {
                    await navigator.clipboard.writeText(source);
                    status.textContent = '코드가 길어 복사했습니다. Playground에 붙여넣으세요.';
                } catch (_) {
                    status.textContent = '코드가 길어 직접 복사해 붙여넣어야 합니다.';
                }
                window.open(PLAYGROUND, '_blank', 'noopener');
            });
            actions.append(run);
        }
    });
})();

(() => {
    const article = document.querySelector('article');
    if (!article) return;
    const headings = [...article.querySelectorAll('h2, h3')];
    if (headings.length < 2) return;

    headings.forEach((heading, index) => {
        if (!heading.id) heading.id = `toc-${index + 1}`;
    });

    function list(extraClass) {
        const ol = document.createElement('ol');
        if (extraClass) ol.className = extraClass;
        headings.forEach((heading) => {
            const li = document.createElement('li');
            if (heading.tagName === 'H3') li.className = 'toc-sub';
            const link = document.createElement('a');
            link.href = `#${heading.id}`;
            link.textContent = heading.textContent;
            li.append(link);
            ol.append(li);
        });
        return ol;
    }

    const aside = document.createElement('nav');
    aside.className = 'page-toc';
    aside.setAttribute('aria-label', '이 페이지의 목차');
    const title = document.createElement('p');
    title.className = 'page-toc-title';
    title.textContent = '이 페이지';
    aside.append(title, list());
    document.body.append(aside);
    document.body.classList.add('has-toc');

    const inline = document.createElement('details');
    inline.className = 'page-toc-inline';
    const summary = document.createElement('summary');
    summary.textContent = '이 페이지의 목차';
    inline.append(summary, list());
    const lead = article.parentElement.querySelector('.lead');
    (lead || article).after(inline);

    const links = [...aside.querySelectorAll('a')];
    let ticking = false;
    function update() {
        ticking = false;
        let current = 0;
        headings.forEach((heading, index) => {
            if (heading.getBoundingClientRect().top <= 120) current = index;
        });
        links.forEach((link, index) => link.classList.toggle('active', index === current));
        const active = links[current];
        if (active) {
            const top = active.offsetTop;
            if (top < aside.scrollTop || top > aside.scrollTop + aside.clientHeight - 40) {
                aside.scrollTop = Math.max(0, top - 60);
            }
        }
    }
    window.addEventListener('scroll', () => {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(update);
        }
    }, { passive: true });
    update();
})();

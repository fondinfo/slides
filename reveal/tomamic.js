(async () => {
    await import('./reveal.js');
    await import('../plugin/zoom/zoom.js');
    await import('../plugin/notes/notes.js');
    await import('../plugin/search/search.js');
    await import('../plugin/markdown/markdown.js');
    await import('../plugin/highlight/highlight.js');
    await import('../plugin/math/math.js');

    var name = location.href.split('#').at(0).split('/').at(-1).replace(/\.[^\.]+$/, '');
    var ico = '<link rel="icon" href="/images/logo.svg" />';
    var css = '<link rel="stylesheet" href="reveal/tomamic.css" />';
    var tar = '<base target="_blank" />';  /* open all links in a new tab. */
    var logo = '<aside><img src="/images/logo.svg" /></aside>';
    var slides = `
        <div class="reveal">
            <div class="slides">
                <section data-markdown="mdp/`+name+`.md" data-separator="^---\n">
                </section>
            </div>
            <div class="fondinfo"><a href="./" target="_self">fondinfo.github.io</a></div>
        </div>`;
    document.head.insertAdjacentHTML('beforeend', ico);
    document.head.insertAdjacentHTML('beforeend', css);
    document.head.insertAdjacentHTML('beforeend', tar);
    document.body.insertAdjacentHTML('afterbegin', slides);
    Reveal.initialize({
        width: 1280,
        height: 720,
        margin: 0.03,
        slideNumber: 'c/t',
        controls: true,
        progress: true,
        center: true,
        hash: true,
        mathjax2: {
            tex2jax: {
                inlineMath: [['$', '$'], ['\\(', '\\)']],
                skipTags: ['script', 'noscript', 'style', 'textarea', 'pre']
            }
        },
        plugins: [RevealZoom, RevealNotes, RevealSearch, RevealMarkdown, RevealHighlight, RevealMath]
    }).then(() => {
        document.title = document.querySelector('h1').innerHTML;
        for (var elem of document.querySelectorAll('h1:last-child, h2:last-child')) {
            elem.parentNode.classList.add('title-slide');
            elem.parentNode.querySelector('h1').insertAdjacentHTML('beforebegin', logo);
        }
        for (var elem of document.querySelectorAll('pre code')) {
            var lang = elem.classList[0];
            if (lang == 'cpp') lang = 'c++';
            if (lang && !['hljs', 'text'].includes(lang)) {
                elem.setAttribute('data-lang', lang);
            }
        }
        for (var sec of document.querySelectorAll('.reveal .slides section:has(> hr)')) {
            var cols = document.createElement('div');
            cols.className = 'columns';
            var col = document.createElement('div');
            col.className = 'col';
            cols.appendChild(col);
            var h1 = sec.querySelector('h1');
            var node = h1 ? h1.nextSibling : sec.firstChild;
            while (node) {
                var next = node.nextSibling;
                if (node.tagName === 'HR') {
                    node.remove();
                    col = document.createElement('div');
                    col.className = 'col';
                    cols.appendChild(col);
                } else {
                    col.appendChild(node);
                }
                node = next;
            }
            sec.appendChild(cols);
        }
        var fondinfo = document.querySelector('.reveal > .fondinfo');
        if (Reveal.isPrintView()) {
            var addFooterToPdf = () => {
                var pages = document.querySelectorAll('.pdf-page');
                for (var page of pages) {
                    page.appendChild(fondinfo.cloneNode(true));
                    var sn = page.querySelector('.slide-number-pdf');
                    if (sn) sn.innerHTML += '<span class="slide-number-delimiter">/</span>' + pages.length;
                }
                fondinfo.remove();
            };
            if (document.querySelector('.pdf-page')) addFooterToPdf();
            else Reveal.on('pdf-ready', addFooterToPdf);
        } else {
            var slidesEl = Reveal.getSlidesElement();
            slidesEl.appendChild(fondinfo);
            var sn = document.querySelector('.reveal > .slide-number');
            if (sn) slidesEl.appendChild(sn);
        }
    });
})();

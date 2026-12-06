// Preserve fenced source when scripts are disabled or diagram rendering fails.
const blocks = [...document.querySelectorAll('pre code.language-mermaid, .language-mermaid pre code')];
if (blocks.length) {
  try {
    const { default: mermaid } = await import('./mermaid/mermaid.esm.min.mjs');
    let serial = 0;
    const diagrams = blocks.map(block => {
      const figure = document.createElement('div');
      figure.className = 'diagram';
      block.closest('pre').after(figure);
      return { block, figure, source: block.textContent };
    });
    let pending = Promise.resolve();
    function render() {
      pending = pending.then(async () => {
        mermaid.initialize({
          startOnLoad: false, securityLevel: 'strict',
          theme: document.documentElement.dataset.theme === 'dark' ? 'dark' : 'default'
        });
        for (const { block, figure, source } of diagrams) {
          try {
            const { svg } = await mermaid.render('ei-diagram-' + ++serial, source);
            figure.innerHTML = svg;
            block.closest('pre').hidden = true;
          } catch {
            block.closest('pre').hidden = false;
            figure.replaceChildren();
          }
        }
      });
    }
    render();
    new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  } catch (error) { console.warn('Mermaid unavailable; showing diagram source.', error); }
}

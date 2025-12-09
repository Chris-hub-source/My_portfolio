document.addEventListener('DOMContentLoaded', function () {

    const partnerTrack = document.querySelector('.outil-solo');
    
    if (partnerTrack) {
        partnerTrack.innerHTML += partnerTrack.innerHTML;
    }


     const header = document.querySelector('header');
    const headerHeight = header ? header.offsetHeight : 0;

    function findTargetElement(hash) {
        if (!hash) return null;
        const id = hash.replace(/^#/, '');
        // 1) id exact
        let el = document.getElementById(id);
        if (el) return el;
        // 2) case-insensitive search on id or class
        const idLower = id.toLowerCase();
        const all = document.querySelectorAll('*');
        for (const node of all) {
            if (node.id && node.id.toLowerCase() === idLower) return node;
            if (node.classList) {
                for (const c of node.classList) {
                    if (c.toLowerCase() === idLower) return node;
                }
            }
        }
        return null;
    }

    function scrollToElement(el) {
        if (!el) return;
        const top = el.getBoundingClientRect().top + window.pageYOffset;
        const offset = Math.max(0, top - headerHeight - 12); // leave small gap
        window.scrollTo({ top: offset, behavior: 'smooth' });
    }

    // Intercepter tous les liens d'ancrage internes
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', (e) => {
            const hash = a.getAttribute('href');
            if (!hash || hash === '#') return;
            const target = findTargetElement(hash);
            if (target) {
                e.preventDefault();
                scrollToElement(target);
                // mettre à jour l'URL sans recharger
                history.replaceState(null, '', hash);
            }
        });
    });

    // Gérer les boutons (ex: "See my work") :
    document.querySelectorAll('button').forEach(btn => {
        const targetFromAttr = btn.dataset.scrollTarget || btn.dataset.target;
        if (targetFromAttr) {
            btn.addEventListener('click', () => {
                const target = findTargetElement(targetFromAttr.startsWith('#') ? targetFromAttr : `#${targetFromAttr}`);
                if (target) scrollToElement(target);
            });
            return;
        }
        const text = (btn.textContent || '').trim().toLowerCase();
        if (text.includes('see my work') || text.includes('voir le projet') || text.includes('voir mes projets')) {
            btn.addEventListener('click', () => {
                const target = findTargetElement('#Projets') || findTargetElement('#projets');
                if (target) scrollToElement(target);
            });
        }
    });

});
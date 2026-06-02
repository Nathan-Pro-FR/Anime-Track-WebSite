document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('sidebarToggle');
    const overlay = document.getElementById('sidebarOverlay');
    const sidebarLinks = document.querySelectorAll('.sidebar-link');

    // Fonction de bascule de la sidebar
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            if (window.innerWidth > 768) {
                // Comportement PC : On replie/déplie sur le côté
                document.body.classList.toggle('sidebar-collapsed');
            } else {
                // Comportement Mobile : On ouvre/ferme le tiroir complet
                document.body.classList.toggle('sidebar-open');
            }
        });
    }

    // Clic sur l'overlay (flou) pour fermer sur Mobile
    if (overlay) {
        overlay.addEventListener('click', () => {
            document.body.classList.remove('sidebar-open');
        });
    }

    // Fermer automatiquement le tiroir sur mobile lors du clic sur un lien du Wiki
    sidebarLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                document.body.classList.remove('sidebar-open');
            }
        });
    });

    console.log("⚔️ Anime Track Wiki — Sidebar responsive (PC/Mobile) activée.");
});
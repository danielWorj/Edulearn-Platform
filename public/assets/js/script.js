        function showPage(pageId) {
            // Masquer toutes les pages
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });
            
            // Afficher la page demandée
            const targetPage = document.getElementById('page-' + pageId);
            if (targetPage) {
                targetPage.classList.add('active');
            }
            
            // Fermer le menu mobile si ouvert
            const navbarCollapse = document.getElementById('navbarNav');
            if (navbarCollapse.classList.contains('show')) {
                navbarCollapse.classList.remove('show');
            }
            
            // Scroll to top
            window.scrollTo({top: 0, behavior: 'smooth'});
        }

        // Gestion des formulaires
        document.getElementById('formParent').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Inscription parent envoyée ! Vous allez recevoir un email de confirmation.');
            this.reset();
        });

        document.getElementById('formEnseignant').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Candidature envoyée ! Notre équipe va vérifier vos documents sous 48h.');
            this.reset();
        });

        // Sélection des options de calculateur
        function selectOption(element, type) {
            const group = element.closest('.row');
            group.querySelectorAll('.calc-option').forEach(opt => {
                opt.classList.remove('active');
            });
            element.classList.add('active');
        }

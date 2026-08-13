document.addEventListener('DOMContentLoaded', () => {

    // 1. SELEÇÃO DE ELEMENTOS
    const searchInput = document.getElementById('searchInput');
    const movieCards = document.querySelectorAll('.movie-card');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const noResults = document.getElementById('noResults');
    const themeToggle = document.getElementById('themeToggle');

    let currentCategory = 'todos';

    // Função para remover acentos ("Ação" -> "acao")
    function normalizeText(text) {
        return text ? text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim() : '';
    }

    // 2. LÓGICA DE FILTRAGEM E PESQUISA
    function filterMovies() {
        const searchTerm = normalizeText(searchInput ? searchInput.value : '');
        let visibleCount = 0;

        movieCards.forEach(card => {
            const title = normalizeText(card.getAttribute('data-title'));
            const genre = normalizeText(card.getAttribute('data-genre'));
            const category = card.getAttribute('data-category');

            const matchesSearch = title.includes(searchTerm) || genre.includes(searchTerm);
            const matchesCategory = (currentCategory === 'todos') || (category === currentCategory);

            if (matchesSearch && matchesCategory) {
                card.classList.remove('hidden');
                visibleCount++;
            } else {
                card.classList.add('hidden');
            }
        });

        if (noResults) {
            if (visibleCount === 0) {
                noResults.classList.remove('hidden');
            } else {
                noResults.classList.add('hidden');
            }
        }
    }

    // Evento de pesquisa
    if (searchInput) {
        searchInput.addEventListener('input', filterMovies);

        const parentForm = searchInput.closest('form');
        if (parentForm) {
            parentForm.addEventListener('submit', (e) => e.preventDefault());
        }
    }

    // Eventos dos botões de categoria
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            currentCategory = button.getAttribute('data-category');
            filterMovies();
        });
    });

    // 3. CONTADOR DE LIKES
    const likeButtons = document.querySelectorAll('.like-btn');
    likeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const countSpan = btn.querySelector('.like-count');
            if (countSpan) {
                let currentLikes = parseInt(countSpan.textContent, 10);
                countSpan.textContent = currentLikes + 1;

                btn.style.transform = 'scale(1.2)';
                setTimeout(() => btn.style.transform = 'scale(1)', 150);
            }
        });
    });

    // 4. MODO ESCURO / CLARO
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');
            themeToggle.textContent = document.body.classList.contains('light-mode') 
                ? '☀️ Modo Claro' 
                : '🌙 Modo Escuro';
        });
    }

});
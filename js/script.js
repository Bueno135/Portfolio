document.addEventListener('DOMContentLoaded', () => {

    // --- DADOS DOS PROJETOS ---
    // Adicione seus projetos aqui
    const projects = [
        {
            title: 'Projeto 1',
            category: 'web',
            image: 'https://via.placeholder.com/300',
            description: 'Descrição detalhada do Projeto 1.',
            link: '#'
        },
        {
            title: 'Projeto 2',
            category: 'mobile',
            image: 'https://via.placeholder.com/300',
            description: 'Descrição detalhada do Projeto 2.',
            link: '#'
        },
        {
            title: 'Projeto 3',
            category: 'web',
            image: 'https://via.placeholder.com/300',
            description: 'Descrição detalhada do Projeto 3.',
            link: '#'
        }
    ];

    const portfolioContainer = document.getElementById('portfolio');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const modal = document.getElementById('project-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    const modalLink = document.getElementById('modal-link');
    const closeModalBtn = document.querySelector('.close-btn');

    // --- FUNÇÕES ---

    // Função para renderizar os projetos na tela
    const renderProjects = (filter = 'all') => {
        portfolioContainer.innerHTML = '';
        const filteredProjects = filter === 'all'
            ? projects
            : projects.filter(project => project.category === filter);

        filteredProjects.forEach(project => {
            const item = document.createElement('div');
            item.classList.add('portfolio-item');
            item.dataset.category = project.category;

            item.innerHTML = `
                <img src="${project.image}" alt="${project.title}">
                <div class="portfolio-info">
                    <h3>${project.title}</h3>
                    <p>${project.description.substring(0, 50)}...</p>
                    <button class="details-btn">Ver Detalhes</button>
                </div>
            `;

            item.querySelector('.details-btn').addEventListener('click', () => openModal(project));
            portfolioContainer.appendChild(item);
        });
    };

    // Função para abrir o modal
    const openModal = (project) => {
        modalTitle.textContent = project.title;
        modalDescription.textContent = project.description;
        modalLink.href = project.link;
        modal.style.display = 'block';
    };

    // Função para fechar o modal
    const closeModal = () => {
        modal.style.display = 'none';
    };

    // --- EVENT LISTENERS ---

    // Filtros
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProjects(btn.dataset.filter);
        });
    });

    // Modal
    closeModalBtn.addEventListener('click', closeModal);
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // --- INICIALIZAÇÃO ---
    renderProjects();
});

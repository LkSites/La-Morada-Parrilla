// Dados do Cardápio
const menuItems = [
    {
        id: 1,
        category: 'cortes',
        name: 'Bife de Chorizo Angus',
        weight: '400g',
        price: 'R$ 138',
        doneness: 'Ao ponto para mal',
        pairing: 'Malbec Reserva (Mendoza)',
        image: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=85',
        shortDesc: 'Corte clássico do contrafilé argentino com capa de gordura uniforme e sabor marcante.',
        fullDesc: 'Retirado da parte central do contrafilé de gado Angus certificado. Assado lentamente sobre brasas de eucalipto tratado, garantindo interior rosado, extremamente suculento e crosta dourada.'
    },
    {
        id: 2,
        category: 'cortes',
        name: 'Ojo de Bife (Ancho)',
        weight: '420g',
        price: 'R$ 146',
        doneness: 'Ao ponto',
        pairing: 'Cabernet Franc (Vale de Uco)',
        image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=800&q=85',
        shortDesc: 'O corte mais marmorizado do dianteiro, reconhecido pela maciez e untuosidade.',
        fullDesc: 'Composto pelo miolo do acém e a famosa sobrancelha do ancho, oferece textura amanteigada que se desfaz na boca. Finalizado com flor de sal patagônica.'
    },
    {
        id: 3,
        category: 'compartilhar',
        name: 'Tomahawk Dry-Aged',
        weight: '950g (2 pessoas)',
        price: 'R$ 298',
        doneness: 'Ao ponto',
        pairing: 'Tannat Gran Reserva (Uruguai)',
        image: 'https://images.unsplash.com/photo-1615937657715-bc7b4b7962c1?auto=format&fit=crop&w=800&q=85',
        shortDesc: 'Imponente corte com osso longo de 30cm maturado a seco por 35 dias.',
        fullDesc: 'A maturação Dry-Aged concentra os sabores e intensifica a maciez natural da carne. Servido fatiado na tábua quente com manteiga de ervas defumadas.'
    },
    {
        id: 4,
        category: 'compartilhar',
        name: 'Assado de Tira Especial',
        weight: '750g (2 pessoas)',
        price: 'R$ 215',
        doneness: 'Ao ponto / Bem passado',
        pairing: 'Syrah (Vale dos Vinhedos)',
        image: 'https://images.unsplash.com/photo-1594041680534-e8c8cdebd659?auto=format&fit=crop&w=800&q=85',
        shortDesc: 'Corte transversal das costelas dianteiras, rico em colágeno e sabor intenso de brasa.',
        fullDesc: 'Preparado a 40cm da brasa para derreter lentamente a gordura entremeada nos ossos, resultando em carne que solta facilmente com o garfo.'
    },
    {
        id: 5,
        category: 'cortes',
        name: 'Picanha Nobre La Morada',
        weight: '380g',
        price: 'R$ 154',
        doneness: 'Ao ponto para mal',
        pairing: 'Carmenère (Vale de Colchagua)',
        image: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?auto=format&fit=crop&w=800&q=85',
        shortDesc: 'Peça selecionada até 1,1kg, fatiada em medalhões altos com gordura tostada.',
        fullDesc: 'Selada inicialmente com a gordura voltada para o calor intenso para ficar crocante e dourada, preservando toda a suculência interna.'
    },
    {
        id: 6,
        category: 'acompanhamentos',
        name: 'Papas al Plomo & Provoleta',
        weight: 'Porção',
        price: 'R$ 58',
        doneness: 'Gratinado na brasa',
        pairing: 'Torrontés ou Malbec Jovem',
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=85',
        shortDesc: 'Batatas assadas direto no borralho com queijo provolone uruguaio e chimichurri.',
        fullDesc: 'Combinação tradicional portenha: provolone curado derretido na chapa de ferro com orégano fresco, acompanhado de batatas rústicas defumadas.'
    },
    {
        id: 7,
        category: 'sobremesas',
        name: 'Panqueca de Dulce de Leche',
        weight: 'Individual',
        price: 'R$ 42',
        doneness: 'Caramelizada no maçarico',
        pairing: 'Vinho do Porto Tawny',
        image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=85',
        shortDesc: 'Massa fina recheada com doce de leite argentino artesanal e sorvete de creme.',
        fullDesc: 'Finalizada com açúcar mascavo caramelizado na hora para criar uma casquinha crocante que contrasta com o sorvete artesanal.'
    }
];

// Dados da Galeria Lightbox
const galleryData = [
    {
        src: 'https://images.unsplash.com/photo-1615937657715-bc7b4b7962c1?auto=format&fit=crop&w=1400&q=90',
        caption: 'Tomahawk Dry-Aged (950g) — Maturado por 35 dias'
    },
    {
        src: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=1400&q=90',
        caption: 'Ojo de Bife com Flor de Sal e Alecrim Fresco'
    },
    {
        src: 'https://images.unsplash.com/photo-1594041680534-e8c8cdebd659?auto=format&fit=crop&w=1400&q=90',
        caption: 'Assado de Tira Especial na Tábua'
    },
    {
        src: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?auto=format&fit=crop&w=1400&q=90',
        caption: 'Picanha Angus Selada na Brasa Viva'
    },
    {
        src: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1400&q=90',
        caption: 'Seleção do Mestre Parrillero'
    }
];

document.addEventListener('DOMContentLoaded', () => {
    // Inicializa ícones Lucide
    if (window.lucide) {
        lucide.createIcons();
    }

    // 1. Navbar Scroll & Menu Mobile
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('open');
    });

    document.querySelectorAll('.mobile-menu a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
        });
    });

    // 2. Renderização e Filtro do Cardápio
    const menuGrid = document.getElementById('menu-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');

    function renderMenu(filter = 'todos') {
        const filtered = filter === 'todos'
            ? menuItems
            : menuItems.filter(item => item.category === filter);

        menuGrid.innerHTML = filtered.map(item => `
            <article class="menu-card" data-id="${item.id}">
                <div class="menu-card-img">
                    <img src="${item.image}" alt="${item.name}" loading="lazy">
                    <span class="menu-weight-badge">${item.weight}</span>
                </div>
                <div class="menu-card-body">
                    <div class="menu-card-header">
                        <h3 class="menu-card-title">${item.name}</h3>
                        <span class="menu-card-price">${item.price}</span>
                    </div>
                    <p class="menu-card-desc">${item.shortDesc}</p>
                    <div class="menu-card-footer">
                        <span>Ponto: ${item.doneness}</span>
                        <span>Ver detalhes &rarr;</span>
                    </div>
                </div>
            </article>
        `).join('');

        // Eventos para abrir modal do prato
        document.querySelectorAll('.menu-card').forEach(card => {
            card.addEventListener('click', () => {
                const dishId = Number(card.dataset.id);
                openDishModal(dishId);
            });
        });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderMenu(btn.dataset.filter);
        });
    });

    renderMenu();

    // 3. Modal de Detalhes do Prato
    const dishModal = document.getElementById('dish-modal');
    const modalBody = document.getElementById('modal-body');
    const closeModalBtn = document.getElementById('close-modal');
    const modalBackdrop = document.getElementById('modal-backdrop');

    function openDishModal(id) {
        const dish = menuItems.find(item => item.id === id);
        if (!dish) return;

        modalBody.innerHTML = `
            <img src="${dish.image}" alt="${dish.name}" class="modal-dish-img">
            <div class="modal-dish-info">
                <span class="section-tag">${dish.weight} &bull; ${dish.price}</span>
                <h2 class="section-title" style="font-size: 2rem; margin-bottom: 12px;">${dish.name}</h2>
                <p style="color: var(--text-muted); font-size: 1rem;">${dish.fullDesc}</p>
                <div class="modal-dish-meta">
                    <span class="meta-pill">Ponto Sugerido: ${dish.doneness}</span>
                    <span class="meta-pill">Harmonização: ${dish.pairing}</span>
                </div>
                <a href="#reservas" class="btn btn-gold btn-full" id="modal-reserve-cta">
                    Reservar Mesa para Experimentar
                </a>
            </div>
        `;

        dishModal.classList.add('open');
        dishModal.setAttribute('aria-hidden', 'false');

        document.getElementById('modal-reserve-cta').addEventListener('click', closeDishModal);
    }

    function closeDishModal() {
        dishModal.classList.remove('open');
        dishModal.setAttribute('aria-hidden', 'true');
    }

    closeModalBtn.addEventListener('click', closeDishModal);
    modalBackdrop.addEventListener('click', closeDishModal);

    // 4. Galeria Lightbox
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    let currentPhotoIndex = 0;

    function updateLightbox(index) {
        currentPhotoIndex = (index + galleryData.length) % galleryData.length;
        lightboxImg.src = galleryData[currentPhotoIndex].src;
        lightboxCaption.textContent = galleryData[currentPhotoIndex].caption;
    }

    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            const idx = Number(item.dataset.index);
            updateLightbox(idx);
            lightbox.classList.add('open');
            lightbox.setAttribute('aria-hidden', 'false');
        });
    });

    lightboxClose.addEventListener('click', () => {
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
    });

    lightboxPrev.addEventListener('click', () => updateLightbox(currentPhotoIndex - 1));
    lightboxNext.addEventListener('click', () => updateLightbox(currentPhotoIndex + 1));

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeDishModal();
            lightbox.classList.remove('open');
        }
        if (lightbox.classList.contains('open')) {
            if (e.key === 'ArrowLeft') updateLightbox(currentPhotoIndex - 1);
            if (e.key === 'ArrowRight') updateLightbox(currentPhotoIndex + 1);
        }
    });

    // 5. Formulário de Reserva
    const resForm = document.getElementById('reservation-form');
    const resSuccess = document.getElementById('reservation-success');
    const successDetails = document.getElementById('success-details');
    const resCode = document.getElementById('res-code');
    const newResBtn = document.getElementById('new-reservation-btn');
    const dateInput = document.getElementById('res-date');
    const phoneInput = document.getElementById('res-phone');

    // Define data mínima como hoje
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;

    // Máscara simples de telefone
    phoneInput.addEventListener('input', (e) => {
        let v = e.target.value.replace(/\D/g, '').slice(0, 11);
        if (v.length > 6) {
            v = `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`;
        } else if (v.length > 2) {
            v = `(${v.slice(0, 2)}) ${v.slice(2)}`;
        }
        e.target.value = v;
    });

    resForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameInput = document.getElementById('res-name');
        const guests = document.getElementById('res-guests').value;
        const time = document.getElementById('res-time').value;

        let valid = true;
        [nameInput, phoneInput, dateInput].forEach(field => {
            if (!field.value.trim()) {
                field.classList.add('error');
                valid = false;
            } else {
                field.classList.remove('error');
            }
        });

        if (!valid) return;

        const formattedDate = dateInput.value.split('-').reverse().join('/');
        const randomCode = 'LM-' + Math.floor(1000 + Math.random() * 9000);

        successDetails.textContent = `Olá, ${nameInput.value.trim()}! Sua mesa para ${guests} pessoas no dia ${formattedDate} às ${time} está aguardando você na La Morada Parrilla.`;
        resCode.textContent = randomCode;

        resForm.style.display = 'none';
        resSuccess.classList.remove('hidden');
    });

    newResBtn.addEventListener('click', () => {
        resForm.reset();
        dateInput.value = today;
        resForm.style.display = 'block';
        resSuccess.classList.add('hidden');
    });

    // 6. Animação Reveal ao rolar a página
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});
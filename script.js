document.addEventListener('DOMContentLoaded', () => {

    // Dados dos livros e resumos
    const books = {
        1: {
            title: "Riqueza das Nações",
            author: "Adam Smith",
            category: "economia",
            content: `
                <div class="summary-section">
                    <h3>Por que ler este livro?</h3>
                    <p>Este é o livro que fundou a economia moderna. Se você quer entender como a riqueza é criada, como funciona o comércio e por que algumas nações são ricas enquanto outras são pobres, este livro é essencial.</p>
                </div>
                <div class="summary-section">
                    <h3>Ideias Principais</h3>
                    <ul class="key-points">
                        <li><strong>Divisão do Trabalho:</strong> Especialização aumenta radicalmente a produtividade. Um trabalhador sozinho faz 1 alfinete por dia, mas 10 especializados em etapas fazem 48.000!</li>
                        <li><strong>Mão Invisível:</strong> Indivíduos buscando interesse próprio beneficiam a sociedade inteira sem planejamento central.</li>
                        <li><strong>Livre Mercado:</strong> A concorrência naturalmente regula preços e qualidade melhor que qualquer governo.</li>
                        <li><strong>Acúmulo de Capital:</strong> A poupança e investimento são a base do crescimento econômico, não o consumo.</li>
                    </ul>
                </div>
                <div class="summary-section">
                    <h3>Para Sua Vida</h3>
                    <p>Smith ensina que sua especialização é sua maior vantagem competitiva. Quanto mais você se especializar em algo valioso, mais a sociedade estará disposta a pagar por seus serviços. Além disso, entender como o comércio beneficia ambas as partes ajuda a ver oportunidades onde outros veem competição.</p>
                </div>
            `
        },
        2: {
            title: "Hábitos Atômicos",
            author: "James Clear",
            category: "desenvolvimento",
            content: `
                <div class="summary-section">
                    <h3>Por que ler este livro?</h3>
                    <p>Se você já tentou mudar hábitos e falhou, este livro mostra por que pequenas mudanças consistentes superam grandes esforços esporádicos. É a diferença entre tentar mudar tudo de uma vez versus melhorar 1% todo dia.</p>
                </div>
                <div class="summary-section">
                    <h3>As 4 Leis dos Hábitos</h3>
                    <ul class="key-points">
                        <li><strong>Torne Óbvio:</strong> Designe tempo e lugar específicos. Ex: "Vou estudar finanças às 19h na mesa da cozinha"</li>
                        <li><strong>Torne Atraente:</strong> Associe o hábito com prazer. Ex: "Só ouço meu podcast favorito enquanto me exercito"</li>
                        <li><strong>Torne Fácil:</strong> Reduza a fricção. A regra dos 2 minutos: comece com versão de 2 minutos do hábito</li>
                        <li><strong>Torne Satisfatório:</strong> Recompense-se imediatamente. Use rastreamento visual para ver progresso</li>
                    </ul>
                </div>
                <div class="summary-section">
                    <h3>Aplicação Financeira</h3>
                    <p>Use estas leis para criar hábitos financeiros sólidos: automatize investimentos (torne fácil), associe revisão financeira com algo prazeroso (torne atraente), tenha local específico para finanças (torne óbvio), e celebre pequenas vitórias financeiras (torne satisfatório).</p>
                </div>
            `
        },
        3: {
            title: "Thinking, Fast and Slow",
            author: "Daniel Kahneman",
            category: "psicologia",
            content: `
                <div class="summary-section">
                    <h3>Por que ler este livro?</h3>
                    <p>Nobel de Economia Kahneman revela como nossa mente toma decisões - e como frequentemente erramos feio. Se você quer tomar melhores decisões financeiras e de vida, precisa entender esses vieses cognitivos.</p>
                </div>
                <div class="summary-section">
                    <h3>Os Dois Sistemas</h3>
                    <ul class="key-points">
                        <li><strong>Sistema 1 (Rápido):</strong> Intuitivo, automático, emocional. Usa atalhos mentais (heurísticas)</li>
                        <li><strong>Sistema 2 (Lento):</strong> Analítico, deliberativo, lógico. Exige esforço mental</li>
                    </ul>
                    <p>Problema: usamos o Sistema 1 para decisões que exigiriam Sistema 2, especialmente sob estresse ou cansaço.</p>
                </div>
                <div class="summary-section">
                    <h3>Vieses que Arruínam Finanças</h3>
                    <ul class="key-points">
                        <li><strong>Aversão à Perda:</strong> Sentimos perdas 2x mais que ganhos equivalentes. Isso nos faz vender ações na baixa e comprar na alta</li>
                        <li><strong>Efeito Ancoragem:</strong> Dependemos da primeira informação. Ex: preço inicial influencia quanto achamos justo pagar</li>
                        <li><strong>Excesso de Confiança:</strong> Superestimamos nosso conhecimento, especialmente em áreas que sabemos pouco</li>
                        <li><strong>Viés de Confirmação:</strong> Buscamos informações que confirmam nossas crenças e ignoramos as contrárias</li>
                    </ul>
                </div>
            `
        },
        4: {
            title: "O Investidor Inteligente",
            author: "Benjamin Graham",
            category: "investimentos",
            content: `
                <div class="summary-section">
                    <h3>Por que ler este livro?</h3>
                    <p>Warren Buffett diz que este é "o melhor livro sobre investimentos já escrito". Graham ensina a diferença entre investir e especular - conhecimento que pode evitar que você perca tudo no mercado.</p>
                </div>
                <div class="summary-section">
                    <h3>Conceitos Fundamentais</h3>
                    <ul class="key-points">
                        <li><strong>Mr. Market:</strong> Alegoria genial - o mercado é um parceiro emocional que oferece preços diferentes todo dia. Cabe a nós aceitar apenas as ofertas vantajosas</li>
                        <li><strong>Margem de Segurança:</strong> Compre ativos por significativamente menos que seu valor real. Esta é sua proteção contra erros</li>
                        <li><strong>Investidor vs. Especulador:</strong> Investidor analisa valor fundamental; especulador tenta prever preços</li>
                        <li><strong>Análise Fundamentalista:</strong> Foco no negócio real, não no preço da ação</li>
                    </ul>
                </div>
                <div class="summary-section">
                    <h3>Estratégias Práticas</h3>
                    <ul class="key-points">
                        <li>Estabeleça critérios rigorosos antes de investir</li>
                        <li>Aprenda a calcular valor intrínseco de empresas</li>
                        <li>Ignore o ruído diário do mercado - foque no longo prazo</li>
                        <li>Diversifique, mas mantenha concentração nas melhores ideias</li>
                        <li>Nunca compre algo que não entender completamente</li>
                    </ul>
                </div>
            `
        },
        5: {
            title: "Os Segredos da Mente Milionária",
            author: "T. Harv Eker",
            category: "financas",
            content: `
                <div class="summary-section">
                    <h3>Por que ler este livro?</h3>
                    <p>Se você quer mudar seus resultados financeiros, primeiro precisa mudar seu modelo mental sobre dinheiro. Eker mostra como pessoas ricas pensam diferente - e como você pode adotar essa mentalidade.</p>
                </div>
                <div class="summary-section">
                    <h3>Diferenças Fundamentais</h3>
                    <ul class="key-points">
                        <li>Ricos: "Eu crio minha vida" | Pobres: "A vida acontece comigo"</li>
                        <li>Ricos: jogam para vencer | Pobres: jogam para não perder</li>
                        <li>Ricos: comprometem-se a serem ricos | Pobres: querem ser ricos</li>
                        <li>Ricos: pensam grande | Pobres: pensam pequeno</li>
                        <li>Ricos: focam em oportunidades | Pobres: focam em obstáculos</li>
                    </ul>
                </div>
                <div class="summary-section">
                    <h3>Plano de Ação</h3>
                    <ul class="key-points">
                        <li>Identifique suas crenças limitantes sobre dinheiro</li>
                        <li>Adote declarações de riqueza específicas</li>
                        <li>Crie um "fundo de liberdade financeira" (10% da renda)</li>
                        <li>Estabeleça contas separadas para diferentes propósitos</li>
                        <li>Invista continuamente em educação financeira</li>
                    </ul>
                </div>
            `
        },
        6: {
            title: "Freakonomics",
            author: "Steven D. Levitt & Stephen J. Dubner",
            category: "economia psicologia",
            content: `
                <div class="summary-section">
                    <h3>Por que ler este livro?</h3>
                    <p>Este livro ensina a pensar como um economista - questionando o óbvio, buscando causas reais (não aparentes) e entendendo incentivos ocultos. É fundamental para tomar decisões mais inteligentes.</p>
                </div>
                <div class="summary-section">
                    <h3>Insights Transformadores</h3>
                    <ul class="key-points">
                        <li><strong>Incentivos são tudo:</strong> Entenda o que realmente motiva as pessoas - não apenas dinheiro, mas reconhecimento, moralidade, aprovação social</li>
                        <li><strong>Correlação ≠ Causalidade:</strong> Muitas conexões aparentes são ilusórias. Ex: notas altas correlacionam com tamanho de sapatos (ambos aumentam com idade)</li>
                        <li><strong>Especialistas usam informações privilegiadas:</strong> Esteja ciente quando está em desvantagem informacional</li>
                        <li><strong>Convenções sociais têm explicações econômicas:</strong> Por que drogas pagam mais que outras profissões? Risco cria barreiras à entrada</li>
                    </ul>
                </div>
                <div class="summary-section">
                    <h3>Aplicação Prática</h3>
                    <p>Use este pensamento para: negociar melhor (entendendo incentivos), identificar oportunidades (vendo o que outros não veem), evitar armadilhas (reconhecendo quando está sendo enganado) e resolver problemas complexos (buscando causas fundamentais).</p>
                </div>
            `
        },
        7: {
            title: "Pai Rico, Pai Pobre",
            author: "Robert Kiyosaki",
            category: "financas",
            content: `
                <div class="summary-section">
                    <h3>Por que ler este livro?</h3>
                    <p>Kiyosaki mostra por que a educação tradicional não ensina sobre dinheiro e como isso mantém as pessoas na "corrida dos ratos". Se você quer sair do ciclo trabalhar-pagar contas-trabalhar mais, este livro é essencial.</p>
                </div>
                <div class="summary-section">
                    <h3>Lições Principais</h3>
                    <ul class="key-points">
                        <li><strong>Ativo vs. Passivo:</strong> Ricos compram ativos (trazem dinheiro), pobres compram passivos (custam dinheiro), classe média compra passivos que pensam ser ativos (casa própria)</li>
                        <li><strong>Educação Financeira:</strong> A escola ensina a ser bom funcionário, não dono do negócio ou investidor</li>
                        <li><strong>Corrida dos Ratos:</strong> Trabalhar mais → ganhar mais → gastar mais → precisar trabalhar mais</li>
                        <li><strong>Quadrante do Fluxo de Caixa:</strong> E (empregado), A (autônomo), D (dono), I (investidor) - ricos focam em D e I</li>
                    </ul>
                </div>
                <div class="summary-section">
                    <h3>Mudança de Mentalidade</h3>
                    <p>Pare de dizer "não posso pagar" e comece a perguntar "como posso pagar?". Mude o foco de seu salário para seu patrimônio. Trabalhe para aprender, não apenas para ganhar. E o mais importante: faça o dinheiro trabalhar para você, não o contrário.</p>
                </div>
            `
        },
        8: {
            title: "As 48 Leis do Poder",
            author: "Robert Greene",
            category: "psicologia",
            content: `
                <div class="summary-section">
                    <h3>Por que ler este livro?</h3>
                    <p>Greene estuda 3.000 anos de história para extrair princípios atemporais sobre poder. Não se trata de manipulação maligna, mas de entender como o mundo realmente funciona para navegar por ele com sabedoria.</p>
                </div>
                <div class="summary-section">
                    <h3>Leis Mais Importantes</h3>
                    <ul class="key-points">
                        <li><strong>Lei 1: Nunca ofusque o brilho do superior</strong> - Faça superiores se sentirem confortáveis</li>
                        <li><strong>Lei 6: Chame atenção a todo custo</strong> - O que não é visto mal existe</li>
                        <li><strong>Lei 13: Ao pedir ajuda, apele ao interesse próprio</strong> - Nunca à bondade ou gratidão</li>
                        <li><strong>Lei 22: Use a tática de rendição</strong> - Quando mais fraco, renda-se para recuperar</li>
                        <li><strong>Lei 25: Recrie a si mesmo</strong> - Não aceite papéis impostos pela sociedade</li>
                        <li><strong>Lei 33: Descubra o calcanhar de Aquiles de cada um</strong> - Encontre a fraqueza de cada pessoa</li>
                    </ul>
                </div>
                <div class="summary-section">
                    <h3>Aplicação Ética</h3>
                    <p>Use estas leis para: proteger-se de pessoas manipuladoras, avançar em sua carreira de forma inteligente, construir relacionamentos mais sólidos e entender dinâmicas de poder em qualquer ambiente. O conhecimento do poder é como um faca - pode cortar comida ou pessoas. Escolha sabiamente.</p>
                </div>
            `
        }
    };

    // Elementos do DOM
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('i');
    const modal = document.getElementById('summaryModal');
    const closeModal = document.getElementById('closeModal');
    const modalTitle = document.getElementById('modalBookTitle');
    const modalAuthor = document.getElementById('modalBookAuthor');
    const modalContent = document.getElementById('modalBookContent');
    
    const categoryContainer = document.querySelector('.category-buttons');
    const bookCards = document.querySelectorAll('.book-card');
    const booksGrid = document.querySelector('.books-grid');

    // === Toggle do Tema ===
    if (localStorage.getItem('theme') === 'dark' || 
        (window.matchMedia('(prefers-color-scheme: dark)').matches && !localStorage.getItem('theme'))) {
        document.body.classList.add('dark-mode');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
        themeToggle.setAttribute('aria-label', 'Ativar modo claro');
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        
        if (document.body.classList.contains('dark-mode')) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
            localStorage.setItem('theme', 'dark');
            themeToggle.setAttribute('aria-label', 'Ativar modo claro');
        } else {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
            localStorage.setItem('theme', 'light');
            themeToggle.setAttribute('aria-label', 'Ativar modo escuro');
        }
    });

    // === Filtro de Categorias (com Delegação de Eventos) ===
    if (categoryContainer) {
        categoryContainer.addEventListener('click', (e) => {
            const button = e.target.closest('.category-btn');
            if (!button) return; // Sai se o clique não foi em um botão
    
            // Remove active de todos os botões
            categoryContainer.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
            // Adiciona active ao botão clicado
            button.classList.add('active');
            
            const category = button.getAttribute('data-category');
            
            // Filtra os livros
            bookCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category').includes(category)) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    // === Modal (com Acessibilidade e Delegação de Eventos) ===
    let lastFocusedElement;

    function openTheModal(bookId) {
        const book = books[bookId];
        if (!book) return;

        modalTitle.textContent = book.title;
        modalAuthor.textContent = book.author;
        modalContent.innerHTML = book.content;
        
        lastFocusedElement = document.activeElement; // Salva o foco atual
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        closeModal.focus(); // Move o foco para o botão de fechar
    }

    function closeTheModal() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
        if (lastFocusedElement) {
            lastFocusedElement.focus(); // Devolve o foco ao elemento original
        }
    }

    // Abrir modal (usando delegação de eventos)
    if (booksGrid) {
        booksGrid.addEventListener('click', (e) => {
            const button = e.target.closest('.view-summary');
            if (button) {
                const bookId = button.getAttribute('data-book');
                openTheModal(bookId);
            }
        });
    }

    // Fechar modal (botão X)
    closeModal.addEventListener('click', closeTheModal);

    // Fechar modal (clicando fora)
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeTheModal();
        }
    });

    // Fechar modal (tecla "Escape")
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeTheModal();
        }
    });

    // === Smooth Scroll ===
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start' // Rola para o início do elemento
                });
            }
        });
    });

    // === Animação de Contagem (com requestAnimationFrame) ===
    function animateCounter(element, target, duration = 2000) {
        const targetValue = parseInt(target, 10);
        if (isNaN(targetValue)) return;
        
        const suffix = element.textContent.includes('%') ? '%' : (element.textContent.includes('x') ? 'x' : '');
        let startTime = null;

        function step(timestamp) {
            if (!startTime) startTime = timestamp;
            const elapsedTime = timestamp - startTime;
            const progress = Math.min(elapsedTime / duration, 1);
            
            let currentValue = Math.floor(progress * targetValue);
            element.textContent = currentValue + suffix;

            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                element.textContent = targetValue + suffix; // Garante o valor final exato
            }
        }
        requestAnimationFrame(step);
    }

    // === Observador de Interseção (Animações de Contagem) ===
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumbers = entry.target.querySelectorAll('.stat-number');
                statNumbers.forEach(stat => {
                    const value = parseInt(stat.textContent);
                    if (!isNaN(value) && !stat.dataset.animated) { // Evita re-animar
                        stat.dataset.animated = "true";
                        animateCounter(stat, value);
                    }
                });
                // Não vamos parar de observar, caso a seção hero tenha outros elementos
                // observer.unobserve(entry.target); 
            }
        });
    }, { threshold: 0.5 });

    // Observar a seção hero para animar estatísticas
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        observer.observe(heroSection);
    }

    // === Observador de Interseção (Animações de Scroll "Fade-in") ===
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                scrollObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    // Observar elementos com a classe .animate-on-scroll
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => {
        scrollObserver.observe(el);
    });

    // === Inicialização do Swiper (Carrossel de Vídeos) ===
    const swiper = new Swiper('.video-carousel', {
        loop: true,
        slidesPerView: 1, // Começa com 1 slide em telas pequenas
        spaceBetween: 30,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            // 2 slides quando a tela for >= 768px
            768: {
                slidesPerView: 2,
                spaceBetween: 30
            },
            // 3 slides quando a tela for >= 1024px
            1024: {
                slidesPerView: 3,
                spaceBetween: 40
            }
        }
    });

});
// Dados das linguagens
const linguagens = [
    {
        nome: "Python",
        categoria: "data",
        cor: "python",
        descricao: "Python é uma linguagem versátil e poderosa, líder em Data Science, IA e automação. Sua sintaxe simples e bibliotecas robustas a tornam perfeita para iniciantes e experts.",
        popularidade: 98,
        salarioMedio: "R$ 6.500",
        vagas: 2345,
        frameworks: ["Django", "Flask", "FastAPI", "Pandas", "TensorFlow"],
        anoCriacao: 1991,
        paradigmas: ["Orientação a Objetos", "Funcional", "Imperativa"],
        empresas: ["Google", "Netflix", "Spotify"]
    },
    {
        nome: "JavaScript",
        categoria: "web",
        cor: "javascript",
        descricao: "JavaScript é a linguagem da web, essencial para desenvolvimento front-end e back-end. Com o Node.js, revolucionou o desenvolvimento full-stack.",
        popularidade: 97,
        salarioMedio: "R$ 6.000",
        vagas: 3120,
        frameworks: ["React", "Vue.js", "Angular", "Node.js", "Express"],
        anoCriacao: 1995,
        paradigmas: ["Orientação a Objetos", "Funcional", "Eventos"],
        empresas: ["Facebook", "Google", "Microsoft"]
    },
    {
        nome: "Java",
        categoria: "backend",
        cor: "java",
        descricao: "Java é a espinha dorsal de sistemas corporativos e desenvolvimento Android. Conhecida por sua estabilidade, portabilidade e enorme ecossistema.",
        popularidade: 92,
        salarioMedio: "R$ 7.000",
        vagas: 2890,
        frameworks: ["Spring Boot", "Hibernate", "JavaFX"],
        anoCriacao: 1995,
        paradigmas: ["Orientação a Objetos", "Concorrente"],
        empresas: ["Amazon", "Uber", "Airbnb"]
    },
    {
        nome: "TypeScript",
        categoria: "web",
        cor: "typescript",
        descricao: "TypeScript é JavaScript com tipos, trazendo robustez e escalabilidade para aplicações web. Essencial para grandes projetos e times.",
        popularidade: 94,
        salarioMedio: "R$ 7.200",
        vagas: 1870,
        frameworks: ["Angular", "React + TS", "Vue + TS", "NestJS"],
        anoCriacao: 2012,
        paradigmas: ["Orientação a Objetos", "Funcional", "Tipagem Estática"],
        empresas: ["Microsoft", "Asana", "Slack"]
    },
    {
        nome: "Go",
        categoria: "backend",
        cor: "go",
        descricao: "Go (Golang) é a linguagem do Google para sistemas escaláveis e concorrentes. Simples, rápida e eficiente, perfeita para microserviços.",
        popularidade: 85,
        salarioMedio: "R$ 8.500",
        vagas: 980,
        frameworks: ["Gin", "Echo", "Fiber", "Beego"],
        anoCriacao: 2009,
        paradigmas: ["Concorrente", "Estruturada", "Imperativa"],
        empresas: ["Google", "Uber", "Twitch"]
    },
    {
        nome: "Rust",
        categoria: "sistemas",
        cor: "rust",
        descricao: "Rust é a linguagem mais amada pelos desenvolvedores, combinando performance de C++ com segurança de memória. Ideal para sistemas críticos.",
        popularidade: 83,
        salarioMedio: "R$ 9.000",
        vagas: 450,
        frameworks: ["Rocket", "Actix", "Tokio"],
        anoCriacao: 2010,
        paradigmas: ["Concorrente", "Funcional", "Sistemas"],
        empresas: ["Mozilla", "Dropbox", "Figma"]
    },
    {
        nome: "Kotlin",
        categoria: "mobile",
        cor: "kotlin",
        descricao: "Kotlin é a linguagem oficial do Android, moderna e concisa. Totalmente interoperável com Java, mas muito mais expressiva.",
        popularidade: 88,
        salarioMedio: "R$ 7.800",
        vagas: 1250,
        frameworks: ["Ktor", "Anko", "Spring com Kotlin"],
        anoCriacao: 2011,
        paradigmas: ["Orientação a Objetos", "Funcional"],
        empresas: ["Google", "Pinterest", "Corda"]
    },
    {
        nome: "Swift",
        categoria: "mobile",
        cor: "swift",
        descricao: "Swift é a linguagem da Apple para iOS/macOS. Segura, rápida e moderna, revolucionou o desenvolvimento para o ecossistema Apple.",
        popularidade: 87,
        salarioMedio: "R$ 8.200",
        vagas: 890,
        frameworks: ["SwiftUI", "UIKit", "Vapor"],
        anoCriacao: 2014,
        paradigmas: ["Orientação a Protocolos", "Funcional"],
        empresas: ["Apple", "Uber", "Airbnb"]
    },
    {
        nome: "Ruby",
        categoria: "web",
        cor: "ruby",
        descricao: "Ruby é conhecida por sua elegância e produtividade. Com o Rails, revolucionou o desenvolvimento web com convenção sobre configuração.",
        popularidade: 82,
        salarioMedio: "R$ 6.800",
        vagas: 560,
        frameworks: ["Ruby on Rails", "Sinatra", "Hanami"],
        anoCriacao: 1995,
        paradigmas: ["Orientação a Objetos", "Funcional"],
        empresas: ["GitHub", "Shopify", "Airbnb"]
    },
    {
        nome: "PHP",
        categoria: "web",
        cor: "php",
        descricao: "PHP ainda é dominante no backend web, impulsionando WordPress, Facebook e milhões de sites. Moderno com PHP 8.",
        popularidade: 78,
        salarioMedio: "R$ 5.500",
        vagas: 2100,
        frameworks: ["Laravel", "Symfony", "CodeIgniter"],
        anoCriacao: 1995,
        paradigmas: ["Orientação a Objetos", "Imperativa"],
        empresas: ["Facebook", "Wikipedia", "Slack"]
    }
];

// Elementos do DOM
const linguagensContainer = document.getElementById('linguagensContainer');
const modal = document.getElementById('modal');
const filtroBotoes = document.querySelectorAll('.filtro-btn');

// Estatísticas
const totalLinguagensEl = document.getElementById('totalLinguagens');
const mediaSalarialEl = document.getElementById('mediaSalarial');
const vagasDisponiveisEl = document.getElementById('vagasDisponiveis');

// Função para criar cards
function criarCards(linguagensFiltradas) {
    linguagensContainer.innerHTML = '';
    
    linguagensFiltradas.forEach(linguagem => {
        const card = document.createElement('div');
        card.className = 'card';
        card.onclick = () => abrirModal(linguagem.nome);
        
        card.innerHTML = `
            <div class="card-header ${linguagem.cor}">
                <h3>${linguagem.nome}</h3>
                <span class="categoria-badge">${getCategoriaNome(linguagem.categoria)}</span>
            </div>
            <div class="card-body">
                <div class="info-item">
                    <span class="info-label">Popularidade</span>
                    <span class="info-value">${linguagem.popularidade}%</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Salário Médio</span>
                    <span class="info-value">${linguagem.salarioMedio}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Vagas</span>
                    <span class="info-value">${linguagem.vagas}</span>
                </div>
                <p class="descricao">${linguagem.descricao.substring(0, 100)}...</p>
                <div class="metricas">
                    <span class="metrica">${linguagem.frameworks[0]}</span>
                    <span class="metrica">${linguagem.frameworks[1]}</span>
                    <span class="metrica">+${linguagem.frameworks.length - 2}</span>
                </div>
                <button class="btn-ver-mais" onclick="event.stopPropagation(); abrirModal('${linguagem.nome}')">
                    Ver detalhes
                </button>
            </div>
        `;
        
        linguagensContainer.appendChild(card);
    });
}

// Função auxiliar para nome da categoria
function getCategoriaNome(categoria) {
    const categorias = {
        'web': 'Desenvolvimento Web',
        'mobile': 'Desenvolvimento Mobile',
        'backend': 'Backend',
        'data': 'Data Science',
        'sistemas': 'Sistemas'
    };
    return categorias[categoria] || categoria;
}

// Função para filtrar linguagens
function filtrarLinguagens(categoria) {
    if (categoria === 'todos') {
        return linguagens;
    }
    return linguagens.filter(ling => ling.categoria === categoria);
}

// Event listeners para filtros
filtroBotoes.forEach(botao => {
    botao.addEventListener('click', () => {
        // Remove classe ativo de todos
        filtroBotoes.forEach(btn => btn.classList.remove('ativo'));
        // Adiciona classe ativo ao clicado
        botao.classList.add('ativo');
        
        const categoria = botao.dataset.categoria;
        const linguagensFiltradas = filtrarLinguagens(categoria);
        criarCards(linguagensFiltradas);
        atualizarEstatisticas(linguagensFiltradas);
    });
});

// Função para abrir modal
function abrirModal(nomeLinguagem) {
    const linguagem = linguagens.find(ling => ling.nome === nomeLinguagem);
    
    if (!linguagem) return;
    
    document.getElementById('modalTitulo').textContent = linguagem.nome;
    document.getElementById('modalCategoria').textContent = getCategoriaNome(linguagem.categoria);
    
    const modalHeader = document.getElementById('modalHeader');
    modalHeader.className = `modal-header ${linguagem.cor}`;
    
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <div class="modal-info-grid">
            <div class="modal-info-item">
                <div class="modal-info-label">Popularidade</div>
                <div class="modal-info-value">${linguagem.popularidade}%</div>
            </div>
            <div class="modal-info-item">
                <div class="modal-info-label">Salário Médio</div>
                <div class="modal-info-value">${linguagem.salarioMedio}</div>
            </div>
            <div class="modal-info-item">
                <div class="modal-info-label">Vagas Disponíveis</div>
                <div class="modal-info-value">${linguagem.vagas}</div>
            </div>
            <div class="modal-info-item">
                <div class="modal-info-label">Ano de Criação</div>
                <div class="modal-info-value">${linguagem.anoCriacao}</div>
            </div>
        </div>
        
        <p class="modal-descricao">${linguagem.descricao}</p>
        
        <h3 style="margin: 1.5rem 0 1rem 0; color: #333;">📚 Frameworks Populares</h3>
        <ul class="modal-features">
            ${linguagem.frameworks.map(fw => `<li>${fw}</li>`).join('')}
        </ul>
        
        <h3 style="margin: 1.5rem 0 1rem 0; color: #333;">🔧 Paradigmas</h3>
        <ul class="modal-features">
            ${linguagem.paradigmas.map(p => `<li>${p}</li>`).join('')}
        </ul>
        
        <h3 style="margin: 1.5rem 0 1rem 0; color: #333;">🏢 Empresas que Utilizam</h3>
        <ul class="modal-features">
            ${linguagem.empresas.map(emp => `<li>${emp}</li>`).join('')}
        </ul>
    `;
    
    modal.style.display = 'block';
}

// Função para fechar modal
function fecharModal() {
    modal.style.display = 'none';
}

// Fechar modal ao clicar fora
window.onclick = function(event) {
    if (event.target === modal) {
        fecharModal();
    }
}

// Função para atualizar estatísticas
function atualizarEstatisticas(linguagensMostradas) {
    totalLinguagensEl.textContent = linguagensMostradas.length;
    
    // Calcular média salarial
    const salarios = linguagensMostradas.map(ling => 
        parseFloat(ling.salarioMedio.replace('R$ ', '').replace('.', ''))
    );
    const mediaSalarial = salarios.reduce((a, b) => a + b, 0) / salarios.length;
    mediaSalarialEl.textContent = `R$ ${mediaSalarial.toFixed(0)}`;
    
    // Total de vagas
    const totalVagas = linguagensMostradas.reduce((acc, ling) => acc + ling.vagas, 0);
    vagasDisponiveisEl.textContent = totalVagas.toLocaleString('pt-BR');
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    criarCards(linguagens);
    atualizarEstatisticas(linguagens);
});
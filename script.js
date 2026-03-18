// 1. Mapeamento de Elementos do DOM (Document Object Model)
// DICA PRO PROFESSOR: "Mapeei os elementos primeiro para evitar buscar o mesmo elemento várias vezes na árvore do DOM, melhorando a performance."
const btnActivate = document.getElementById('activate-btn');
const portalBg = document.getElementById('portal-bg');
const characterImg = document.getElementById('character-img');
const screenTitle = document.getElementById('screen-title');
const screenContent = document.getElementById('screen-content');

// 2. Função Assíncrona para consumir a API
// Usamos async/await por ser a forma mais moderna e limpa de lidar com Promises em JS.
async function fetchCharacter() {
    
    // --- ESTADO 1: CARREGAMENTO (LOADING) ---
    btnActivate.disabled = true;
    btnActivate.innerText = "Requisitando API...";
    
    characterImg.classList.add('hidden'); // Esconde imagem anterior
    portalBg.className = "portal-bg active"; // Liga o portal (verde)
    
    screenTitle.innerText = "Status: Realizando Fetch...";
    screenTitle.style.color = "#ffaa00"; // Amarelo
    screenContent.innerHTML = "<p>Aguardando resposta do servidor...</p>";

    try {
        // Gera ID aleatório (a API possui 826 personagens)
        const randomId = Math.floor(Math.random() * 826) + 1;
        
        // --- REQUISIÇÃO HTTP GET ---
        // Faz a chamada para o endpoint da API
        const response = await fetch(`https://rickandmortyapi.com/api/character/${randomId}`);
        
        // Verifica se o status HTTP é 200 (OK). Se não for, força um erro para ir pro catch.
        if (!response.ok) {
            throw new Error(`Erro de rede! Status: ${response.status}`);
        }
        
        // Converte o corpo da resposta para formato JSON (Objeto JavaScript)
        const data = await response.json();

        // --- ESTADO 2: SUCESSO (RESOLVED) ---
        renderCharacter(data);

    } catch (error) {
        // --- ESTADO 3: ERRO (REJECTED) ---
        // Esse bloco é ativado se o usuário estiver sem internet ou se a API cair.
        console.error("Falha na requisição:", error);
        showError();
    }
}

// 3. Função para desenhar os dados na tela
function renderCharacter(personagem) {
    // Atualiza a imagem com a URL vinda do JSON
    characterImg.src = personagem.image;

    // O evento 'onload' garante que o portal só revele a imagem DEPOIS que ela for baixada da internet
    characterImg.onload = () => {
        characterImg.classList.remove('hidden');
        
        // Restaura o botão
        btnActivate.disabled = false;
        btnActivate.innerText = "Buscar Outro Personagem";

        // Atualiza a tela com os dados
        screenTitle.innerText = "Status: 200 OK (Sucesso)";
        screenTitle.style.color = "#4CAF50"; // Verde
        
        // Tradução simples de status vitalícios usando Operador Ternário
        const statusPt = personagem.status === "Alive" ? "Vivo" : (personagem.status === "Dead" ? "Morto" : "Desconhecido");

        // DICA PRO PROFESSOR: "Usei Template Literals (crases) para interpolar as variáveis do objeto de forma mais limpa do que concatenação de strings."
        screenContent.innerHTML = `
            <p><strong>Nome:</strong> ${personagem.name}</p>
            <p><strong>Espécie:</strong> ${personagem.species}</p>
            <p><strong>Gênero:</strong> ${personagem.gender}</p>
            <p><strong>Origem:</strong> ${personagem.origin.name}</p>
            <p><strong>Status:</strong> ${statusPt}</p>
        `;
    };
}

// 4. Função para exibir o estado de Erro
function showError() {
    btnActivate.disabled = false;
    btnActivate.innerText = "Tentar Novamente";
    
    // Esconde imagem e deixa o portal vermelho via CSS
    characterImg.classList.add('hidden');
    portalBg.className = "portal-bg error"; 
    
    screenTitle.innerText = "Status: Falha na Conexão";
    screenTitle.style.color = "red";
    
    screenContent.innerHTML = `
        <p style="color: red;"><strong>Erro:</strong> Não foi possível acessar a API.</p>
        <p>Verifique o console (F12) para mais detalhes do erro.</p>
    `;
}

// 5. Adicionando o evento de clique ao botão
// DICA PRO PROFESSOR: "Preferi usar addEventListener em vez de colocar 'onclick' no HTML para manter o JavaScript separado da estrutura (princípio da separação de interesses)."
btnActivate.addEventListener('click', fetchCharacter);
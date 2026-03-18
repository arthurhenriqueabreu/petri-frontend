// 1. Mapeamento de Elementos do DOM
const btnActivate = document.getElementById('activate-btn');
const portalBg = document.getElementById('portal-bg');
const characterImg = document.getElementById('character-img');
const screenTitle = document.getElementById('screen-title');
const screenContent = document.getElementById('screen-content');

// 2. Função Assíncrona para consumir a API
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
        const response = await fetch(`https://rickandmortyapi.com/api/character/${randomId}`);
        
        // Verifica se o status HTTP é 200 (OK).
        if (!response.ok) {
            throw new Error(`Erro de rede! Status: ${response.status}`);
        }
        
        // Converte o corpo da resposta para formato JSON
        const data = await response.json();

        // --- ESTADO 2: SUCESSO (RESOLVED) ---
        renderCharacter(data);

    } catch (error) {
        // --- ESTADO 3: ERRO (REJECTED) ---
        console.error("Falha na requisição da API:", error);
        showError();
    }
}

// 3. Função para desenhar os dados na tela
function renderCharacter(personagem) {
    // Atualiza a imagem com a URL vinda do JSON
    characterImg.src = personagem.image;

    // EVENTO DE SUCESSO: A imagem terminou de carregar perfeitamente
    characterImg.onload = () => {
        characterImg.classList.remove('hidden');
        
        btnActivate.disabled = false;
        btnActivate.innerText = "Buscar Outro Personagem";

        screenTitle.innerText = "Status: 200 OK (Sucesso)";
        screenTitle.style.color = "#4CAF50"; // Verde
        
        const statusPt = personagem.status === "Alive" ? "Vivo" : (personagem.status === "Dead" ? "Morto" : "Desconhecido");

        screenContent.innerHTML = `
            <p><strong>Nome:</strong> ${personagem.name}</p>
            <p><strong>Espécie:</strong> ${personagem.species}</p>
            <p><strong>Gênero:</strong> ${personagem.gender}</p>
            <p><strong>Origem:</strong> ${personagem.origin.name}</p>
            <p><strong>Status:</strong> ${statusPt}</p>
        `;
    };

    // NOVO: EVENTO DE ERRO (A correção do ponto cego)
    // Se a API retornar os dados, mas o link da imagem estiver quebrado, isso impede o sistema de travar.
    characterImg.onerror = () => {
        console.error("Erro ao carregar o arquivo de imagem do personagem.");
        showError(); // Reutilizamos a função de erro para avisar o usuário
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
        <p style="color: red;"><strong>Erro Crítico:</strong> Não foi possível acessar os dados ou a imagem do multiverso.</p>
        <p>Verifique o console (F12) para mais detalhes do erro.</p>
    `;
}

// 5. Adicionando o evento de clique ao botão
btnActivate.addEventListener('click', fetchCharacter);

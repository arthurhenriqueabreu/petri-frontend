# 🌀 Portal Interdimensional - Consumo de API RESTful

Projeto acadêmico desenvolvido para demonstrar o consumo de uma API externa de forma assíncrona, manipulação dinâmica do DOM e estruturação de layout responsivo.

Este projeto utiliza a **Rick and Morty API** para simular um portal que invoca viajantes de diferentes dimensões, exibindo seus dados vitais e imagens em tempo real.

## 🎯 Objetivo Acadêmico
O objetivo principal deste sistema é aplicar na prática os conceitos de **Desenvolvimento Web Front-End**, com foco especial em:
- Requisições HTTP assíncronas via Javascript.
- Tratamento de promessas (Promises) e exceções.
- Separação de interesses (HTML estrutural, CSS visual, JS comportamental).
- Organização de layout utilizando CSS Flexbox.

## 🛠️ Tecnologias Utilizadas

- **HTML5:** Estruturação semântica utilizando tags como `<main>` e `<section>`.
- **CSS3:** - Layout construído com **Flexbox** para alinhamento responsivo.
  - Uso de variáveis nativas (`:root`) para padronização de cores.
  - Animações (`@keyframes`) e transições suaves de estado.
  - Manipulação de imagem via CSS (ex: `filter: hue-rotate` para mudança dinâmica de cor do portal em caso de erro, evitando o carregamento de múltiplas imagens).
- **JavaScript (ES6+):**
  - Consumo de API utilizando a **Fetch API**.
  - Funções assíncronas com **Async / Await**.
  - Tratamento de erros robusto com blocos **Try / Catch**.
  - Manipulação do DOM (Document Object Model) e Event Listeners.

## 🔗 API Utilizada
- **The Rick and Morty API**
- **Endpoint:** `GET https://rickandmortyapi.com/api/character/{id}`
- **Documentação Oficial:** [https://rickandmortyapi.com/](https://rickandmortyapi.com/)
- *Nota:* A API foi escolhida por sua estabilidade, retorno em JSON bem estruturado e por possuir suporte nativo a CORS (Cross-Origin Resource Sharing).

## 🚀 Como Executar o Projeto

1. Faça o clone deste repositório ou baixe os arquivos fonte (`index.html`, `style.css`, `script.js` e `portal.png`).
2. Certifique-se de que todos os arquivos estejam na mesma pasta.
3. Não é necessária a instalação de bibliotecas externas (Vanilla JS).
4. Abra o arquivo `index.html` diretamente em qualquer navegador web moderno (Google Chrome, Firefox, Edge) ou utilize uma extensão como o *Live Server* no VS Code.

## 🧠 Destaques Técnicos do Código (Para Avaliação)

- **Controle de Estado:** O sistema gerencia três estados principais durante a requisição:
  1. *Loading (Carregamento):* Desabilita o botão, exibe feedback visual na tela e ativa o portal.
  2. *Resolved (Sucesso):* Renderiza os dados vindos do JSON no DOM apenas após a imagem do personagem ser totalmente baixada (`onload`), evitando quebras de layout.
  3. *Rejected (Erro):* Captura falhas de rede ou erros 404 e exibe um estado de erro crítico para o usuário (mudando a cor do portal e da tela para vermelho).
- **Injeção Dinâmica:** O HTML é atualizado dinamicamente via `innerHTML` utilizando *Template Literals* para uma interpolação limpa dos dados do objeto.

## 👨‍💻 Autor
Desenvolvido por **[Seu Nome/Sobrenome aqui]** Estudante de Análise e Desenvolvimento de Sistemas.

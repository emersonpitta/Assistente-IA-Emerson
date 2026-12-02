const form = document.querySelector("#questionForm");
const input = document.querySelector("#questionInput");
const conversation = document.querySelector("#conversation");
const clearButton = document.querySelector("#clearButton");
const sendButton = document.querySelector(".send-button");

const welcomeMessage = `
  <article class="message assistant-message">
    <div class="avatar" aria-hidden="true">PR</div>
    <div class="message-content">
      <p>Olá! Posso ajudar com dúvidas sobre serviços municipais.</p>
      <p>Como ainda não temos conteúdo oficial configurado, não vou inventar respostas. Informe sua dúvida para que eu mostre claramente quando uma informação não estiver disponível.</p>
    </div>
  </article>
`;

function escapeHtml(value) {
  const element = document.createElement("div");
  element.textContent = value;
  return element.innerHTML;
}

function resizeInput() {
  input.style.height = "auto";
  input.style.height = `${Math.min(input.scrollHeight, 120)}px`;
}

function scrollToLatest() {
  conversation.scrollTop = conversation.scrollHeight;
}

function addUserMessage(message) {
  const article = document.createElement("article");
  article.className = "message user-message";
  article.innerHTML = `
    <div class="message-content">
      <p>${escapeHtml(message)}</p>
    </div>
  `;
  conversation.appendChild(article);
  scrollToLatest();
}

function addLoadingMessage() {
  const article = document.createElement("article");
  article.className = "message assistant-message loading-message";
  article.id = "loadingMessage";
  article.innerHTML = `
    <div class="avatar" aria-hidden="true">PR</div>
    <div class="message-content">
      <div class="dots" aria-label="Assistente está preparando uma resposta">
        <span></span><span></span><span></span>
      </div>
    </div>
  `;
  conversation.appendChild(article);
  scrollToLatest();
  return article;
}

function addAssistantMessage() {
  const article = document.createElement("article");
  article.className = "message assistant-message";
  article.innerHTML = `
    <div class="avatar" aria-hidden="true">PR</div>
    <div class="message-content">
      <p><strong>Não encontrei essa informação no conteúdo oficial disponível.</strong></p>
      <p>Nesta versão, município, serviços, fontes e canais ainda não foram configurados. Não posso confirmar horários, endereços, documentos ou próximos passos sem uma fonte oficial validada.</p>
    </div>
  `;
  conversation.appendChild(article);
  scrollToLatest();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const question = input.value.trim();

  if (!question) {
    input.focus();
    return;
  }

  addUserMessage(question);
  input.value = "";
  resizeInput();
  sendButton.disabled = true;
  input.disabled = true;

  const loading = addLoadingMessage();
  window.setTimeout(() => {
    loading.remove();
    addAssistantMessage();
    sendButton.disabled = false;
    input.disabled = false;
    input.focus();
  }, 650);
});

input.addEventListener("input", resizeInput);

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    form.requestSubmit();
  }
});

clearButton.addEventListener("click", () => {
  conversation.innerHTML = welcomeMessage;
  input.value = "";
  resizeInput();
  input.focus();
  scrollToLatest();
});

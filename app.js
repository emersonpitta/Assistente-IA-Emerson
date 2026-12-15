const form = document.querySelector("#questionForm");
const input = document.querySelector("#questionInput");
const conversation = document.querySelector("#conversation");
const clearButton = document.querySelector("#clearButton");
const sendButton = document.querySelector(".send-button");
const knowledge = window.mauesKnowledge;
const sourceStatus = document.querySelector("#sourceStatus");
const topicButtons = document.querySelectorAll(".topic-button");
let selectedTopic = null;
let responseTimer = null;

if (knowledge && sourceStatus) {
  sourceStatus.textContent = `Dados consultados no portal oficial da Prefeitura de Maués em ${knowledge.checkedOn}. Esta versão não está conectada em tempo real aos sistemas municipais.`;
}

const welcomeMessage = `
  <article class="message assistant-message">
    <div class="avatar" aria-hidden="true"></div>
    <div class="message-content">
      <p>Olá! Posso ajudar com algumas informações públicas da Prefeitura de Maués.</p>
      <p>Minha base é limitada às páginas oficiais consultadas. Se eu não encontrar a resposta, vou avisar em vez de inventar.</p>
    </div>
  </article>
`;

function normalizeText(value) {
  return value
    .toLocaleLowerCase("pt-BR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function escapeHtml(value) {
  const element = document.createElement("div");
  element.textContent = value;
  return element.innerHTML;
}

function resizeInput() {
  if (!input) return;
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
    <div class="avatar" aria-hidden="true"></div>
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

function findAnswer(question, topicId) {
  const normalizedQuestion = normalizeText(question);
  if (!knowledge || !Array.isArray(knowledge.entries)) {
    return null;
  }

  const entries = knowledge.entries;
  const topicEntry = topicId
    ? entries.find((entry) => entry.id === topicId)
    : null;

  const findMatchingEntry = (entry) => {
    let longestMatch = 0;
    entry.keywords.forEach((keyword) => {
      const normalizedKeyword = normalizeText(keyword);
      if (normalizedKeyword && normalizedQuestion.includes(normalizedKeyword)) {
        longestMatch = Math.max(longestMatch, normalizedKeyword.length);
      }
    });
    return longestMatch;
  };

  if (topicEntry) {
    const topicMatch = findMatchingEntry(topicEntry);
    if (topicMatch > 0) {
      return topicEntry;
    }
  }

  let bestEntry = null;
  let bestScore = 0;

  entries.forEach((entry) => {
    const score = findMatchingEntry(entry);
    if (score > bestScore) {
      bestEntry = entry;
      bestScore = score;
    }
  });

  return bestEntry;
}

function addAssistantMessage(entry) {
  const article = document.createElement("article");
  article.className = "message assistant-message";
  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.setAttribute("aria-hidden", "true");

  const content = document.createElement("div");
  content.className = "message-content";

  const paragraphs = entry
    ? entry.answer
    : [
        "Não encontrei essa informação nas páginas oficiais consultadas.",
        "A base contém apenas alguns serviços e contatos de Maués e não está conectada ao banco de dados da Prefeitura. Consulte o portal oficial ou envie outra pergunta mais específica."
      ];

  paragraphs.forEach((text, index) => {
    const paragraph = document.createElement("p");
    if (index === 0 && !entry) {
      const strong = document.createElement("strong");
      strong.textContent = text;
      paragraph.appendChild(strong);
    } else {
      paragraph.textContent = text;
    }
    content.appendChild(paragraph);
  });

  const sources = entry
    ? entry.sources
    : [{ label: "Portal oficial da Prefeitura de Maués", url: "https://www.maues.am.gov.br/" }];

  const sourceParagraph = document.createElement("p");
  sourceParagraph.className = "message-sources";
  sourceParagraph.append("Fonte: ");
  sources.forEach((source, index) => {
    if (index > 0) {
      sourceParagraph.append(" · ");
    }
    const link = document.createElement("a");
    link.href = source.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = source.label;
    sourceParagraph.appendChild(link);
  });
  content.appendChild(sourceParagraph);

  article.append(avatar, content);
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
  responseTimer = window.setTimeout(() => {
    responseTimer = null;
    loading.remove();
    addAssistantMessage(findAnswer(question, selectedTopic));
    selectedTopic = null;
    topicButtons.forEach((button) => button.setAttribute("aria-pressed", "false"));
    sendButton.disabled = false;
    input.disabled = false;
    input.focus();
  }, 650);
});

topicButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const isAlreadySelected = selectedTopic === button.dataset.entry;
    selectedTopic = isAlreadySelected ? null : button.dataset.entry;
    topicButtons.forEach((topicButton) => {
      topicButton.setAttribute(
        "aria-pressed",
        String(!isAlreadySelected && topicButton === button)
      );
    });
    if (isAlreadySelected) {
      input.value = "";
    } else {
      input.value = `${button.dataset.label}: `;
    }
    resizeInput();
    input.focus();
  });
});

input.addEventListener("input", resizeInput);

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    form.requestSubmit();
  }
});

clearButton.addEventListener("click", () => {
  if (responseTimer !== null) {
    window.clearTimeout(responseTimer);
    responseTimer = null;
  }
  const loadingMessage = document.querySelector("#loadingMessage");
  if (loadingMessage) {
    loadingMessage.remove();
  }
  sendButton.disabled = false;
  input.disabled = false;
  conversation.innerHTML = welcomeMessage;
  input.value = "";
  selectedTopic = null;
  topicButtons.forEach((button) => button.setAttribute("aria-pressed", "false"));
  resizeInput();
  input.focus();
  scrollToLatest();
});

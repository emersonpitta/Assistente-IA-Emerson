# A Prefeitura te responde!

Interface conversacional estática criada como projeto acadêmico para orientar moradores e servidores de Maués/AM sobre serviços municipais.

**Aluno:** Emerson
**Tipo:** assistente conversacional
**Status:** protótipo funcional para demonstração
**Base de conteúdo:** 26 entradas locais em português

## Visão geral

O **A Prefeitura te responde!** permite pesquisar informações cadastradas sobre a Prefeitura de Maués por meio de uma conversa simples ou da seleção de secretarias e órgãos.

O assistente:

- responde somente com o conteúdo cadastrado na base local;
- apresenta links para as fontes oficiais consultadas;
- informa claramente quando não encontra uma resposta;
- não registra solicitações, protocolos ou agendamentos;
- não solicita nem armazena dados pessoais;
- não usa um modelo de IA ou API de conversa;
- não possui acesso em tempo real aos sistemas da Prefeitura.

## Funcionalidades

- Interface responsiva para celular, tablet e computador.
- Pesquisa por texto com normalização de acentos e diferenças de maiúsculas/minúsculas.
- Seleção rápida de secretarias, órgãos e serviços.
- Respostas com referências oficiais.
- Aviso de ausência de informação sem completar lacunas por suposição.
- Proteção contra interpretação de HTML digitado pelo usuário.
- Histórico mantido apenas durante a sessão aberta no navegador.
- Limite de 500 caracteres no campo de pergunta.
- Envio com `Enter` e quebra de linha com `Shift+Enter`.
- Controle para limpar a conversa e reiniciar os temas.

## Tecnologias

- HTML5
- CSS3
- JavaScript no navegador
- Arquivo JavaScript local com a base de conhecimento
- Execução por servidor HTTP estático opcional

Não há backend, banco de dados, autenticação, Azure Functions ou API de chat nesta versão.

## Como executar

### Opção recomendada

Na raiz do projeto, execute:

```powershell
python -m http.server 5500
```

Depois, abra:

```text
http://localhost:5500
```

### Opção direta

Abra o arquivo `index.html` diretamente em um navegador moderno. Para uma experiência mais previsível, a execução por servidor local é recomendada.

## Estrutura do projeto

```text
.
├── index.html        # Interface e composição da página
├── styles.css        # Estilos e responsividade
├── app.js            # Conversa, busca por palavras-chave e controles
├── maues-data.js     # Base local de respostas e fontes
├── assets/           # Imagens usadas pela interface
├── docs/             # Requisitos, persona e documentação do projeto
├── testes.md         # Plano e registros de testes
└── README.md
```

## Base de conhecimento

As respostas estão cadastradas em `maues-data.js`. Cada entrada contém:

- identificador;
- palavras-chave;
- texto da resposta;
- fontes oficiais relacionadas.

A base registra a data da última consulta no campo `checkedOn`. Na versão atual, a consulta foi registrada em `11/12/2026`.

Os dados foram coletados em páginas públicas da Prefeitura de Maués, mas ainda precisam ser validados pelo responsável municipal antes de uso oficial. Páginas incompletas ou divergentes são tratadas com cautela, e o assistente informa os limites da informação quando necessário.

Algumas páginas de secretarias possuem divergências entre o conteúdo exibido e o endereço da URL no portal. Nesse caso, a resposta deve indicar a inconsistência em vez de assumir um órgão ou contato inexistente.

## Segurança e privacidade

- As perguntas são processadas localmente no navegador.
- Não há chamada para uma API de conversa nem envio das perguntas a um servidor.
- O histórico não é persistido em banco de dados ou armazenamento permanente.
- Não informe CPF, CNPJ, senha, endereço completo, documentos ou números de protocolo.
- Links de fontes abrem em nova aba e não enviam a pergunta ao site externo.
- O brasão exibido pela interface pode ser carregado de uma página pública da Prefeitura.

## Limitações

Esta versão não:

- consulta pagamentos, cadastros ou protocolos;
- realiza agendamentos;
- autentica usuários;
- integra com sistemas internos da Prefeitura;
- atualiza automaticamente o conteúdo municipal;
- confirma informações que não estejam cadastradas na base;
- substitui os canais oficiais ou o atendimento presencial.

Quando não encontra correspondência, o assistente informa a falta da informação e orienta a consulta ao portal oficial ou a outra fonte cadastrada.

## Testes

O roteiro de validação está em `testes.md`.

Os casos cobrem:

- 21 perguntas conversacionais;
- normalização de texto;
- envio por botão e teclado;
- botão de limpar conversa;
- limites do campo de entrada;
- proteção contra HTML;
- fontes externas;
- acessibilidade;
- responsividade;
- privacidade e ausência de chamadas a API.

Critério principal do projeto:

- pelo menos 20 perguntas testadas;
- pelo menos 90% de respostas válidas, corretas e claras;
- ausência explícita de respostas para informações não cadastradas;
- nenhuma solicitação de dados pessoais.

## Atualização da base

Para manter o conteúdo confiável:

1. Identifique a página ou documento oficial da Prefeitura.
2. Confirme o texto com o responsável municipal.
3. Atualize a entrada correspondente em `maues-data.js`.
4. Atualize `checkedOn` com a data da nova consulta.
5. Inclua a fonte oficial com rótulo claro e URL.
6. Execute os casos de teste relevantes em `testes.md`.
7. Registre novas perguntas não encontradas antes de criar novas entradas.

Não adicione informações não verificadas, mesmo que pareçam úteis ou comuns.

## Documentação

- `docs/01-problema.md`: problema, público e objetivo.
- `docs/02-Requisitos.md`: requisitos, prioridades e critérios de sucesso.
- `docs/03-Persona.md`: identidade, comportamento e estilo de resposta.
- `docs/04-fluxos.md`: intents, fluxos e tratamento de falhas.
- `docs/06-tecnologias.md`: integração atual e plano técnico futuro.
- `docs/07.interaçoes.md`: integrações, segurança e plano de contingência.
- `testes.md`: plano de validação e melhorias.

## Próximos passos

- validar oficialmente o conteúdo municipal;
- concluir os testes pendentes de acessibilidade e larguras intermediárias;
- ampliar as perguntas reais cadastradas;
- definir um processo formal de revisão e atualização das fontes;
- avaliar uma integração futura somente após confirmação técnica e municipal.

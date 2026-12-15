# Assistente Municipal — MVP de informações e orientações

**Status**: Planning
**Created**: 2026-12-01
**Mode**: Guided

## 1. Project Overview

- **Objetivo**: oferecer um MVP em português que responda dúvidas e oriente a população sobre serviços municipais.
- **Público-alvo**: pessoas que procuram informações sobre serviços municipais; município e perfis prioritários ainda não definidos.
- **Canal proposto**: site responsivo, como assunção provisória e editável, sujeita à aprovação.
- **Limite explícito do MVP**: não registrar, criar nem acompanhar protocolos.
- **Idioma**: português.

## 2. Requirements Summary

- O escopo funcional confirmado é responder dúvidas e orientar sobre serviços municipais.
- Não presumir cidade, serviços prioritários, horários, regras, endereços, fontes ou fatos locais.
- A base de conhecimento será formada exclusivamente por conteúdo oficial que será fornecido e validado pelo responsável municipal.
- Quando a base não contiver a resposta, o assistente deve informar claramente que não encontrou informação oficial disponível e orientar a pessoa a procurar canais oficiais somente quando esses canais tiverem sido fornecidos.
- Nunca fabricar ou inferir telefone, URL, endereço, órgão, fonte oficial ou instrução municipal.
- Interface conversacional responsiva e acessível; qualquer histórico de conversa é apenas da sessão e não é requisito de persistência no MVP.
- Não há requisito para contas de usuário.
- **Assunções técnicas ainda não aprovadas**: React/TypeScript para a interface, API em TypeScript com Azure Functions e Blob Storage mais Azure AI Search para conteúdo/busca. São opções de planejamento, não escolhas confirmadas.

## 3. Architecture

- **Frontend**: site responsivo em português, provisoriamente planejado com React e TypeScript. Exibe conversa, estados de carregamento/erro e uma resposta de ausência de informação.
- **Backend**: API proposta para receber a pergunta, consultar somente o corpus oficial fornecido e retornar resposta com referência ao material de origem quando disponível. Azure Functions e TypeScript são sugestões não confirmadas.
- **Conhecimento e recuperação**: pipeline futuro de ingestão de conteúdo oficial fornecido, com validação editorial antes de publicação; Azure Blob Storage e Azure AI Search são opções provisórias. Não indexar conteúdo não verificado nem criar exemplos que pareçam fatos municipais.
- **Fluxo sem resposta**: retornar aviso explícito de informação indisponível. Só mostrar encaminhamento para contato/canal quando o respectivo dado oficial existir no conteúdo aprovado; caso contrário, não inventar um contato alternativo.
- **Privacidade**: não solicitar dados pessoais nem aceitar números de protocolo no MVP; minimizar retenção e não persistir conversas por padrão.

## 4. Data Stores

- **Blob Storage (proposta)**: possível armazenamento do corpus de documentos oficiais fornecidos e, caso Azure Functions seja escolhida, do armazenamento associado exigido pelo serviço. A decisão de serviço e configuração permanece pendente.
- **Azure AI Search (proposta)**: opção de indexação e recuperação semântica do corpus fornecido. Confirmar adequação, custo, implantação e governança antes de adotar.
- **Sem banco de dados de usuários ou protocolos**: fora do escopo confirmado. O MVP não cria nem acompanha protocolos.
- A arquitetura final de armazenamento depende da escolha técnica e da forma como os conteúdos oficiais serão entregues.

## 5. API Design

- **Endpoint proposto**: `POST /api/chat` para enviar pergunta e receber orientação. Contrato e hospedagem são propostas para validação, não confirmação técnica.
- **Entrada mínima**: pergunta em texto; não pedir nome, documento pessoal, endereço ou número de protocolo.
- **Resposta**: texto em português, referências somente a conteúdo oficial fornecido quando disponíveis e indicador explícito quando não houver informação suficiente.
- **Limites**: não submeter, criar ou consultar protocolos; não deduzir cidade ou prioridade; não responder fatos locais fora da base aprovada; não fabricar citações, URLs ou contatos.
- **Falha/ausência**: mensagem clara de que a informação não está disponível na base oficial fornecida. Encaminhamento só pode incluir canal oficial já fornecido e validado.
- **Autenticação**: não prevista para o uso público do MVP; escolha inferida e revisável.

## 6. Design System & UI

- **Component Library**: Fluent UI v9 (proposta para React; confirmar ou substituir se a stack mudar).
- **Idioma e tom**: português claro, acolhedor, objetivo e sem jargão; não simular conhecimento local.
- **Responsividade**: experiência de conversa utilizável em celular, tablet e desktop; controles acessíveis por teclado e leitores de tela.
- **Tela principal**: cabeçalho neutro “Assistente de serviços municipais”; área de conversa; campo para pergunta; aviso de que as respostas usam apenas conteúdo oficial fornecido.
- **Estado sem conteúdo**: informar que o município e o conteúdo oficial ainda precisam ser fornecidos; não exibir exemplos de serviços ou contatos inventados.
- **Estado sem resposta**: “Não encontrei essa informação no conteúdo oficial disponível.” Se nenhum canal oficial validado estiver cadastrado, não apresentar contato fictício.
- **Protótipo**: página de pré-visualização estática, sem backend, sem funcionalidade de envio e sem conteúdo municipal real.

## 7. Delivery Plan & Open Decisions

- **Etapa 1 — validar este plano**: confirmar o escopo e se o site responsivo é um canal adequado como assunção provisória.
- **Etapa 2 — fornecer insumos oficiais**: município, prioridades de serviços, documentos/fontes oficiais aprovados e canais oficiais que podem ser divulgados. Permanecem em branco até serem fornecidos.
- **Etapa 3 — decidir tecnologia**: confirmar ou alterar React/TypeScript, Azure Functions, Blob Storage e Azure AI Search; nenhuma dessas escolhas técnicas está aprovada neste rascunho.
- **Etapa 4 — após aprovação explícita**: iniciar scaffold e implementação em etapa separada; não faz parte deste rascunho.
- **Critério de aceite do MVP**: respostas restritas ao conteúdo oficial fornecido; ausência de resposta transparente; nenhum protocolo criado ou acompanhado; nenhuma cidade, prioridade, fonte ou contato inventado; interface em português responsiva.
- **Status da proposta**: aguardando aprovação explícita ou ajustes da usuária.

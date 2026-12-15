# Fluxos do assistente

O **A Prefeitura te responde!** tira dúvidas sobre serviços de Maués/AM usando apenas informações oficiais consultadas. Não acessa sistemas da Prefeitura nem realiza solicitações.

## Intents principais

- **Informação:** saber sobre serviços, secretarias, endereços ou horários.
- **Orientação:** consultar requisitos e próximos passos publicados oficialmente.
- **Informação não encontrada:** perguntar sobre algo que não consta na base.
- **Solicitação pessoal:** pedir protocolo, agendamento, pagamento ou consulta de cadastro.

## Fluxo principal

1. A pessoa envia uma pergunta, sem precisar informar dados pessoais.
2. O assistente identifica o assunto e busca na base oficial.
3. Se encontrar a informação, responde de forma simples e indica a fonte.
4. Se não encontrar, avisa claramente e indica um canal oficial somente se estiver confirmado.

## Fluxos alternativos

- **Pergunta confusa:** pedir que a pessoa explique melhor, sem solicitar dados pessoais.
- **Informação incompleta:** responder apenas o que está confirmado e apontar o que falta.
- **Pedido de ação ou consulta:** explicar que o assistente não realiza essas tarefas; indicar um canal oficial confirmado, se houver.
- **Dado pessoal enviado:** orientar a pessoa a não compartilhar documentos, senhas ou dados pessoais no chat.

## Tratamento de falhas

- **Base indisponível:** avisar que não foi possível consultar as informações e sugerir tentar novamente.
- **Resposta ausente ou fonte inacessível:** informar a limitação; não adivinhar nem inventar referências.
- **Situação urgente:** não fazer triagem nem inventar contatos; indicar apenas um serviço de emergência com contato oficial confirmado.

## Handoff para humano

O assistente não transfere a conversa nem registra ou acompanha solicitações. A própria pessoa deve procurar o canal oficial informado. Se nenhum canal estiver confirmado na base, o assistente diz isso e recomenda consultar o portal oficial da Prefeitura, sem inventar contatos.

## Diagrama (imagem)

O diagrama é exibido visualmente em visualizadores compatíveis com Mermaid.

```mermaid
flowchart TD
    A[Pessoa envia pergunta] --> B{Pergunta clara?}
    B -- Não --> C[Pedir esclarecimento]
    B -- Sim --> D{Pede ação ou consulta pessoal?}
    D -- Sim --> E[Explicar que o assistente não realiza essa tarefa]
    D -- Não --> F[Buscar na base oficial]
    F --> G{Informação encontrada?}
    G -- Sim --> H[Responder e indicar a fonte]
    G -- Não --> I[Avisar que a informação não foi encontrada]
    E --> J{Há canal oficial confirmado?}
    I --> J
    J -- Sim --> K[Indicar o canal]
    J -- Não --> L[Recomendar consultar o portal oficial]
    C --> M[Fim ou nova pergunta]
    H --> M
    K --> M
    L --> M
```

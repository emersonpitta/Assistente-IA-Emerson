# Tecnologia do assistente

## Abordagem escolhida

O protótipo atual é um chatbot web baseado em regras e em uma base local de conteúdo curado. Ao receber uma pergunta, o navegador normaliza o texto e procura palavras-chave associadas a uma entrada da base. Quando encontra correspondência, exibe uma resposta previamente escrita e suas fontes; quando não encontra, informa essa limitação.

Essa abordagem permite demonstrar o fluxo sem integrar sistemas municipais, enviar perguntas a serviços externos ou depender de um modelo de inteligência artificial. A base atual contém informações públicas consultadas em páginas da Prefeitura de Maués/AM, mas ainda precisa de validação pelo responsável municipal antes de ser considerada oficial.

## Plataforma e modelo

- **Plataforma atual:** aplicação web estática em HTML, CSS e JavaScript, executada no navegador. O protótipo pode ser aberto localmente; não há API ou banco de dados.
- **Modelo de IA:** nenhum. As respostas são textos cadastrados, selecionados por correspondência de palavras-chave; o assistente não interpreta livremente nem gera respostas com um modelo generativo.
- **Dados:** arquivo JavaScript local com perguntas-chave, respostas e links para as fontes. A aplicação não consulta dados em tempo real nem sistemas internos da Prefeitura.
- **Evolução possível:** se a busca por palavras-chave se mostrar insuficiente, avaliar uma API com recuperação de trechos de uma base oficial validada (RAG). Um modelo generativo só deverá ser considerado com fontes verificáveis, resposta restrita ao conteúdo recuperado e tratamento explícito de ausência de informação. Essa evolução ainda não foi aprovada.

## Comparação das opções

| Opção | Vantagens | Limitações | Adequação ao protótipo |
|---|---|---|---|
| Regras e palavras-chave, com respostas predefinidas | Simples, previsível, barato e fácil de auditar; não envia perguntas a um modelo externo | Não entende bem paráfrases, erros de digitação ou perguntas ambíguas; exige manutenção manual | Escolhida para a demonstração atual |
| Modelo generativo sem recuperação de fontes | Conversa flexível e compreensão de linguagem natural | Pode inventar ou desatualizar informações; difícil garantir respostas municipais confiáveis | Não recomendada para responder sobre serviços públicos |
| Modelo generativo com recuperação de conteúdo oficial (RAG) | Lida melhor com variações de linguagem e pode apresentar referências ao conteúdo consultado | Exige API, indexação, monitoramento, validação editorial e controles contra respostas sem suporte | Alternativa futura, sujeita a análise e aprovação |

## Justificativa

O escopo atual é responder dúvidas informativas, sem criar ou consultar protocolos e sem acessar sistemas da Prefeitura. Por isso, respostas predefinidas e rastreáveis são mais adequadas para validar a experiência inicial do que um modelo generativo: cada resposta pode ser revisada junto da fonte e a aplicação pode declarar quando não encontra correspondência.

Essa escolha não significa que a cobertura seja completa. A busca depende das palavras-chave cadastradas, e os dados disponíveis ainda requerem validação e atualização periódica. O protótipo não deve ser apresentado como canal oficial nem como fonte em tempo real.

## Canais previstos

- **Demonstração atual:** página web executada localmente em navegador.
- **Canal previsto para o MVP:** site responsivo, como proposta ainda sujeita à aprovação. Deve funcionar em celular, tablet e computador.
- **Outros canais:** WhatsApp, redes sociais ou integração com atendimento municipal não estão implementados nem aprovados. Qualquer inclusão exigirá avaliar privacidade, segurança, moderação e manutenção.

## Riscos e como reduzir

| Risco | Como reduzir |
|---|---|
| Informação desatualizada ou ainda não validada | Exigir revisão do responsável municipal antes da publicação, registrar a data de consulta e estabelecer revisões periódicas. |
| Pergunta escrita de forma diferente das palavras-chave cadastradas | Informar quando não houver correspondência, testar paráfrases e ampliar cuidadosamente as palavras-chave com base em perguntas de teste. |
| Correspondência incorreta ou resposta fora de contexto | Responder apenas com conteúdo associado a uma entrada revisada; permitir que a pessoa reformule a pergunta e testar perguntas ambíguas. |
| Fonte incompleta, indisponível ou incompatível com a resposta | Vincular cada resposta às fontes consultadas, conferir os links e omitir detalhes que a fonte não confirme. |
| Compartilhamento de dados pessoais no chat | Não solicitar dados pessoais, evitar persistência de conversas e orientar a pessoa a não enviar documentos, senhas ou números de protocolo. |
| Uso do protótipo como se estivesse conectado à Prefeitura | Identificar claramente que a versão é demonstrativa, limitada e não conectada em tempo real aos sistemas municipais. |
| Mudança futura para um modelo generativo produzir informação sem suporte | Só adotar após validação; fornecer apenas trechos oficiais recuperados, exigir referências e responder que não encontrou a informação quando não houver evidência suficiente. |

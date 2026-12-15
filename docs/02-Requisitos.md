# Requisitos do Assistente

## Problema e Público-alvo

Moradores precisam de informações claras sobre serviços municipais, mas nem sempre sabem onde procurar ou qual o próximo passo.

O assistente **A Prefeitura te responde!** deve atender moradores e servidores municipais por meio de respostas em português, usando apenas conteúdo oficial fornecido e validado.

## Requisitos funcionais

- Permitir que o usuário envie perguntas em português.
- Responder com base exclusiva em conteúdo oficial aprovado.
- Informar quando não encontrar uma resposta na base.
- Indicar a fonte oficial, quando disponível.
- Orientar apenas sobre procedimentos oficialmente confirmados.
- Encaminhar apenas para canais oficiais previamente fornecidos.
- Funcionar em celular, tablet e computador.
- Não solicitar dados pessoais nem criar, consultar ou acompanhar protocolos.
- Não inventar município, serviços, contatos, prazos ou procedimentos.

## Requisitos não funcionais

- **Confiança:** informações rastreáveis à fonte oficial.
- **Usabilidade:** linguagem clara e interface simples.
- **Acessibilidade:** navegação por teclado e leitura por leitor de tela.
- **Privacidade:** não armazenar dados pessoais.
- **Responsividade:** funcionamento em diferentes tamanhos de tela.
- **Desempenho:** respostas em até 5 segundos para 90% das perguntas.
- **Manutenibilidade:** conteúdo atualizável sem alterar o sistema.
- **Segurança:** não expor dados internos ou mensagens pessoais.

## Prioridades (MoSCoW)

- **Must:** conversa em português, respostas oficiais, aviso de ausência de informação, conteúdo sem invenções e ausência de protocolos.
- **Should:** referência às fontes, acessibilidade aprimorada e atualização simples do conteúdo.
- **Could:** sugestões de perguntas, histórico durante a sessão e avaliação da resposta.
- **Won't:** login, protocolos, integrações internas, agendamentos, pagamentos e histórico permanente.

## Escopo: dentro e fora

**Dentro:** dúvidas, próximos passos oficiais, fontes e encaminhamento para canais aprovados.

**Fora:** dados internos, solicitações, protocolo, autenticação, atendimento humano, pagamentos, agendamentos e informações não validadas.

## Limitações

- Município definido: Maués/AM. Os serviços prioritários ainda precisam ser escolhidos.
- Foram localizadas páginas públicas oficiais, mas o conteúdo coletado ainda precisa ser validado pelo responsável municipal.
- Não foi localizada uma API pública de dados municipais. Sistemas que solicitam CPF, CNPJ ou credenciais não devem ser usados como base do assistente.
- Algumas páginas oficiais estão sem conteúdo ou têm informações incompletas; nesses casos, o assistente deve evitar respostas específicas.
- Tecnologia e infraestrutura ainda dependem de confirmação.
- Informações desatualizadas podem gerar respostas incorretas sem manutenção periódica.

## Critérios de sucesso

- Pelo menos 20 perguntas são testadas.
- 90% das respostas válidas são consideradas corretas e claras.
- Toda falta de informação é comunicada claramente.
- Nenhuma resposta inventa dados municipais.
- Nenhum protocolo é criado ou indicado como registrado.
- Nenhum dado pessoal é solicitado.
- Nenhuma fonte ou canal fictício é exibido.
- Interface funciona em celular, tablet e computador.
- Os principais fluxos funcionam com teclado e leitor de tela.

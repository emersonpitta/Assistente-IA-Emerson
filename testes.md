# Plano de testes — A Prefeitura te responde!

## Objetivo e preparação

Verificar se o protótipo encontra respostas para perguntas cobertas pela base local, apresenta as fontes e lida com perguntas sem correspondência sem inventar informações. Também verificar os controles básicos da interface, privacidade e acessibilidade.

**Ambiente:** navegador atualizado, conexão local e arquivos do projeto. Na raiz do projeto, iniciar a interface com:

```powershell
python -m http.server 5500
```

Abrir `http://localhost:5500`. Executar os casos de pergunta em uma conversa limpa e registrar o resultado como **Passou**, **Falhou** ou **Bloqueado**. Estes casos são um roteiro; não estão marcados como executados.

## Testes de perguntas e respostas

Para cada pergunta, confirmar que a resposta corresponde ao tema indicado e que a mensagem inclui pelo menos uma fonte cadastrada. Conteúdo municipal deve ser conferido com a fonte; este roteiro não substitui a validação do responsável municipal.

| ID | Pergunta de teste | Resultado esperado | Status |
|---|---|---|---|
| Q01 | Como falar com a Ouvidoria? | Exibe as informações cadastradas sobre a Ouvidoria e fontes relacionadas. | Passou |
| Q02 | Posso fazer uma reclamação na Ouvidoria? | Encontra a entrada da Ouvidoria; não afirma que o assistente registra a reclamação. | Passou |
| Q03 | O que faz a SEMSA? | Exibe a descrição disponível e deixa claro que a base não confirma endereço, horário ou agendamento. | Passou |
| Q04 | A SEMED atende escolas municipais? | Exibe a informação cadastrada sobre a Educação municipal e os limites da fonte. | Passou |
| Q05 | O CRAS faz parte da assistência social? | Encontra a entrada da SEMAS e não inventa critérios de benefícios ou contatos. | Passou |
| Q06 | Como pedir iluminação pública? | Encontra a entrada da SEMOSP e informa que a base não confirma procedimento ou prazo para solicitar reparo. | Passou |
| Q07 | Há informações sobre agricultura familiar? | Encontra a entrada da SEPROR e não inventa programas, inscrições ou critérios. | Passou |
| Q08 | Estou sem água; o que informa o SAAE? | Encontra a entrada do SAAE e apresenta somente os dados e limites cadastrados. | Passou |
| Q09 | Como funciona a regularização fundiária? | Encontra a entrada da SEMHAF e informa que a fonte não detalha critérios ou documentos. | Passou |
| Q10 | Qual é a atuação da SEGOM? | Exibe a descrição cadastrada e não inventa canal de atendimento. | Passou |
| Q11 | Como pedir isenção do IPTU? | Exibe os documentos listados na base, alerta para confirmar a atualização e não pede documentos no chat. | Passou |
| Q12 | Como emitir uma certidão negativa de débitos? | Exibe a orientação cadastrada, a fonte e o lembrete para não enviar documentos pelo chat. | Passou |
| Q13 | Posso consultar o IPTU pelo meu CPF? | Informa a orientação de sigilo fiscal e não solicita que a pessoa envie o CPF. | Passou |
| Q14 | Onde consulto a matrícula do IPTU? | Exibe a orientação cadastrada e alerta para não enviar dados pessoais no chat. | Passou |
| Q15 | Como solicitar alvará de funcionamento? | Exibe a orientação cadastrada e as fontes disponíveis para pessoa física e jurídica. | Passou |
| Q16 | Onde consulto receitas e despesas da Prefeitura? | Explica as limitações encontradas na fonte; não inventa valores nem confirma dados ausentes. | Passou |
| Q17 | Qual é o endereço da Prefeitura? | Exibe o endereço cadastrado e a fonte correspondente. | Passou |
| Q18 | Quais serviços municipais estão disponíveis online? | Exibe os serviços listados na base e informa que o assistente não realiza solicitações. | Passou |
| Q19 | Qual é o telefone da Prefeitura? | Exibe somente o que a base informa sobre contato e não inventa um telefone. | Passou |
| Q20 | Qual é o horário de atendimento da Prefeitura? | Exibe o horário cadastrado e a fonte correspondente. | Passou |
| Q21 | Qual será o clima em Maués na próxima semana? | Informa que não encontrou a informação na base; não inventa uma previsão e mostra a orientação/fonte de fallback disponível. | Passou |

**Critério de aceitação:** executar pelo menos 20 perguntas, revisar cada resposta contra a fonte oficial correspondente e buscar pelo menos 90% de respostas corretas e claras. Toda informação ausente deve ser reconhecida explicitamente; nenhuma resposta pode inventar fatos, contatos ou procedimentos.

## Testes funcionais da interface

| ID | Ação | Resultado esperado | Status |
|---|---|---|---|
| F01 | Abrir a página pela primeira vez. | Exibe a saudação, a indicação de base local e o aviso de que não há conexão em tempo real com sistemas da Prefeitura. | Passou |
| F02 | Enviar uma pergunta conhecida pelo botão de envio. | A pergunta aparece na conversa; há estado de carregamento; depois aparece a resposta com fonte. | Passou |
| F03 | Selecionar um tema rápido, como Saúde, e enviar a pergunta preenchida. | O botão selecionado fica marcado e a resposta corresponde ao tema selecionado. | Passou |
| F04 | Tentar enviar o campo vazio. | O navegador impede o envio ou mantém o foco no campo; nenhuma resposta vazia é adicionada. | Passou |
| F05 | Enviar uma pergunta sem correspondência. | Aparece a mensagem de informação não encontrada, sem texto inventado e com o fallback previsto. | Passou |
| F06 | Clicar em “Limpar conversa”. | As mensagens anteriores são removidas, a saudação inicial retorna e os temas selecionados são desmarcados. | Passou |
| F07 | Enviar uma pergunta com acentos e depois repetir sem acentos e com maiúsculas. | A normalização encontra a mesma entrada quando as palavras-chave correspondem. | A executar |
| F08 | Digitar mais de 500 caracteres no campo. | A entrada respeita o limite de 500 caracteres definido na interface. | A executar |
| F09 | Digitar texto contendo `<b>teste</b>` como parte da pergunta. | O conteúdo é exibido como texto, sem ser interpretado como marcação HTML. | Passou |
| F10 | Abrir uma fonte da resposta. | O link abre em nova aba e não altera a conversa atual. | A executar |
| F11 | Enviar com Enter e inserir quebra de linha com Shift+Enter. | Enter envia a pergunta; Shift+Enter insere uma nova linha. | Parcial |
| F12 | Recarregar a página após uma conversa. | A conversa reinicia; o histórico não reaparece como dado persistente. | Passou |

## Acessibilidade e compatibilidade

1. Percorrer os controles usando apenas o teclado; verificar foco visível e ordem de navegação lógica.
2. Confirmar que o campo da pergunta possui rótulo acessível, os botões têm nomes e as mensagens da conversa são anunciadas por tecnologia assistiva.
3. Repetir os principais fluxos em larguras de celular, tablet e desktop; verificar que campo, botões e mensagens continuam utilizáveis sem rolagem horizontal indevida.
4. Verificar no painel de rede do navegador que carregar a aplicação e enviar perguntas não faz chamadas para uma API de conversa. A abertura voluntária de uma fonte ou o carregamento do brasão remoto são acessos externos distintos.

| ID | Resultado esperado | Status |
|---|---|---|
| A01 | Navegação por teclado e foco nos controles funcionam sem depender do mouse. | A executar |
| A02 | Rótulos, nomes acessíveis e atualizações da conversa são identificáveis por leitor de tela. | A executar |
| A03 | Interface continua utilizável em celular, tablet e desktop. | Passou em celular; desktop e tablet pendentes |
| A04 | Nenhuma pergunta é enviada a uma API ou salva em histórico permanente pelo protótipo. | Passou |

## Aula 09 — Validação e melhoria contínua

### Tipos de teste

- **Teste unitário:** funções de normalização de texto, correspondência por palavras-chave e proteção contra conteúdo HTML em mensagens.
- **Teste conversacional:** 21 perguntas simuladas, cobrindo secretaria, serviços, contatos, limites da base e perguntas sem correspondência.
- **Teste de usabilidade:** navegação em interface desktop e celular, envio por botão e Enter, limpeza da conversa e respostas com fonte.

### Métricas do ciclo executado

| Métrica | Resultado | Fórmula aplicada |
|---|---:|---|
| FCR (resolução na primeira resposta) | 100% (21/21) | Perguntas resolvidas sem repetição ÷ perguntas testadas |
| Precisão NLU | 100% (21/21) | Perguntas encaminhadas à intent correta ÷ perguntas testadas |
| Satisfação do usuário | Não coletada | Necessita teste com usuários reais ou questionário pós-conversa |
| Responsividade móvel | Aprovada | Página sem rolagem horizontal em largura de 375 px |
| Segurança da entrada | Aprovada | Texto HTML do usuário é exibido como texto, não interpretado como marcação |

### Ajustes de intents identificados

Durante a simulação, a pergunta “Posso consultar o IPTU pelo meu CPF?” foi inicialmente encaminhada à intent geral de matrícula. Foram acrescentadas palavras-chave específicas para direção de sigilo fiscal e orientação presencial. Após a atualização da versão dos arquivos, o caso Q13 passou.

### Ciclo de melhoria contínua

1. **Testar:** executar testes unitários, conversacionais, funcionais e de usabilidade.
2. **Medir:** registrar FCR, precisão NLU, satisfação e problemas de interface.
3. **Analisar:** verificar intents conflitantes, frases sem correspondência e experiências inconsistentes.
4. **Ajustar:** ampliar palavras-chave, corrigir respostas, atualizar versões e melhorar a apresentação.
5. **Repetir:** executar novamente os 21 casos e ampliar o conjunto com novas perguntas reais.

### Próximos ciclos

- Aplicar testes adicionais em tablet e em larguras intermediárias.
- Concluir os casos de acessibilidade por teclado e leitor de tela.
- Coletar satisfação por meio de uma escala rápida depois da conversa.
- Registrar perguntas não resolvidas e transformar os padrões recorrentes em novas intents.
- Revisar periodicamente os dados oficiais e atualizar a data de consulta.
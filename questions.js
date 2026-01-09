const questions = [
{
    "enunciado": "O scrum master é responsável por remover impedimentos, facilitar eventos do Scrum e garantir que a equipe siga os valores e princípios do Scrum.",
    "correta": "C",
    "tema": "Papéis do Scrum",
    "justificativa": "O Scrum Master atua como um líder servidor. Sua função principal não é comandar, mas sim pavimentar o caminho para que o time trabalhe sem bloqueios, garantindo a aderência à teoria Scrum [1]. Analogia: O Scrum Master é como um jardineiro que remove ervas daninhas (impedimentos) e garante que o solo (ambiente/processo) esteja fértil para que as plantas (time) cresçam saudáveis."
  },
  {
    "enunciado": "Na teoria do Scrum, o Lean Thinking é uma abordagem em que o conhecimento aplicado aos projetos e a tomada de decisão são oriundos da experiência das equipes.",
    "correta": "E",
    "tema": "Teoria do Scrum",
    "justificativa": "O enunciado descreve o **Empirismo**, não o Lean Thinking. O Empirismo afirma que o conhecimento vem da experiência. O Lean Thinking foca na redução de desperdícios e foco no essencial [2]. Analogia: Empirismo é dirigir olhando pelo para-brisas (realidade atual), enquanto o Lean é retirar todo o peso desnecessário do carro para ele andar mais rápido."
  },
  {
    "enunciado": "O Scrum diário, ou daily standup, é uma reunião de equipe de projeto, na qual é feita uma análise do progresso do dia anterior e são definidas ações para o dia em que ocorre referida reunião.",
    "correta": "C",
    "tema": "Eventos do Scrum",
    "justificativa": "A Daily Scrum é um evento de 15 minutos para os Developers inspecionarem o progresso em direção à Meta da Sprint e adaptarem o Sprint Backlog, planejando o trabalho do dia [3]. Analogia: É como um intervalo rápido em um jogo de futebol onde os jogadores combinam a tática para os próximos minutos da partida."
  },
  {
    "enunciado": "O papel do scrum master na metodologia Scrum é o de ser o guardião dos processos, sem atuar como chefe dos demais integrantes.",
    "correta": "C",
    "tema": "Papéis do Scrum",
    "justificativa": "O Scrum Master serve ao time e à organização, não havendo hierarquia de comando e controle sobre os Desenvolvedores ou o PO [3]. Analogia: Ele é um árbitro ou treinador que garante que as regras do jogo sejam seguidas, mas não chuta a bola pelos jogadores."
  },
  {
    "enunciado": "Na metodologia Scrum, o lead time de uma história de usuário é o tempo transcorrido apenas na codificação dos componentes dessa história.",
    "correta": "E",
    "tema": "Métricas Ágeis",
    "justificativa": "Lead Time geralmente compreende o tempo total desde a solicitação do cliente até a entrega final. O tempo de codificação/trabalho ativo é mais associado ao Cycle Time [4]. Analogia: Lead Time é o tempo desde que você pede a pizza até ela chegar na sua porta; Cycle Time é o tempo que o pizzaiolo leva efetivamente montando e assando a pizza."
  },
  {
    "enunciado": "No Scrum, os itens do product backlog possuem atributos como descrição, ordem, estimativa, valor e, frequentemente, descrições de testes para garantir sua completude.",
    "correta": "C",
    "tema": "Artefatos do Scrum",
    "justificativa": "O Product Backlog é emergente e seus itens devem conter informações suficientes para serem entendidos e priorizados, incluindo descrições de testes (critérios de aceitação) [5]. Analogia: É como um cardápio detalhado onde cada prato tem ingredientes, preço (valor/estimativa) e uma foto do que será servido (critérios)."
  },
  {
    "enunciado": "No Scrum, o scrum master é responsável por informar o product owner sobre o que deve ser adicionado ao product backlog e sobre quais itens precisam de priorização.",
    "correta": "E",
    "tema": "Papéis do Scrum",
    "justificativa": "A gestão do Product Backlog é responsabilidade do **Product Owner**. O Scrum Master pode ajudar com técnicas, mas não dita o conteúdo ou prioridade [5]. Analogia: O editor (PO) decide quais notícias vão para a capa do jornal, não o gerente da gráfica (SM)."
  },
  {
    "enunciado": "No Scrum, product owner é o responsável por maximizar o valor do produto resultante do trabalho do time scrum.",
    "correta": "C",
    "tema": "Papéis do Scrum",
    "justificativa": "Esta é a definição central do papel do Product Owner: otimizar o valor do trabalho realizado pela equipe [6]. Analogia: O PO é como um investidor que decide onde colocar o dinheiro (esforço do time) para obter o maior retorno possível (valor do produto)."
  },
  {
    "enunciado": "A ordenação dos itens do product backlog não pode ter sido delegada a outra pessoa, devendo ser feita exclusivamente pelo Product Owner.",
    "correta": "E",
    "tema": "Papéis do Scrum",
    "justificativa": "O Product Owner pode delegar a atividade de ordenação, mas ele permanece responsável (accountable) pelo resultado final [7]. Analogia: Um capitão pode pedir para um marinheiro traçar a rota, mas se o navio bater, a culpa é do capitão."
  },
  {
    "enunciado": "No Scrum, o product owner é responsável por criar o sprint backlog.",
    "correta": "E",
    "tema": "Artefatos do Scrum",
    "justificativa": "O Sprint Backlog é criado pelos **Developers**. Eles selecionam o quanto conseguem fazer e como farão [8]. Analogia: O cliente (PO) pede o prato, mas são os cozinheiros (Developers) que decidem a ordem de preparo e os utensílios que usarão na cozinha (Sprint Backlog)."
  },
  {
    "enunciado": "No scrum team, o product owner é hierarquicamente superior ao scrum master e aos developers.",
    "correta": "E",
    "tema": "Estrutura do Time",
    "justificativa": "No Scrum não há sub-times ou hierarquias. É uma unidade coesa de profissionais focados em um objetivo [8]. Analogia: O Scrum Team é como uma banda de rock; o vocalista não é chefe do guitarrista, todos trabalham juntos pela música."
  },
  {
    "enunciado": "Scrum consiste de um processo linear para o desenvolvimento de produtos e possui uma sequência de etapas de forma rígida e predefinida.",
    "correta": "E",
    "tema": "Teoria do Scrum",
    "justificativa": "Scrum é iterativo e incremental, não linear. Ele se baseia em adaptação contínua, não em etapas rígidas como o modelo Cascata [9]. Analogia: Scrum é como navegar um veleiro ajustando as velas conforme o vento (iterativo), não como um trem que segue um trilho fixo (linear)."
  },
  {
    "enunciado": "Na metodologia Scrum, quanto mais complexo for o trabalho e mais incógnitas houver, mais longo deve ser o sprint.",
    "correta": "E",
    "tema": "Eventos do Scrum",
    "justificativa": "Ao contrário: em cenários complexos, Sprints devem ser **mais curtos** para aumentar as oportunidades de inspeção e adaptação e reduzir o risco [9]. Analogia: Se você está caminhando em um terreno desconhecido e perigoso no escuro, você dá passos curtos e verifica onde pisa com frequência, não dá passos longos e rápidos."
  },
  {
    "enunciado": "Cabe ao scrum master priorizar o backlog e integrar as funcionalidades do aplicativo.",
    "correta": "E",
    "tema": "Papéis do Scrum",
    "justificativa": "Priorizar o backlog é função do **Product Owner**. Integrar funcionalidades é trabalho dos **Developers**. O SM foca no processo [10]. Analogia: O técnico (SM) não chuta a bola (Dev) nem apita o jogo (regras), e não escala o time adversário (prioridades externas)."
  },
  {
    "enunciado": "O Scrum prioriza adaptabilidade e colaboração por meio de eventos regulares.",
    "correta": "C",
    "tema": "Valores Ágeis",
    "justificativa": "Os eventos do Scrum (Planning, Daily, Review, Retro) criam loops de feedback formais para inspecionar e adaptar o produto e o processo [11]. Analogia: São como check-ups médicos regulares para garantir que a saúde do projeto está em dia e ajustar o tratamento se necessário."
  },
  {
    "enunciado": "O Scrum é considerado uma metodologia ágil e utiliza os sprints para organizar os trabalhos em ciclos com duração fixa.",
    "correta": "C",
    "tema": "Conceitos Fundamentais",
    "justificativa": "Sprints são eventos de duração fixa (time-boxed) onde o trabalho acontece. A consistência ajuda na previsibilidade [12]. Analogia: Sprints são como compassos em uma música, mantendo o ritmo constante para que todos toquem juntos."
  },
  {
    "enunciado": "A duração da sprint no Scrum é variável, podendo ser aumentada conforme novos itens forem sendo acrescentados ao escopo.",
    "correta": "E",
    "tema": "Eventos do Scrum",
    "justificativa": "Sprints têm duração fixa. Não se estende o prazo; se o trabalho não for terminado, ele volta ao backlog [13]. Analogia: O ônibus sai no horário exato. Se você não chegou a tempo (tarefa não terminada), pega o próximo, mas o ônibus não espera."
  },
  {
    "enunciado": "Em Scrum, o scrum master é responsável por maximizar o valor do produto e gerenciar o backlog do produto.",
    "correta": "E",
    "tema": "Papéis do Scrum",
    "justificativa": "Essa é a responsabilidade do **Product Owner**. O texto atribui erroneamente ao Scrum Master [14]. Analogia: Confundir o diretor do filme (PO - visão do produto) com o assistente de direção (SM - logística e fluxo)."
  },
  {
    "enunciado": "A daily scrum baseada em fluxo altera o foco tradicional da reunião para a resolução de impedimentos dos itens de trabalho.",
    "correta": "C",
    "tema": "Integração Kanban/Scrum",
    "justificativa": "Quando se usa práticas de fluxo (Kanban) no Scrum, a Daily foca mais nos itens envelhecendo ou bloqueados no quadro do que apenas nas 'três perguntas' [14]. Analogia: Em vez de perguntar 'o que você fez', pergunta-se 'o que está impedindo este carro de sair da oficina agora'."
  },
  {
    "enunciado": "O profissional responsável por garantir que a equipe aplique corretamente os princípios do Scrum e remover impedimentos é o Scrum Master.",
    "correta": "C",
    "tema": "Papéis do Scrum",
    "justificativa": "O Scrum Master é o responsável pela eficácia do time e pelo entendimento do framework [15]. Analogia: É o mecânico chefe que garante que a máquina (time) funcione sem atrito."
  },
  {
    "enunciado": "O princípio do Scrum que tem como elementos as sprints e reuniões de tempo fixo é o Time-boxing.",
    "correta": "C",
    "tema": "Conceitos Fundamentais",
    "justificativa": "Time-boxing significa limitar o tempo máximo de uma atividade. Todos os eventos Scrum são time-boxed [16]. Analogia: É como uma prova de escola: você tem exatamente 1 hora para fazer o melhor que puder; o tempo não estica."
  },
  {
    "enunciado": "Ajudar o gestor do product backlog a encontrar técnicas para a definição eficaz da meta do produto é responsabilidade do Scrum Master.",
    "correta": "C",
    "tema": "Serviços do Scrum Master",
    "justificativa": "O SM serve ao PO ensinando técnicas de gestão de backlog e planejamento empírico [17]. Analogia: O SM atua como um consultor técnico ajudando o PO a organizar suas ideias de forma eficiente."
  },
  {
    "enunciado": "O product owner não pode adicionar novos itens ao backlog da sprint em andamento, a menos que a sprint seja cancelada.",
    "correta": "E",
    "tema": "Artefatos do Scrum",
    "justificativa": "O escopo pode ser esclarecido e renegociado com o PO conforme mais é aprendido, desde que não ameace a Meta da Sprint. O Sprint Backlog pertence aos Developers, mas é flexível, não estático [24/25]. Analogia: Se você descobre um atalho seguro durante a viagem (Sprint), pode mudar a rota, desde que chegue ao destino combinado (Meta)."
  },
  {
    "enunciado": "A decisão de aceitar ou rejeitar o incremento ao final da sprint cabe exclusivamente ao scrum master.",
    "correta": "E",
    "tema": "Definição de Pronto",
    "justificativa": "Não existe 'aceite' formal pelo SM. O Incremento deve atender à Definição de Pronto (DoD) para ser considerado utilizável. O PO decide sobre a liberação, mas a qualidade é definida pela DoD [18]. Analogia: O inspetor de qualidade (DoD) diz se a peça está boa. O vendedor (PO) decide se põe na vitrine."
  },
 {
    "enunciado": "Uma sprint somente pode ser cancelada pelo scrum master se a meta da sprint tornar-se obsoleta.",
    "correta": "E",
    "tema": "Eventos do Scrum",
    "justificativa": "Apenas o **Product Owner** tem autoridade para cancelar a Sprint, geralmente quando a Meta da Sprint se torna obsoleta [19]. Analogia: Só quem pagou pela viagem (PO) pode decidir cancelá-la no meio do caminho se o destino não fizer mais sentido."
  },
  {
    "enunciado": "Durante a sprint, nenhuma mudança é permitida, nem mesmo o refinamento do product backlog.",
    "correta": "E",
    "tema": "Artefatos do Scrum",
    "justificativa": "O refinamento é uma atividade contínua. O que se evita são mudanças que ponham em risco a Meta da Sprint, mas detalhes emergem o tempo todo [19]. Analogia: Você não muda o destino final no meio do voo, mas o piloto ajusta a altitude e velocidade constantemente."
  },
  {
    "enunciado": "A sprint retrospective tem um timebox de até quatro horas para sprints de um mês.",
    "correta": "E",
    "tema": "Eventos do Scrum",
    "justificativa": "De acordo com o Guia Scrum (versão 2020), a Retrospectiva tem timebox de no máximo **3 horas** para uma Sprint de um mês [20]. Analogia: É uma reunião concisa de fechamento, não um workshop de um dia inteiro."
  },
  {
    "enunciado": "O sprint backlog é composto pela meta da sprint, pelos itens do product backlog selecionados e pelo plano para entregá-los.",
    "correta": "C",
    "tema": "Artefatos do Scrum",
    "justificativa": "Essa é a composição exata do Sprint Backlog: O *Porquê* (Meta), o *O quê* (Itens) e o *Como* (Plano) [20]. Analogia: É o plano de batalha: O objetivo da missão, os alvos selecionados e a estratégia de ataque."
  },
  {
    "enunciado": "Durante a sprint, o escopo pode ser esclarecido e renegociado com o product owner à medida que surgirem novos aprendizados.",
    "correta": "C",
    "tema": "Gestão de Escopo",
    "justificativa": "Scrum aceita a incerteza. O plano detalhado é feito pelos Developers, que renegociam o escopo se perceberem que é muito ou pouco trabalho, mantendo a Meta [21]. Analogia: O time de construção percebe que o azulejo escolhido quebra fácil e negocia com o dono da obra uma troca, mantendo o prazo."
  },
  {
    "enunciado": "Nos processos ágeis, os ciclos são sequenciais e lineares.",
    "correta": "E",
    "tema": "Conceitos Ágeis",
    "justificativa": "Ágil e Scrum são **iterativos e incrementais**, o oposto de linear e sequencial (Cascata) [22]. Analogia: Em vez de construir o bolo camada por camada (linear), você faz um cupcake, prova, melhora a receita e faz um bolo maior (iterativo)."
  },
  {
    "enunciado": "Na sprint planning, o product owner planeja o trabalho necessário para criar um incremento do produto.",
    "correta": "E",
    "tema": "Eventos do Scrum",
    "justificativa": "O **Scrum Team** colabora, mas são os **Developers** que planejam *como* o trabalho será feito (o plano técnico) [23]. Analogia: O cliente diz o que quer comer, mas os cozinheiros planejam como cortar, temperar e assar."
  },
  {
    "enunciado": "Os artefatos do Scrum representam trabalho ou valor; por exemplo, a meta do produto é o compromisso para o Product Backlog.",
    "correta": "C",
    "tema": "Artefatos do Scrum",
    "justificativa": "Cada artefato tem um compromisso para garantir transparência. Product Backlog -> Meta do Produto; Sprint Backlog -> Meta da Sprint; Incremento -> Definição de Pronto [23]. Analogia: O artefato é o contrato, o compromisso é a cláusula de garantia de qualidade."
  },
  {
    "enunciado": "No Scrum, a lista priorizada de requisitos (backlog) é descartada a cada sprint.",
    "correta": "E",
    "tema": "Artefatos do Scrum",
    "justificativa": "O Product Backlog é dinâmico e vivo, nunca descartado enquanto o produto existir. Ele evolui [24]. Analogia: Você não joga fora sua lista de desejos depois de comprar um item; você risca o item e adiciona novos desejos."
  },
  {
    "enunciado": "O framework Scrum é fundamentado nas teorias empíricas de controle de processo.",
    "correta": "C",
    "tema": "Teoria do Scrum",
    "justificativa": "O empirismo (conhecimento via experiência) é a base do Scrum, suportado pelos pilares de transparência, inspeção e adaptação [25]. Analogia: Scrum é ciência experimental (testar e observar), não teórica (prever sem testar)."
  },
  {
    "enunciado": "A retrospectiva da sprint, realizada no final da sprint, auxilia no refinamento do backlog do produto.",
    "correta": "E",
    "tema": "Eventos do Scrum",
    "justificativa": "A Retrospectiva foca na **qualidade do processo e nas pessoas**. O refinamento do Backlog do Produto foca no produto e ocorre continuamente, não sendo o objetivo primário da Retro [26]. Analogia: A Retro é discutir como o time jogou, não quais jogos jogarão no próximo campeonato."
  },
  {
    "enunciado": "O backlog do produto pode ser considerado como uma lista ordenada e emergente do que é necessário para realizar melhorias no produto.",
    "correta": "C",
    "tema": "Artefatos do Scrum",
    "justificativa": "Definição correta do Product Backlog: fonte única de trabalho, nunca completa, sempre mudando (emergente) [27]. Analogia: É uma lista de tarefas infinita que muda de ordem conforme a necessidade do dia."
  },
  {
    "enunciado": "Os três pilares do Scrum que apoiam o conceito de trabalhar iterativamente são: transparência, inspeção e adaptação.",
    "correta": "C",
    "tema": "Teoria do Scrum",
    "justificativa": "Sem transparência não se pode inspecionar corretamente; sem inspeção não se pode adaptar. Estes sustentam o empirismo [28]. Analogia: Para arrumar o cabelo (adaptar), você precisa se olhar (inspecionar) em um espelho limpo (transparência)."
  },
  {
    "enunciado": "Na metodologia Scrum, caso diversos incrementos sejam criados em uma sprint, um deles pode ser entregue aos stakeholders antes da conclusão da sprint.",
    "correta": "C",
    "tema": "Artefatos do Scrum",
    "justificativa": "O Incremento nasce assim que um item atende à Definição de Pronto. A entrega de valor pode ocorrer a qualquer momento, não precisando esperar o fim da Sprint [29]. Analogia: Se o bolo está pronto e o cliente está com fome, você serve a fatia na hora, não espera o fim do expediente."
  },
  {
    "enunciado": "Todo trabalho no contexto de um incremento da sprint deve ser considerado para a Definição de Pronto.",
    "correta": "C",
    "tema": "Definição de Pronto",
    "justificativa": "O trabalho não pode ser considerado parte do Incremento se não atender à Definição de Pronto (DoD). É binário: ou está pronto ou não está [30]. Analogia: Em uma fábrica, um carro só sai da linha de montagem se tiver passado por todos os testes de segurança. Se faltar um parafuso, não é um carro 'pronto'."
  },
  {
    "enunciado": "Um Scrum team consiste em um Scrum master, um product owner e developers, sendo multifuncional e autogerenciável.",
    "correta": "C",
    "tema": "Estrutura do Time",
    "justificativa": "O time possui todas as competências necessárias (multifuncional) e decide internamente quem faz o quê, quando e como (autogerenciável) [31]. Analogia: É como uma equipe de forças especiais em missão: eles têm o médico, o estrategista e o soldado, e decidem sozinhos como resolver o problema no campo."
  },
  {
    "enunciado": "Ainda que a meta da sprint se torne obsoleta, a sprint não pode ser cancelada.",
    "correta": "E",
    "tema": "Eventos do Scrum",
    "justificativa": "A obsolescência da Meta da Sprint é a única razão citada no guia para o **cancelamento** de uma Sprint (pelo PO) [32]. Analogia: Se o prédio que você ia reformar desabou, você cancela a reforma imediatamente."
  },
  {
    "enunciado": "Daily Scrum é o único momento em que é permitido que os developers ajustem seu plano após o início da sprint.",
    "correta": "E",
    "tema": "Eventos do Scrum",
    "justificativa": "A Daily é um ponto de sincronização formal, mas os Developers conversam e ajustam o plano o dia todo conforme necessário [33]. Analogia: O briefing matinal é importante, mas se pegar fogo na cozinha ao meio-dia, você apaga o fogo na hora, não espera o briefing de amanhã."
  },
  {
    "enunciado": "O compromisso do product backlog é a definição de pronto.",
    "correta": "E",
    "tema": "Artefatos do Scrum",
    "justificativa": "O compromisso do Product Backlog é a **Meta do Produto** (Product Goal). A Definição de Pronto é o compromisso do Incremento [34]. Analogia: A Meta do Produto é o destino da viagem (Backlog). A Definição de Pronto é a garantia de que o carro (Incremento) está seguro para rodar."
  },
  {
    "enunciado": "O propósito da sprint review é planejar modos de aumentar a eficácia do Scrum team e inspecionar processos.",
    "correta": "E",
    "tema": "Eventos do Scrum",
    "justificativa": "Isso descreve a **Sprint Retrospective**. A Review foca no *Produto* e na adaptação do Backlog [35]. Analogia: Review é degustar o prato com o cliente. Retrospectiva é a equipe na cozinha discutindo como melhorar a receita e lavar a louça mais rápido."
  },
  {
    "enunciado": "O Scrum master promove um ambiente em que um product owner ordena o trabalho de um problema complexo em um product backlog.",
    "correta": "C",
    "tema": "Papéis do Scrum",
    "justificativa": "O SM garante que o framework funcione para que o PO possa fazer seu trabalho de ordenação de valor de forma eficaz [36]. Analogia: O SM garante que o palco, luz e som funcionem para que o artista (PO) possa brilhar."
  },
 {
    "enunciado": "Na sprint planning, o product owner é o responsável por planejar o trabalho técnico necessário para criar um incremento do produto que atenda à definição de pronto.",
    "correta": "E",
    "tema": "Eventos do Scrum",
    "justificativa": "O Product Owner traz o 'O quê' (objetivos e itens), mas cabe aos **Developers** planejar o 'Como' (o trabalho técnico). O PO não dita o plano de trabalho técnico [2]. Analogia: O arquiteto (PO) diz que quer uma parede ali, mas são os pedreiros (Developers) que planejam como misturar o cimento e assentar os tijolos."
  },
  {
    "enunciado": "A meta do produto é o compromisso formal associado ao artefato Incremento.",
    "correta": "E",
    "tema": "Artefatos do Scrum",
    "justificativa": "Os compromissos são: Product Backlog -> Meta do Produto; Sprint Backlog -> Meta da Sprint; Incremento -> Definição de Pronto (DoD). A Meta do Produto não é do Incremento [2]. Analogia: A Meta do Produto é o destino final da viagem. O DoD é o checklist de segurança do carro (Incremento) antes de sair da garagem."
  },
  {
    "enunciado": "No Scrum, a lista priorizada de requisitos (backlog) é descartada para permitir que novos requisitos sejam adicionados a qualquer momento.",
    "correta": "E",
    "tema": "Artefatos do Scrum",
    "justificativa": "O Product Backlog nunca é descartado enquanto o produto existir; ele é dinâmico e evolui constantemente [3]. Analogia: Você não joga fora sua agenda telefônica quando conhece alguém novo; você apenas adiciona o novo contato e atualiza os antigos."
  },
  {
    "enunciado": "Os três pilares do Scrum que apoiam o conceito de trabalhar iterativamente são: transparência, inspeção (ou fiscalização) e adaptação.",
    "correta": "C",
    "tema": "Teoria do Scrum",
    "justificativa": "Estes são os pilares do empirismo que sustentam o Scrum. Sem um deles, o controle de processo falha [4]. Analogia: Um termostato precisa ler a temperatura real (transparência), verificar se está diferente do desejado (inspeção) e ligar o ar condicionado se necessário (adaptação)."
  },
  {
    "enunciado": "Caso diversos incrementos sejam criados em uma sprint, um deles pode ser entregue aos stakeholders antes da conclusão da sprint.",
    "correta": "C",
    "tema": "Artefatos do Scrum",
    "justificativa": "A entrega de valor não precisa esperar o fim da Sprint. Se um item está 'Pronto' (DoD) e faz sentido ser liberado, o PO pode decidir liberá-lo imediatamente [5]. Analogia: Em um restaurante, os pratos são servidos à mesa assim que ficam prontos, não se espera que toda a comida de todos os clientes do restaurante fique pronta para começar a servir."
  },
  {
    "enunciado": "Um Scrum team deve ter tamanho pequeno o suficiente para permanecer ágil, normalmente com dez ou menos pessoas.",
    "correta": "C",
    "tema": "Estrutura do Time",
    "justificativa": "Times pequenos facilitam a comunicação e reduzem a complexidade. O Guia Scrum recomenda tipicamente 10 ou menos pessoas [6]. Analogia: É mais fácil organizar um jantar para 6 amigos do que um banquete para 50 pessoas."
  },
  {
    "enunciado": "O product owner pode delegar o ordenamento de itens do product backlog, embora continue sendo o responsável final.",
    "correta": "C",
    "tema": "Papéis do Scrum",
    "justificativa": "O PO pode delegar a tarefa operacional, mas a *accountability* (responsabilidade final) permanece com ele [7]. Analogia: O CEO pode pedir para um gerente escrever o relatório anual, mas é o CEO quem assina e responde pelo conteúdo perante os acionistas."
  },
  {
    "enunciado": "Se a meta da sprint se tornar obsoleta, a sprint não pode ser cancelada; a equipe deve renegociar o planejamento com o product owner.",
    "correta": "E",
    "tema": "Eventos do Scrum",
    "justificativa": "A obsolescência da Meta da Sprint é a condição específica que permite ao Product Owner cancelar a Sprint [8]. Analogia: Se o evento para o qual você estava organizando o buffet foi cancelado, você para de cozinhar imediatamente (cancela a Sprint)."
  },
  {
    "enunciado": "A Daily Scrum é o único momento em que é permitido que os developers ajustem seu plano após o início da sprint.",
    "correta": "E",
    "tema": "Eventos do Scrum",
    "justificativa": "A Daily é um evento formal de sincronização, mas os Developers podem e devem ajustar o plano a qualquer momento durante o dia conforme o trabalho progride [9]. Analogia: O time de futebol conversa no intervalo (Daily), mas também grita orientações uns aos outros durante a jogada (ajuste contínuo)."
  },
  {
    "enunciado": "O compromisso do product backlog é a definição de pronto (definition of done).",
    "correta": "E",
    "tema": "Artefatos do Scrum",
    "justificativa": "O compromisso do Product Backlog é a **Meta do Produto**. A Definição de Pronto é o compromisso do Incremento [10]. Analogia: O compromisso do mapa (Backlog) é o destino (Meta). O compromisso do veículo (Incremento) é estar seguro para rodar (DoD)."
  },
  {
    "enunciado": "O propósito da sprint review é planejar modos de aumentar a eficácia do Scrum team inspecionando como foi executada a sprint em relação a pessoas e processos.",
    "correta": "E",
    "tema": "Eventos do Scrum",
    "justificativa": "Essa descrição refere-se à **Sprint Retrospective**. A Review foca no produto e no mercado [11]. Analogia: A Review é testar o carro na pista. A Retrospectiva é a equipe de pit stop discutindo como trocar pneus mais rápido."
  },
  {
    "enunciado": "O Scrum Master promove um ambiente em que um product owner ordena o trabalho de um problema complexo em um product backlog.",
    "correta": "C",
    "tema": "Papéis do Scrum",
    "justificativa": "O SM atua no nível do sistema/ambiente para permitir que o Scrum aconteça, facilitando o trabalho do PO [12]. Analogia: O SM é o jardineiro que prepara o solo fértil para que o PO possa plantar e colher (gerar valor)."
  },
  {
    "enunciado": "O time Scrum transforma uma seleção do trabalho em um incremento de valor durante a daily scrum.",
    "correta": "E",
    "tema": "Eventos do Scrum",
    "justificativa": "O trabalho é transformado em Incremento ao longo de toda a Sprint, não durante a reunião de 15 minutos da Daily [13]. Analogia: O prédio é construído durante o dia de trabalho, não durante a reunião matinal dos operários."
  },
  {
    "enunciado": "O time Scrum pode ter dois product owners para dividir a responsabilidade de maximizar o valor.",
    "correta": "E",
    "tema": "Papéis do Scrum",
    "justificativa": "O Scrum exige que o Product Owner seja **uma única pessoa**, não um comitê, para garantir clareza na tomada de decisão [13]. Analogia: Um carro com dois volantes e dois motoristas tentando dirigir ao mesmo tempo vai acabar batendo."
  },
  {
    "enunciado": "Não existem subequipes ou hierarquias dentro de um time Scrum.",
    "correta": "C",
    "tema": "Estrutura do Time",
    "justificativa": "O modelo de time Scrum é plano (flat) para promover responsabilidade compartilhada e foco no objetivo comum [14]. Analogia: Em uma banda de jazz, todos são músicos; não há um 'chefe dos instrumentos de sopro' separado do resto."
  },
  {
    "enunciado": "A meta do produto é o objetivo de longo prazo do time Scrum; eles devem cumprir (ou abandonar) um objetivo antes de assumir o próximo.",
    "correta": "C",
    "tema": "Artefatos do Scrum",
    "justificativa": "Isso garante foco. Tentar atingir múltiplas metas de produto estratégicas simultaneamente dilui o esforço [15]. Analogia: Você não tenta viajar para Paris e para Tóquio ao mesmo tempo. Você chega em um destino primeiro, depois planeja o próximo."
  },
  {
    "enunciado": "O objetivo da retrospectiva da sprint é aumentar o reúso de código.",
    "correta": "E",
    "tema": "Eventos do Scrum",
    "justificativa": "O objetivo é aumentar a **qualidade e a eficácia**. Reúso de código pode ser uma consequência técnica, mas não é o propósito primário do evento [15]. Analogia: O objetivo de ir à academia é melhorar a saúde, não apenas usar a esteira."
  },
  {
    "enunciado": "O objetivo da sprint review é inspecionar o resultado da sprint e impedir adaptações futuras no backlog.",
    "correta": "E",
    "tema": "Eventos do Scrum",
    "justificativa": "Pelo contrário, a Review serve para **adaptar** o Product Backlog baseada no feedback recebido. Bloquear adaptação contraria o Scrum [16]. Analogia: Provar a comida serve para ajustar o tempero, não para proibir o cozinheiro de usar mais sal depois."
  },
  {
    "enunciado": "Em Scrum, se surgirem diferenças nas expectativas durante a execução, os desenvolvedores colaboram com o product owner para ajustar o sprint backlog sem comprometer a meta da sprint.",
    "correta": "C",
    "tema": "Gestão de Escopo",
    "justificativa": "O escopo é flexível, a Meta é fixa. A negociação é constante para manter o fluxo de valor viável [17]. Analogia: Se a estrada principal está bloqueada (escopo), o motorista (Dev) e o passageiro (PO) concordam em pegar um desvio, desde que cheguem ao destino no horário (Meta)."
  },
  {
    "enunciado": "No Scrum, chama-se incremento o que foi feito do produto dentro de uma sprint que atende à definição de pronto.",
    "correta": "C",
    "tema": "Artefatos do Scrum",
    "justificativa": "O Incremento é a soma de todos os itens do Product Backlog concluídos durante a Sprint (e os anteriores), desde que cumpram o DoD [18]. Analogia: O Incremento é como um tijolo novo assentado no muro; ele deve estar sólido e nivelado (Pronto) para fazer parte da construção."
  },
  {
    "enunciado": "No método ágil Scrum, o papel do scrum master é o de ser o representante das partes interessadas (stakeholders).",
    "correta": "E",
    "tema": "Papéis do Scrum",
    "justificativa": "Quem representa os interesses dos stakeholders e gerencia o valor do produto é o **Product Owner**. O SM foca no processo e no time [18]. Analogia: O advogado (PO) representa o cliente. O juiz (SM) garante que o processo legal seja seguido."
  },
  {
    "enunciado": "No Scrum, sprint é um determinado período de tempo (time-box) para executar um conjunto de atividades.",
    "correta": "C",
    "tema": "Eventos do Scrum",
    "justificativa": "Sprint é o contêiner de todos os outros eventos, com duração fixa, onde as ideias são transformadas em valor [19]. Analogia: A Sprint é como um 'round' em uma luta de boxe; tem tempo fixo para a ação acontecer."
  },
  {
    "enunciado": "O product owner em uma equipe Scrum pode ser um cliente externo que define as necessidades, mas não faz parte do Scrum Team.",
    "correta": "E",
    "tema": "Papéis do Scrum",
    "justificativa": "O Product Owner é um membro integrante do **Scrum Team**. Ele não é uma entidade externa, embora represente stakeholders externos [20]. Analogia: O goleiro faz parte do time de futebol, ele não é alguém da torcida que entra só para defender o pênalti."
  },
  {
    "enunciado": "De acordo com o Scrum 2020, se uma funcionalidade não cumpre a definição de feito (DoD), ela não pode ser apresentada na Sprint Review.",
    "correta": "C",
    "tema": "Definição de Pronto",
    "justificativa": "Itens não prontos não são Incremento e não devem ser apresentados na Review para evitar criar falsas expectativas de progresso [21]. Analogia: Você não serve um bolo cru para os convidados provarem; ele volta para o forno ou é descartado."
  },
  {
    "enunciado": "A meta da sprint é o único objetivo da sprint criado durante o evento sprint planning e é um compromisso dos developers.",
    "correta": "C",
    "tema": "Artefatos do Scrum",
    "justificativa": "A Meta da Sprint fornece foco e encoraja o trabalho colaborativo. É o compromisso do Sprint Backlog [22]. Analogia: Vencer a partida é a Meta. As jogadas ensaiadas são o plano. O time se compromete com a vitória, não apenas em seguir o ensaio cegamente."
  },
{
    "enunciado": "As principais características do teste em programação extrema (XP) são o desenvolvimento orientado a testes a partir de cenários com participação do usuário e o uso de frameworks automatizados para garantir qualidade contínua.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "O XP enfatiza fortemente o TDD (Test-Driven Development) e a automação de testes como pilares da qualidade. O 'Test-First' e a participação do cliente na definição dos cenários são essenciais [1]. Analogia: É como instalar uma rede de segurança (testes automatizados) antes de começar a acrobacia (código), garantindo que qualquer queda seja detectada imediatamente."
  },
  {
    "enunciado": "A metodologia XP é explicitamente orientada às pessoas, de modo que evita a troca dos desenvolvedores durante o desenvolvimento de um projeto para manter a especialização.",
    "correta": "E",
    "tema": "Extreme Programming (XP)",
    "justificativa": "O XP encoraja a **propriedade coletiva do código** e a rotação de pares, evitando 'ilhas de conhecimento'. A ideia é que qualquer um possa mexer em qualquer parte do código [2]. Analogia: Em um time de futebol total, os jogadores trocam de posição conforme a necessidade; não existe um jogador que só saiba chutar com a perna esquerda."
  },
  {
    "enunciado": "Na metodologia XP, os releases devem ser tão grandes quanto possível, de maneira a conter a maior quantidade de requisitos importantes implementados.",
    "correta": "E",
    "tema": "Extreme Programming (XP)",
    "justificativa": "O XP preconiza **Small Releases** (pequenos lançamentos). O objetivo é entregar valor rápido e obter feedback frequente, o oposto de grandes releases monolíticos [3]. Analogia: É melhor entregar capítulos de um livro semanalmente e ver se os leitores gostam, do que escrever o livro inteiro por dois anos e descobrir que ninguém quer ler."
  },
  {
    "enunciado": "Na metodologia XP, o refatoramento consiste na implementação de novas funcionalidades cujos componentes do código-fonte devem ser integrados várias vezes.",
    "correta": "E",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Refatoração é melhorar a estrutura interna do código **sem alterar seu comportamento externo** (não é adicionar funcionalidade). A integração contínua é outra prática [4]. Analogia: Refatorar é arrumar a cozinha e afiar as facas para cozinhar melhor; não é servir um prato novo."
  },
  {
    "enunciado": "O XP (programação extrema) enfatiza a entrega frequente de versões operacionais do software, desenvolvimento test-first, refatoração e integração contínua como mecanismos para gerenciar mudanças.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Estas são práticas nucleares do XP para lidar com a mudança de requisitos e garantir qualidade técnica superior [5]. Analogia: É como manter o motor do carro ligado e revisado (integração/refatoração) enquanto você ajusta a rota (mudanças) em tempo real."
  },
  {
    "enunciado": "A XP recomenda a criação de protótipos operacionais, denominados soluções pontuais (spikes), que devem ser implementados e avaliados para reduzir riscos técnicos.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Spikes são soluções rápidas e descartáveis usadas para explorar problemas potenciais ou tecnologias desconhecidas antes da implementação real [6]. Analogia: É como fazer um rascunho rápido em um guardanapo para ver se a ideia do desenho funciona antes de pintar na tela definitiva."
  },
  {
    "enunciado": "Enquanto a metodologia Scrum traz uma abordagem mais voltada para a gestão e organização do fluxo, a metodologia XP tem maior enfoque nas práticas de engenharia e técnica de software.",
    "correta": "C",
    "tema": "Scrum vs XP",
    "justificativa": "Scrum é um framework de gestão (processo, papéis, eventos). XP é uma metodologia de desenvolvimento ágil focada em boas práticas de engenharia (código, teste, par) [7]. Analogia: Scrum define as regras do campeonato e a tabela de jogos; XP ensina como chutar a bola e fazer o passe perfeito."
  },
  {
    "enunciado": "Na metodologia XP, todo código deve possuir testes de unidade, os quais devem ser executados com sucesso antes que uma entrega (integração) seja feita.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "A prática de testes automatizados é rigorosa no XP. Nada é integrado se quebrar os testes existentes [8]. Analogia: Você não guarda a louça no armário (integração) sem antes verificar se ela está limpa (testes)."
  },
  {
    "enunciado": "O just in time e o poka yoke são duas ferramentas utilizadas primariamente no método ágil XP para desenvolvimento de software.",
    "correta": "E",
    "tema": "Conceitos Lean/XP",
    "justificativa": "Estes são conceitos originários do Sistema Toyota de Produção (Lean Manufacturing). Embora influenciem o ágil, não são 'ferramentas do XP' propriamente ditas, como TDD ou Pair Programming [9]. Analogia: Confundir a filosofia da arquitetura (Lean) com as ferramentas do pedreiro (XP)."
  },
  {
    "enunciado": "A metodologia XP define que a programação seja feita em pares: dois desenvolvedores codificam o mesmo programa, ao mesmo tempo e no mesmo computador.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Definição correta de **Pair Programming**. Um pilota (digita) e o outro navega (revisa e pensa estrategicamente) [9]. Analogia: Como piloto e copiloto em um rali; um controla o carro, o outro olha o mapa e avisa dos perigos."
  },
  {
    "enunciado": "Na XP, as histórias dos usuários devem descrever os detalhes técnicos da solução, como a modelagem do banco de dados, para permitir o planejamento.",
    "correta": "E",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Histórias de Usuário devem focar na **necessidade do negócio/usuário**, não em detalhes técnicos ou banco de dados. A solução técnica emerge da equipe [10]. Analogia: O cliente pede 'um quarto iluminado' (história), não 'uma janela de vidro temperado 4mm com caixilho de alumínio' (detalhe técnico)."
  },
  {
    "enunciado": "O valor fundamental da XP que permite ao cliente conduzir diariamente o desenvolvimento e garantir que a equipe direcione suas atenções àquilo que gera mais valor é o feedback.",
    "correta": "C",
    "tema": "Valores do XP",
    "justificativa": "Feedback rápido (via testes, cliente presente e ciclos curtos) é essencial para guiar o desenvolvimento no XP [11]. Analogia: É como dirigir com GPS; o feedback constante da rota permite corrigir o caminho imediatamente se você errar uma curva."
  },
  {
    "enunciado": "Um aspecto central na XP é o fato de que a elaboração do projeto (design) ocorre tanto antes quanto depois de se ter iniciado a codificação.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "No XP, o design é evolutivo. Faz-se um design simples inicial e ele é melhorado continuamente via refatoração durante e após a codificação [12]. Analogia: Você não faz a planta completa da cidade antes de construir a primeira casa; você planeja o bairro, constrói, e depois reurbaniza conforme a cidade cresce."
  },
  {
    "enunciado": "O refactoring de código não faz parte do modelo XP, visto que a expectativa é a entrega ágil e não a recriação de código.",
    "correta": "E",
    "tema": "Extreme Programming (XP)",
    "justificativa": "O **Refactoring** é uma prática obrigatória e contínua no XP para manter o código limpo e sustentável. Sem ele, a agilidade se perde em dívida técnica [13]. Analogia: Dizer que refatorar não é parte do XP é como dizer que tomar banho não faz parte da rotina de higiene porque 'toma tempo'."
  },
  {
    "enunciado": "No Scrum, o product backlog é um artefato considerado como fonte de trabalho realizado pelo scrum team e a meta do produto é o seu compromisso.",
    "correta": "C",
    "tema": "Artefatos do Scrum",
    "justificativa": "O Product Backlog lista todo o trabalho e seu compromisso formal é a Meta do Produto (Product Goal), garantindo foco de longo prazo [14]. Analogia: O Backlog é a lista de tarefas para a viagem; a Meta do Produto é chegar ao destino final."
  },
  {
    "enunciado": "Na metodologia Scrum, a sprint planning inicia a sprint ao definir o trabalho a ser realizado na sprint.",
    "correta": "C",
    "tema": "Eventos do Scrum",
    "justificativa": "A Sprint Planning é o primeiro evento e gatilho da Sprint, onde o trabalho é selecionado e planejado [15]. Analogia: O apito inicial e a estratégia combinada no vestiário iniciam o jogo."
  },
  {
    "enunciado": "Transparência, inspeção e adaptação são valores que orientam o scrum team em seu trabalho, suas ações e seu comportamento.",
    "correta": "E",
    "tema": "Teoria do Scrum",
    "justificativa": "Transparência, Inspeção e Adaptação são os **Pilares** do Scrum. Os **Valores** são: Coragem, Foco, Compromisso, Respeito e Abertura [16]. Analogia: Pilares sustentam o teto (estrutura); Valores são a cultura das pessoas que moram na casa."
  },
  {
    "enunciado": "Daily scrum é um evento de quinze minutos, realizado diariamente, do qual não participam o product owner e o scrum master, a menos que estejam atuando como developers.",
    "correta": "C",
    "tema": "Eventos do Scrum",
    "justificativa": "A Daily Scrum é um evento **para os Developers**. Se o PO ou SM não têm itens no backlog da sprint (não estão desenvolvendo), eles não precisam participar ativamente, embora o SM garanta que o evento ocorra [17]. Analogia: É uma reunião tática dos jogadores em campo; o técnico e o gerente assistem, mas não jogam."
  },
  {
    "enunciado": "Durante a sprint planning, na definição de como o trabalho escolhido será realizado, fica a critério exclusivo dos developers a forma de planejamento do trabalho.",
    "correta": "C",
    "tema": "Eventos do Scrum",
    "justificativa": "O 'O quê' é negociado com o PO, mas o 'Como' (técnica, tarefas, decomposição) é responsabilidade exclusiva dos Developers [18][19]. Analogia: O cliente escolhe o cardápio, mas só o chef decide como cortar a cebola e refogar o alho."
  },
  {
    "enunciado": "O scrum team pode cancelar uma sprint caso conclua que sua meta se tornou obsoleta e que a entrega não agregará valor ao projeto.",
    "correta": "E",
    "tema": "Eventos do Scrum",
    "justificativa": "Apenas o **Product Owner** tem a autoridade para cancelar a Sprint. O time pode influenciar, mas a decisão é do PO [17]. Analogia: A tripulação pode avisar que há uma tempestade, mas só o Capitão (PO) pode dar a ordem de abortar a missão."
  },
  {
    "enunciado": "Por meio do gráfico de burndown, é possível determinar com exatidão o tempo necessário para concluir um projeto.",
    "correta": "E",
    "tema": "Artefatos/Métricas",
    "justificativa": "O Burndown mostra o trabalho restante e uma *estimativa* de tendência baseada na velocidade passada, mas não 'determina' o futuro com certeza absoluta, pois o escopo e velocidade podem mudar [20]. Analogia: O GPS estima a hora de chegada baseado no trânsito atual, mas não garante que você não vai pegar um sinal vermelho novo logo à frente."
  },
  {
    "enunciado": "No Scrum, o Scrum Master tem a responsabilidade de direcionar o rumo do desenvolvimento do produto.",
    "correta": "E",
    "tema": "Papéis do Scrum",
    "justificativa": "Quem direciona o rumo do produto (visão, valor, prioridade) é o **Product Owner**. O Scrum Master cuida do processo e da eficácia do time [21]. Analogia: O PO segura o leme do navio (direção); o SM cuida das velas e do motor (eficiência)."
  },
  {
    "enunciado": "Pequenas partes do trabalho com a perspectiva do patrocinador são artefatos denominados Epics, enquanto as histórias são requisitos na perspectiva do usuário final.",
    "correta": "C",
    "tema": "Gestão de Backlog",
    "justificativa": "Conceito comum em gestão ágil (embora não estrito do Guia Scrum): Épicos são grandes corpos de trabalho (macro), Histórias são detalhamentos menores focados no usuário [22][23]. Analogia: 'Férias na Europa' é um Épico; 'Comprar passagem para Paris' é uma História."
  },
  {
    "enunciado": "No Scrum, os itens do product backlog devem ser classificados como de prioridade alta, média ou baixa para o seu desenvolvimento.",
    "correta": "E",
    "tema": "Artefatos do Scrum",
    "justificativa": "O Product Backlog é uma lista **ordenada**. Itens no topo têm prioridade, mas não se usa necessariamente categorias fixas (alta/média/baixa), pois a ordem absoluta define o que é feito primeiro [24]. Analogia: Em uma fila indiana, não importa se você é 'VIP' ou 'Normal', o que importa é quem está na posição 1, 2 ou 3."
  },
  {
    "enunciado": "Uma equipe scrum é formada pelos seguintes artefatos: um dono do produto, o scrum master e a equipe de desenvolvimento.",
    "correta": "E",
    "tema": "Conceitos Básicos",
    "justificativa": "PO, SM e Developers são **Papéis** (ou responsabilidades), não **Artefatos**. Artefatos são o Backlog, o Incremento, etc. [25]. Analogia: Dizer que o motorista é uma 'peça' do carro. O motorista é quem opera, as peças (artefatos) são o volante e o motor."
  },
{
    "enunciado": "Na metodologia Scrum, depois de fechado o escopo na sprint planning, a sprint não poderá mais ser alterada, mesmo que surjam novas necessidades.",
    "correta": "E",
    "tema": "Gestão de Escopo",
    "justificativa": "No Scrum, o escopo da Sprint é flexível, embora a Meta da Sprint seja fixa. O escopo pode ser esclarecido e renegociado com o Product Owner conforme o time aprende mais [1]. Analogia: É como uma viagem de carro: o destino (Meta) não muda, mas você pode mudar a rota (escopo) se encontrar trânsito ou um caminho melhor."
  },
  {
    "enunciado": "O Scrum é composto por quatro atividades sequenciais: planejamento, projeto, codificação e testes, repetidas iteração a iteração.",
    "correta": "E",
    "tema": "Conceitos Básicos",
    "justificativa": "Essa descrição se assemelha ao modelo Cascata (Waterfall) ou RUP. O Scrum não prescreve essas fases específicas sequenciais; as atividades acontecem simultaneamente e de forma colaborativa durante a Sprint para criar o incremento [2]. Analogia: No Scrum, não se corta todos os legumes primeiro para só depois ligar o fogão; cozinha-se o prato completo (análise, teste e código) de uma vez."
  },
  {
    "enunciado": "Ao adotar uma abordagem ágil para criação do backlog, não é necessária a criação de todas as histórias para todo o projeto antes do início do trabalho.",
    "correta": "C",
    "tema": "Planejamento Ágil",
    "justificativa": "O planejamento ágil é progressivo (ondas sucessivas). Basta ter detalhe suficiente para as primeiras entregas; o resto emerge com o tempo [3]. Analogia: Você não precisa comprar comida para o ano inteiro; basta fazer a compra da semana e planejar o resto depois."
  },
  {
    "enunciado": "Em Scrum, um item do Product Backlog incluído em uma Sprint e que não atenda à Definição de Pronto deve ser liberado com ressalvas.",
    "correta": "E",
    "tema": "Definição de Pronto",
    "justificativa": "Se não está 'Pronto' (Done), não é Incremento. O item volta para o Product Backlog para consideração futura, nunca é liberado incompleto [4]. Analogia: Um bolo cru no meio não vai para a vitrine 'com ressalvas'; ele volta para o forno ou é refeito."
  },
  {
    "enunciado": "A Daily Scrum é o único momento do dia em que os developers se reúnem para discutir o trabalho da sprint.",
    "correta": "E",
    "tema": "Eventos do Scrum",
    "justificativa": "A Daily é um ponto de sincronização formal de 15 minutos, mas a colaboração e o ajuste do plano ocorrem durante todo o dia de trabalho [5]. Analogia: O time combina a jogada no vestiário, mas continua se comunicando e ajustando durante o jogo inteiro."
  },
  {
    "enunciado": "O compromisso do artefato Incremento é a Definição de Pronto (Definition of Done).",
    "correta": "C",
    "tema": "Artefatos do Scrum",
    "justificativa": "Cada artefato tem um compromisso. Para o Incremento, a Definição de Pronto garante a transparência da qualidade e se o produto é liberável [6]. Analogia: O carimbo de 'Aprovado pelo Inmetro' é o compromisso de que o produto é seguro para uso."
  },
  {
    "enunciado": "Caso seja utilizada a versão mais recente do Scrum, os developers são os responsáveis por criar o Sprint Backlog contendo os requisitos do projeto para a iteração.",
    "correta": "C",
    "tema": "Artefatos do Scrum",
    "justificativa": "O Sprint Backlog (plano para a Sprint) é criado por e para os Developers [7]. Analogia: O técnico define a estratégia, mas os jogadores decidem como se movimentar em campo para executar a jogada."
  },
  {
    "enunciado": "Na metodologia Scrum, o time de desenvolvimento (developers) é responsável por gerenciar o backlog do produto.",
    "correta": "E",
    "tema": "Papéis do Scrum",
    "justificativa": "O gerenciamento do Product Backlog é responsabilidade exclusiva do **Product Owner** [8]. Analogia: Os cozinheiros (Devs) cozinham, mas quem decide o cardápio e os preços (Backlog) é o chef executivo ou dono do restaurante (PO)."
  },
  {
    "enunciado": "Pequenas partes do trabalho com a perspectiva do patrocinador são artefatos denominados Epics.",
    "correta": "E",
    "tema": "Gestão de Requisitos",
    "justificativa": "Épicos (Epics) são, por definição, **grandes** volumes de trabalho ou requisitos macro, que precisam ser quebrados em histórias menores. O enunciado inverte o conceito de tamanho [9]. Analogia: Um Épico é 'Construir uma casa'; uma História é 'Instalar a porta da frente'."
  },
  {
    "enunciado": "O Backlog da Sprint é um conjunto de itens selecionados a partir do Backlog do Produto, acrescido de um plano para entregar o incremento.",
    "correta": "C",
    "tema": "Artefatos do Scrum",
    "justificativa": "Definição precisa do Sprint Backlog: Itens selecionados + Meta da Sprint + Plano de execução [10]. Analogia: Sprint Backlog é a lista de compras para o jantar de hoje, tirada da lista de compras geral da casa (Product Backlog), mais a receita de como preparar."
  },
  {
    "enunciado": "O scrum master é diretamente responsável por manter e priorizar o backlog do produto.",
    "correta": "E",
    "tema": "Papéis do Scrum",
    "justificativa": "Essa é a função primária do **Product Owner**. O Scrum Master serve ao PO, mas não faz o trabalho dele [11]. Analogia: O Scrum Master garante que o escritório funcione; o Product Owner decide quais projetos o escritório vai aceitar."
  },
  {
    "enunciado": "Cabe ao scrum master manter o sprint backlog atualizado, indicando as tarefas já concluídas e aquelas ainda por concluir.",
    "correta": "E",
    "tema": "Papéis do Scrum",
    "justificativa": "O Sprint Backlog é gerido pelos **Developers**. Eles atualizam seu próprio progresso em tempo real [12]. Analogia: Cada operário marca seu cartão de ponto e atualiza o status da sua tarefa; não precisam de um fiscal (SM) para mover post-its por eles."
  },
  {
    "enunciado": "Em Extreme Programming (XP), os requisitos são implementados em pequenos releases (entregas) pela equipe de desenvolvimento.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Small Releases (Pequenas Entregas) são uma prática central do XP para garantir feedback rápido e reduzir riscos [13]. Analogia: Em vez de entregar o filme inteiro daqui a 3 anos, o estúdio lança episódios curtos a cada mês."
  },
  {
    "enunciado": "Na metodologia XP, os programadores estimam cada história e predizem a quantidade de histórias que podem ser implementadas no release.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "No XP, a estimativa é técnica e feita por quem codifica (programadores), baseando-se na velocidade histórica (Yesterday's Weather) [14]. Analogia: Só quem vai carregar as pedras sabe quantas consegue levar em uma viagem."
  },
  {
    "enunciado": "A XP estimula o uso de cartões CRC (Classe-Responsabilidade-Colaborador) para design e refatoração.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Cartões CRC são uma técnica clássica associada ao XP para pensar no design orientado a objetos de forma colaborativa e simples [15]. Analogia: Usar fichas de papel na mesa para simular como os objetos conversam entre si antes de escrever o código."
  },
  {
    "enunciado": "Uma prática característica do XP é a integração contínua (Continuous Integration).",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "CI é fundamental no XP: integrar e testar o código várias vezes ao dia para evitar o 'inferno da integração' [16]. Analogia: É como lavar a louça logo após usar, em vez de deixar acumular na pia por uma semana."
  },
  {
    "enunciado": "A técnica de programação em pares (Pair Programming) requer que dois desenvolvedores codifiquem em computadores separados para aumentar a velocidade.",
    "correta": "E",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Pair Programming exige **um único computador** para duas pessoas (piloto e navegador). O objetivo é qualidade e conhecimento compartilhado, não apenas velocidade de digitação [17]. Analogia: Dois motoristas em carros diferentes são dois motoristas; dois em um carro (piloto e navegador) formam um par focado na mesma rota."
  },
  {
    "enunciado": "Uma das práticas da XP é a integração contínua, que visa aperfeiçoar o projeto de codificação do sistema de software tal que a estrutura interna se aprimora sem que seu comportamento se altere.",
    "correta": "E",
    "tema": "Extreme Programming (XP)",
    "justificativa": "O enunciado descreve a **Refatoração** (Refactoring), não a Integração Contínua. Integração Contínua é sobre juntar o código frequentemente [18]. Analogia: Refatorar é arrumar a mala para caber mais coisas; Integração Contínua é colocar a mala no carro a cada peça adicionada."
  },
  {
    "enunciado": "Na metodologia XP, a elaboração do projeto (design) ocorre tanto antes quanto depois de se ter iniciado a codificação.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "O design no XP é evolutivo. Existe um design simples inicial, mas ele é constantemente refinado através da refatoração durante a codificação [19]. Analogia: Você desenha o esboço antes de pintar, mas continua ajustando os traços enquanto aplica as cores."
  },
  {
    "enunciado": "O refactoring de código não faz parte do modelo XP, pois a prioridade é apenas a entrega rápida.",
    "correta": "E",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Refactoring é obrigatório no XP. Sem ele, a velocidade cai drasticamente a médio prazo devido à dívida técnica. Entrega rápida exige código limpo [20]. Analogia: Dizer que um piloto de F1 não para no box (refactoring) porque quer chegar rápido; se não parar, o pneu fura e ele não chega."
  },
  {
    "enunciado": "O Product Owner é a única pessoa com autoridade para cancelar a Sprint se a Meta da Sprint se tornar obsoleta.",
    "correta": "C",
    "tema": "Papéis do Scrum",
    "justificativa": "O guia Scrum é explícito: apenas o PO tem essa autoridade, geralmente sob influência dos stakeholders ou time [21]. Analogia: O produtor do show é o único que pode cancelar o espetáculo se não houver venda de ingressos."
  },
  {
    "enunciado": "Em XP, o cliente deve estar disponível o tempo todo para esclarecer dúvidas e definir prioridades.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "A prática 'On-site Customer' (Cliente Presente) é vital no XP para eliminar gargalos de comunicação e garantir que o produto atenda à necessidade real [22]. Analogia: É como ter o dono da casa na obra o tempo todo para dizer exatamente onde quer cada tomada."
  },
  {
    "enunciado": "O Burndown Chart é um artefato oficial obrigatório segundo o Guia Scrum 2020.",
    "correta": "E",
    "tema": "Artefatos/Métricas",
    "justificativa": "O Guia Scrum menciona a necessidade de monitorar o progresso, mas não prescreve o Burndown Chart como obrigatório; ele é uma prática complementar comum [23]. Analogia: O Scrum exige que você saiba se vai chegar a tempo (monitoramento), mas não obriga você a usar um relógio de marca específica (Burndown)."
  },
  {
    "enunciado": "Histórias de Usuário no XP devem detalhar tecnicamente a modelagem do banco de dados para facilitar o trabalho dos desenvolvedores.",
    "correta": "E",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Histórias de Usuário focam no **valor de negócio** e no 'o quê', não no 'como' técnico. Detalhes de banco de dados são decisões técnicas posteriores [24]. Analogia: O cliente pede 'água quente no chuveiro', não 'um cano de PVC de 20mm conectado a uma resistência de 5000W'."
  },
  {
    "enunciado": "No XP, o valor 'Feedback' é sustentado por testes automatizados que validam rapidamente o código produzido.",
    "correta": "C",
    "tema": "Valores do XP",
    "justificativa": "Testes automatizados fornecem feedback imediato sobre a saúde do sistema, permitindo que os desenvolvedores ajam com confiança [25]. Analogia: O painel do carro dá feedback instantâneo (luz de óleo) se algo estiver errado, permitindo correção antes que o motor funda."
  },
{
    "enunciado": "Na metodologia Scrum, o time (scrum team) é responsável coletivamente por gerenciar o backlog do produto.",
    "correta": "E",
    "tema": "Papéis do Scrum",
    "justificativa": "O gerenciamento do Product Backlog é responsabilidade exclusiva do **Product Owner** [1]. Embora o time colabore, a responsabilidade final e a autoridade sobre o que entra e a ordem é do PO. Analogia: O time de cozinha pode sugerir pratos, mas apenas o Chef Executivo (PO) decide o que entra no cardápio oficial para garantir a visão do restaurante."
  },
  {
    "enunciado": "Pequenas partes do trabalho com a perspectiva do patrocinador são artefatos denominados Epics.",
    "correta": "E",
    "tema": "Gestão de Requisitos",
    "justificativa": "Epics (Épicos) são grandes volumes de trabalho ou requisitos de alto nível, não pequenas partes [2]. Histórias de usuário são as unidades menores. Analogia: Um Épico é 'Construir um Aeroporto'; uma História é 'Instalar a lâmpada da pista 2'."
  },
  {
    "enunciado": "As histórias são consideradas pequenos requisitos de um projeto na perspectiva do usuário final.",
    "correta": "C",
    "tema": "Gestão de Requisitos",
    "justificativa": "User Stories descrevem funcionalidades do ponto de vista de quem vai usar o sistema, focando no valor e não na especificação técnica [3]. Analogia: É como pedir um café dizendo 'quero me sentir acordado e aquecido' (usuário), em vez de 'quero 200ml de água a 90°C percolada em pó de grão arábica' (técnico)."
  },
  {
    "enunciado": "O Backlog da Sprint é um conjunto de itens selecionados a partir do Backlog do Produto, sendo parte do planejamento da equipe para entregar um incremento.",
    "correta": "C",
    "tema": "Artefatos do Scrum",
    "justificativa": "O Sprint Backlog é o recorte do Product Backlog escolhido para aquela iteração específica, somado ao plano de como executá-lo [4]. Analogia: O Product Backlog é a lista de desejos da Netflix; o Sprint Backlog são os episódios que você baixou para assistir nesta viagem específica."
  },
  {
    "enunciado": "Uma forma de acompanhar a produtividade é fazer uso de um gráfico de Burndown, comparando a produtividade ideal com a real.",
    "correta": "C",
    "tema": "Métricas Ágeis",
    "justificativa": "O Burndown Chart é uma ferramenta visual comum (embora não obrigatória no Guia Scrum 2020) para monitorar o trabalho restante versus o tempo [5]. Analogia: É como o medidor de combustível do carro, mostrando se o tanque (trabalho) vai durar até o destino (fim da sprint) na velocidade atual."
  },
  {
    "enunciado": "O scrum master é diretamente responsável por manter e priorizar o backlog do produto, além de colaborar com o time de desenvolvimento.",
    "correta": "E",
    "tema": "Papéis do Scrum",
    "justificativa": "O **Product Owner** prioriza o backlog. O Scrum Master serve ao PO ensinando técnicas, mas não executa a priorização [5, 6]. Analogia: O treinador (SM) ensina tática, mas não escala o time nem chuta a bola no lugar do capitão."
  },
  {
    "enunciado": "Cabe ao scrum master manter o sprint backlog atualizado durante a sprint, indicando as tarefas já concluídas e as pendentes.",
    "correta": "E",
    "tema": "Papéis do Scrum",
    "justificativa": "O Sprint Backlog é gerido pelos **Developers**. Eles são autogerenciáveis e atualizam seu próprio progresso [7]. Analogia: Não é necessário um fiscal (SM) para mover os post-its; quem faz o trabalho move o cartão."
  },
  {
    "enunciado": "O backlog do produto é gerenciado exclusivamente pelo dono do produto (Product Owner), sendo a única porta de entrada para requisitos de mudança.",
    "correta": "C",
    "tema": "Artefatos do Scrum",
    "justificativa": "O PO é a autoridade final sobre o Product Backlog. Mudanças desejadas por stakeholders devem ser dirigidas a ele [8]. Analogia: O PO é o funil por onde todas as ideias passam; se não passar pelo funil, não entra na garrafa (produto)."
  },
  {
    "enunciado": "As principais características do teste em programação extrema (XP) são o desenvolvimento orientado a testes (TDD) e o uso de frameworks automatizados.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "XP exige testes automatizados e a criação de testes antes do código (TDD) para garantir qualidade intrínseca e confiança na refatoração [9]. Analogia: É como instalar sensores de segurança em uma máquina antes de ligá-la; se algo sair do padrão, a máquina para sozinha."
  },
  {
    "enunciado": "A metodologia XP evita a troca dos desenvolvedores durante o desenvolvimento de um projeto para manter a especialização.",
    "correta": "E",
    "tema": "Extreme Programming (XP)",
    "justificativa": "XP encoraja a **propriedade coletiva** e a rotação de pares para disseminar conhecimento, evitando que apenas uma pessoa saiba mexer em uma parte do código [10]. Analogia: Em um time de elite, todos sabem operar o rádio, tratar feridos e atirar; ninguém é insubstituível."
  },
  {
    "enunciado": "Em extreme programming, os requisitos são implementados em pequenos releases (entregas) pela equipe de desenvolvimento.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Small Releases (Pequenas Entregas) são fundamentais no XP para obter feedback rápido e reduzir o risco [11]. Analogia: Melhor entregar o esqueleto da casa para o dono visitar logo, do que entregar a chave só no final e descobrir que ele odiou a cozinha."
  },
  {
    "enunciado": "Na metodologia XP, os releases devem ser tão grandes quanto possível para maximizar a quantidade de requisitos entregues.",
    "correta": "E",
    "tema": "Extreme Programming (XP)",
    "justificativa": "XP preconiza o oposto: **lançamentos pequenos e frequentes**. Grandes releases aumentam o risco de erros e a demora no feedback [12]. Analogia: Tentar comer um elefante inteiro de uma vez causa indigestão; XP ensina a comer bife a bife."
  },
  {
    "enunciado": "Na metodologia XP, o refatoramento consiste na implementação de novas funcionalidades integradas várias vezes.",
    "correta": "E",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Refatoração altera a estrutura interna do código para melhorá-lo, **sem alterar o comportamento externo** (funcionalidade) [12]. Analogia: Refatorar é organizar a fiação elétrica dentro da parede; a luz acende igual (comportamento), mas a casa fica mais segura contra incêndios (estrutura)."
  },
  {
    "enunciado": "Na metodologia XP, os programadores (desenvolvedores) estimam cada história e predizem quantas podem ser implementadas no release.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Quem faz o trabalho técnico (programadores) é quem deve estimar o esforço, garantindo maior precisão e comprometimento [13]. Analogia: Você pergunta ao pedreiro quanto tempo leva para levantar o muro, não ao arquiteto que desenhou."
  },
  {
    "enunciado": "A XP estimula o uso de cartões CRC (Classe-Responsabilidade-Colaborador) para design e identificação de refatoração.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Cartões CRC são uma técnica de design colaborativo simples e tátil usada no XP para modelar objetos e suas interações [14, 15]. Analogia: Usar fichas de papel na mesa para simular o 'teatrinho' de como os objetos do sistema conversam entre si."
  },
  {
    "enunciado": "A XP recomenda a criação de protótipos operacionais, denominados soluções pontuais (spikes), para reduzir riscos técnicos.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Spikes são investigações rápidas de código para aprender sobre uma tecnologia ou problema antes de estimar ou implementar a solução definitiva [15]. Analogia: É como um 'test-drive' em uma ferramenta nova para ver se ela serve para o trabalho antes de comprá-la."
  },
  {
    "enunciado": "A prática do XP que consiste em escrever os testes automatizados antes de escrever o código da funcionalidade é denominada Test-first (ou TDD).",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Escrever o teste primeiro clarifica o objetivo do código e garante que ele seja testável desde o início [16]. Analogia: Você define a linha de chegada antes de começar a correr."
  },
  {
    "enunciado": "A metodologia Scrum tem maior enfoque na gestão e fluxo, enquanto a metodologia XP tem maior enfoque nas práticas técnicas de engenharia de software.",
    "correta": "C",
    "tema": "Scrum vs XP",
    "justificativa": "Scrum é um framework de gerenciamento; XP é uma metodologia de desenvolvimento com práticas prescritivas de código (pares, TDD, CI) [16, 17]. Analogia: Scrum organiza o campeonato; XP treina os jogadores em como chutar e passar a bola."
  },
  {
    "enunciado": "Na metodologia XP, todo código deve possuir testes de unidade que devem passar 100% antes da integração.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "A barreira de qualidade no XP é alta: código sem teste não existe, e código com teste falhando não é integrado [17]. Analogia: Um cirurgião não fecha o paciente se ainda houver sangramento; tudo tem que estar perfeito antes de terminar."
  },
  {
    "enunciado": "O 'Just in Time' e o 'Poka Yoke' são ferramentas nativas e exclusivas do método XP.",
    "correta": "E",
    "tema": "Lean vs XP",
    "justificativa": "Estes conceitos vêm do **Sistema Toyota de Produção (Lean)**. Embora influenciem o ágil, não são práticas centrais definidas pelo XP como o Pair Programming ou TDD [18]. Analogia: Usar um cinto de segurança (Poka Yoke) é uma prática de segurança geral (Lean), não uma invenção do fabricante do motor (XP)."
  },
  {
    "enunciado": "A metodologia XP define que a programação seja feita em pares, com dois desenvolvedores no mesmo computador.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Pair Programming é uma prática chave: um piloto e um navegador trabalhando juntos para aumentar a qualidade e o compartilhamento de conhecimento [19]. Analogia: Dois olhos veem melhor que um; enquanto um escreve, o outro pensa na estratégia e vigia erros."
  },
  {
    "enunciado": "A prática de Integração Contínua visa aperfeiçoar a estrutura interna do código sem alterar seu comportamento.",
    "correta": "E",
    "tema": "Extreme Programming (XP)",
    "justificativa": "A definição dada ('aperfeiçoar estrutura interna sem alterar comportamento') refere-se à **Refatoração**. Integração Contínua é a prática de fundir o código frequentemente ao repositório principal [20]. Analogia: Refatorar é limpar a casa. Integração Contínua é garantir que todos os moradores tragam suas compras para dentro de casa assim que chegam, para não acumular no carro."
  },
  {
    "enunciado": "Na XP, as histórias de usuário devem detalhar a modelagem do banco de dados e a tecnologia a ser utilizada.",
    "correta": "E",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Histórias de usuário devem ser independentes de detalhes técnicos (como banco de dados), focando no valor de negócio [20]. A solução técnica emerge da equipe. Analogia: O cliente pede 'uma sala segura', não 'paredes de concreto armado C-30 com ferragem de 10mm'."
  },
  {
    "enunciado": "O Feedback é um valor fundamental da XP que permite ao cliente conduzir o desenvolvimento e garantir valor.",
    "correta": "C",
    "tema": "Valores do XP",
    "justificativa": "Feedback rápido e constante (do sistema via testes, e do cliente via releases curtos) é o que permite a agilidade e adaptação no XP [21, 22]. Analogia: É como dirigir com os olhos abertos; o feedback visual permite corrigir a rota a cada segundo."
  },
  {
    "enunciado": "Um aspecto central na XP é que a elaboração do projeto (design) ocorre tanto antes quanto depois do início da codificação.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "O design é evolutivo. Não há 'Big Design Up Front'. O design acontece continuamente através de refatoração e TDD [23]. Analogia: Você faz um esboço inicial, mas o desenho final toma forma enquanto você pinta e ajusta os detalhes."
  },
  {
    "enunciado": "O refactoring de código não faz parte do modelo XP, pois atrasa a entrega ágil.",
    "correta": "E",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Refactoring é obrigatório e contínuo no XP para manter a agilidade. Sem ele, a dívida técnica acumula e o desenvolvimento trava [24]. Analogia: Dizer que não tem tempo para afiar a faca porque está ocupado demais cortando carne; logo a faca cega e você não corta mais nada."
  },
  {
    "enunciado": "O XP possui planejamento incremental onde os requisitos são registrados em histórias.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "O planejamento no XP é feito através do 'Planning Game' usando User Stories, ajustando-se a cada iteração [24]. Analogia: O plano de viagem é feito trecho a trecho, ajustando o próximo destino baseado em como foi o dia anterior."
  },
{
    "enunciado": "Em Scrum, um item do Product Backlog incluído em uma Sprint e que não atenda à Definição de Pronto será retornado ao Product Backlog para consideração futura.",
    "correta": "C",
    "tema": "Artefatos do Scrum",
    "justificativa": "Se um item não está 'Pronto' (Done), ele não é um incremento e não tem valor liberável. Ele volta ao backlog para ser replanejado, não é entregue 'pela metade'. Analogia: Se o bolo solou ou está cru, ele volta para a cozinha (Backlog), não vai para a mesa do cliente com um aviso de 'quase pronto'."
  },
  {
    "enunciado": "Daily scrum é o único momento do dia em que os developers se reúnem para discutir detalhadamente a adaptação ou o replanejamento do trabalho da sprint.",
    "correta": "E",
    "tema": "Eventos do Scrum",
    "justificativa": "A Daily é um ponto de sincronização formal de 15 minutos, mas os desenvolvedores devem colaborar e ajustar o plano o dia todo conforme necessário. Analogia: O 'briefing' matinal define o plano do dia, mas se surgir um incêndio à tarde, os bombeiros conversam e agem na hora, não esperam o briefing do dia seguinte."
  },
  {
    "enunciado": "No Scrum, o compromisso do artefato Incremento é a Definição de Pronto (Definition of Done).",
    "correta": "C",
    "tema": "Artefatos do Scrum",
    "justificativa": "A Definição de Pronto cria transparência ao fornecer um entendimento compartilhado de qual trabalho foi concluído. Analogia: O selo de qualidade (DoD) garante que o produto (Incremento) saiu da fábrica seguindo todas as normas de segurança."
  },
  {
    "enunciado": "Caso fosse utilizada a versão mais recente do SCRUM para gerenciar um projeto, os developers seriam os responsáveis em criar o Sprint backlog contendo os requisitos do projeto.",
    "correta": "C",
    "tema": "Artefatos do Scrum",
    "justificativa": "O Sprint Backlog é o plano *pelos* e *para* os Developers. Eles selecionam os itens e definem como farão o trabalho. Analogia: O arquiteto (PO) traz o desenho, mas a equipe de construção (Developers) cria o plano de obras (Sprint Backlog) de como executar."
  },
  {
    "enunciado": "Na metodologia Scrum, o rito que tem como finalidade refletir sobre o andamento das atividades na sprint é a review.",
    "correta": "E",
    "tema": "Eventos do Scrum",
    "justificativa": "Refletir sobre o **andamento diário** das atividades em direção à Meta da Sprint é função da **Daily Scrum**. A Review foca no *produto* final. Analogia: A Daily é olhar o painel do carro durante a viagem. A Review é mostrar as fotos da viagem para a família depois de chegar."
  },
  {
    "enunciado": "Na metodologia Scrum, a entidade que tem o papel de articular as necessidades do projeto entre a área de negócios e a área técnica é chamada de Product Owner.",
    "correta": "C",
    "tema": "Papéis do Scrum",
    "justificativa": "O PO atua como a ponte entre os stakeholders (negócios) e o time Scrum (técnica), traduzindo necessidades em itens de backlog. Analogia: O PO é o tradutor que ouve o que o turista (negócios) quer e explica para o guia local (time técnico) onde devem ir."
  },
  {
    "enunciado": "No Scrum, o product owner é a única pessoa responsável por gerenciar o backlog do produto e a única que tem a autoridade para cancelar a sprint.",
    "correta": "C",
    "tema": "Papéis do Scrum",
    "justificativa": "Para garantir decisões rápidas e claras, o Scrum centraliza a gestão de valor e a autoridade de cancelamento no PO. Analogia: O PO é o capitão do navio comercial; só ele decide a rota da carga e só ele pode abortar a viagem se o lucro não for mais viável."
  },
  {
    "enunciado": "Na metodologia Scrum, o time de desenvolvimento é responsável por gerenciar o backlog do produto.",
    "correta": "E",
    "tema": "Papéis do Scrum",
    "justificativa": "Gerenciar o Product Backlog é responsabilidade do **Product Owner**. O time desenvolve o incremento. Analogia: Os músicos (time) tocam a música, mas o maestro/diretor (PO) escolhe o repertório."
  },
  {
    "enunciado": "Pequenas partes do trabalho com a perspectiva do patrocinador são artefatos denominados Epics.",
    "correta": "E",
    "tema": "Gestão de Requisitos",
    "justificativa": "Epics (Épicos) são **grandes** volumes de trabalho, não pequenas partes. Eles são quebrados em histórias menores. Analogia: 'Construir um Shopping' é um Épico. 'Instalar a porta da loja 1' é uma tarefa pequena."
  },
  {
    "enunciado": "As histórias são consideradas pequenos requisitos de um projeto na perspectiva do usuário final.",
    "correta": "C",
    "tema": "Gestão de Requisitos",
    "justificativa": "User Stories capturam a necessidade sob a ótica de quem usa ('Eu como usuário, quero...'), focando no valor e não na técnica. Analogia: O pedido no restaurante é 'Quero um bife malpassado' (perspectiva do usuário), não 'Aqueça a chapa a 200 graus e sele a carne por 3 minutos' (técnica)."
  },
  {
    "enunciado": "Backlog da sprint é um conjunto de itens selecionados a partir do Backlog do Produto, sendo parte do planejamento da equipe para entregar um incremento do produto.",
    "correta": "C",
    "tema": "Artefatos do Scrum",
    "justificativa": "O Sprint Backlog é o subconjunto do Product Backlog escolhido para a Sprint, somado ao plano de ação. Analogia: É a bandeja com os ingredientes que você tirou da despensa (Product Backlog) para cozinhar o jantar de hoje."
  },
  {
    "enunciado": "Uma forma de acompanhar a produtividade é fazer uso de um gráfico de Burndown, no qual é possível visualizar a expectativa de produtividade ideal do projeto e comparar com a produtividade real.",
    "correta": "C",
    "tema": "Métricas Ágeis",
    "justificativa": "O Burndown Chart mostra o trabalho restante ao longo do tempo, permitindo comparar a linha ideal (teórica) com a real. Analogia: É como o GPS mostrando a linha do trajeto planejado versus onde seu carro realmente está na estrada."
  },
  {
    "enunciado": "O scrum master é diretamente responsável por manter e priorizar o backlog do produto.",
    "correta": "E",
    "tema": "Papéis do Scrum",
    "justificativa": "Priorizar o Backlog é função exclusiva do **Product Owner**. O SM foca no processo. Analogia: O organizador do evento (SM) cuida do som e luz, mas quem decide a ordem das músicas é o artista (PO)."
  },
  {
    "enunciado": "Cabe ao scrum master manter o sprint backlog atualizado, indicando as tarefas já concluídas e aquelas ainda por concluir.",
    "correta": "E",
    "tema": "Papéis do Scrum",
    "justificativa": "O Sprint Backlog pertence aos **Developers**. Eles mesmos atualizam o status do seu trabalho. Analogia: Cada operário marca seu próprio cartão de ponto e atualiza o quadro de tarefas; não precisam de uma babá (SM) para isso."
  },
  {
    "enunciado": "O backlog do produto é gerenciado, exclusivamente, pelo dono do produto e representa a única porta de entrada para todos os registros de requisitos de mudança a serem realizados no produto.",
    "correta": "C",
    "tema": "Artefatos do Scrum",
    "justificativa": "Para evitar caos e perda de foco, todas as solicitações devem passar pelo PO, que decide se e quando entram no Backlog. Analogia: O PO é o editor-chefe do jornal; muitas notícias chegam, mas só ele decide o que vai ser impresso na edição."
  },
  {
    "enunciado": "As principais características do teste em programação extrema (XP) são o desenvolvimento orientado a testes (TDD) a partir de cenários e o uso de frameworks automatizados.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "XP coloca o teste no centro do desenvolvimento (Test-First), garantindo que cada funcionalidade tenha um teste automatizado correspondente antes mesmo de existir. Analogia: Você desenha o alvo na parede antes de atirar a flecha, garantindo que sabe exatamente onde quer acertar."
  },
  {
    "enunciado": "A metodologia XP é explicitamente orientada às pessoas, de modo que evita a troca dos desenvolvedores durante o desenvolvimento de um projeto para manter a especialização.",
    "correta": "E",
    "tema": "Extreme Programming (XP)",
    "justificativa": "XP encoraja a **rotação de pares** e a propriedade coletiva para evitar 'silos' de conhecimento. A especialização excessiva é vista como risco. Analogia: Um time onde só uma pessoa sabe desarmar a bomba é perigoso; no XP, todos treinam para desarmar a bomba."
  },
  {
    "enunciado": "Em extreme programming, os requisitos são implementados em pequenos releases pela equipe de desenvolvimento.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Small Releases (Pequenas Entregas) permitem feedback rápido e adaptação. Analogia: É melhor receber um capítulo do livro por semana e dizer se está gostando, do que esperar o livro inteiro ficar pronto para descobrir que não gostou da história."
  },
  {
    "enunciado": "Na metodologia XP, os releases devem ser tão grandes quanto possível, de maneira a conter a maior quantidade de requisitos importantes implementados.",
    "correta": "E",
    "tema": "Extreme Programming (XP)",
    "justificativa": "O princípio do XP é exatamente o oposto: releases **pequenos e frequentes**. Grandes releases aumentam o risco e demoram a gerar valor. Analogia: Comer um boi inteiro de uma vez causa indigestão; o XP fatia o boi em bifes pequenos para consumo constante."
  },
  {
    "enunciado": "Na metodologia XP, o refatoramento consiste na implementação de novas funcionalidades integradas várias vezes.",
    "correta": "E",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Refatoração é melhorar o código existente **sem mudar o comportamento** (sem adicionar funcionalidade). Integração de funcionalidades é outra coisa. Analogia: Refatorar é limpar e organizar a oficina; não é construir um móvel novo."
  },
  {
    "enunciado": "Na metodologia XP, os programadores estimam cada história e predizem a quantidade de histórias que podem ser implementadas no release.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Quem codifica (programadores) é quem deve estimar, pois tem o conhecimento técnico real da dificuldade. Analogia: Você pergunta ao pedreiro quanto tempo leva para levantar a parede, não ao dono da casa."
  },
  {
    "enunciado": "O XP (programação extrema) enfatiza a entrega frequente, desenvolvimento test-first, refatoração e integração contínua como mecanismos para gerenciar mudanças.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Essas são as práticas técnicas centrais (círculo interno) do XP que garantem a qualidade e a agilidade. Analogia: São como os quatro pneus do carro de corrida; todos precisam estar lá para o carro andar rápido e com segurança."
  },
  {
    "enunciado": "A XP estimula o uso de cartões CRC (Classe-Responsabilidade-Colaborador) para identificar e organizar a refatoração e o design.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Cartões CRC são uma ferramenta de modelagem simples e física usada no XP para pensar no design de objetos colaborativamente. Analogia: Usar post-its na mesa para simular como as peças do sistema conversam entre si."
  },
  {
    "enunciado": "A XP recomenda a criação de protótipos operacionais, denominados soluções pontuais (spikes), que devem ser implementados e avaliados.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Spikes são experimentos rápidos de código para reduzir incertezas técnicas antes de estimar ou construir a solução real. Analogia: É fazer um rascunho rápido ou um teste de material antes de começar a escultura final."
  },
  {
    "enunciado": "Uma prática característica do XP é a integração contínua (Continuous Integration).",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Integrar o código várias vezes ao dia evita o 'inferno de integração' no final do projeto. Analogia: É lavar a louça logo após cada refeição em vez de deixar acumular a semana inteira na pia."
  },
 {
    "enunciado": "O scrum master é diretamente responsável por manter e priorizar o backlog do produto, além de colaborar com o time de desenvolvimento.",
    "correta": "E",
    "tema": "Papéis do Scrum",
    "justificativa": "A priorização e manutenção do Product Backlog são responsabilidades exclusivas do **Product Owner**. O Scrum Master serve ao dono do produto, mas não executa essa tarefa por ele. Analogia: O Scrum Master é o técnico que garante que o time jogue bem; o Product Owner é o gerente que decide quem é contratado e escala os jogos (prioridades)."
  },
  {
    "enunciado": "Sprint é o ciclo de desenvolvimento sobre o qual se estrutura o Scrum e durante o qual cabe ao scrum master manter o sprint backlog atualizado, indicando as tarefas já concluídas.",
    "correta": "E",
    "tema": "Papéis do Scrum",
    "justificativa": "O Sprint Backlog é gerido pelos **Developers**. Eles atualizam o status das tarefas conforme o trabalho avança. O SM não é secretário do time. Analogia: Cada operário marca seu próprio cartão de ponto e atualiza o quadro de progresso; não precisam de um fiscal (SM) para mover os papéis."
  },
  {
    "enunciado": "O backlog do produto é gerenciado exclusivamente pelo dono do produto e representa a única porta de entrada para todos os registros de requisitos de mudança a serem realizados no produto.",
    "correta": "C",
    "tema": "Artefatos do Scrum",
    "justificativa": "Para evitar a perda de foco e o caos no escopo, todas as demandas devem passar pelo Product Owner, que decide se entram ou não no Backlog. Analogia: O PO é o editor-chefe; ele decide quais notícias entram no jornal. Se o repórter (stakeholder) quiser publicar algo, tem que convencer o editor."
  },
  {
    "enunciado": "As principais características do teste em programação extrema (XP) são o desenvolvimento orientado a testes (TDD) a partir de cenários e o uso de frameworks automatizados para garantir qualidade contínua.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "XP exige que os testes sejam criados antes do código (Test-First) e que sejam automatizados para permitir refatoração segura e feedback imediato. Analogia: É como montar a rede de proteção antes de o trapezista começar o salto."
  },
  {
    "enunciado": "A metodologia XP é explicitamente orientada às pessoas, de modo que evita a troca dos desenvolvedores durante o desenvolvimento de um projeto para manter a especialização.",
    "correta": "E",
    "tema": "Extreme Programming (XP)",
    "justificativa": "O XP desencoraja a superespecialização e encoraja a **rotação de pares** e a **propriedade coletiva** do código para disseminar conhecimento. Analogia: Em um time de elite, todos sabem usar o rádio e fazer curativos; se o especialista faltar, a missão não fracassa."
  },
  {
    "enunciado": "Em extreme programming, os requisitos são uma lista de funções requeridas pelo sistema, implementados em pequenos releases pela equipe de desenvolvimento.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "O XP foca em **Small Releases** (pequenos lançamentos) para entregar valor rapidamente e obter feedback do cliente. Analogia: É melhor servir aperitivos deliciosos a cada 10 minutos do que fazer os convidados esperarem 4 horas pelo banquete principal."
  },
  {
    "enunciado": "Na metodologia XP, os releases devem ser tão grandes quanto possível, de maneira a conter a maior quantidade de requisitos importantes implementados.",
    "correta": "E",
    "tema": "Extreme Programming (XP)",
    "justificativa": "O XP preconiza lançamentos **pequenos e frequentes**. Grandes releases aumentam o risco, a complexidade e o tempo sem feedback. Analogia: Se você escreve um livro inteiro antes de mostrar para o editor, pode ter que reescrever tudo. Se entregar capítulo por capítulo, corrige a rota no caminho."
  },
  {
    "enunciado": "Na metodologia XP, o refatoramento consiste na implementação de funcionalidades cujos componentes do código-fonte devem ser integrados várias vezes.",
    "correta": "E",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Refatoração é a melhoria da estrutura interna do código **sem alterar seu comportamento externo** (ou seja, sem adicionar funcionalidade). Integração frequente é outra prática (CI). Analogia: Refatorar é organizar a fiação elétrica dentro da parede para evitar incêndios; a lâmpada (funcionalidade) continua acendendo igual."
  },
  {
    "enunciado": "Na metodologia XP, os programadores estimam cada história e predizem a quantidade de histórias que podem ser implementadas no final do release.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Quem vai fazer o trabalho (programadores) é quem deve estimar o esforço, baseando-se na velocidade anterior (Yesterday's Weather). Analogia: Você pergunta ao pedreiro quanto tempo leva para levantar o muro, não ao arquiteto."
  },
  {
    "enunciado": "O XP enfatiza a entrega frequente de versões operacionais, desenvolvimento test-first, refatoração e integração contínua como mecanismos para gerenciar mudanças.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Estas são as práticas técnicas centrais que sustentam a agilidade do XP, permitindo que o software se adapte sem perder qualidade. Analogia: Manter o motor do carro sempre revisado (refatoração/testes) permite mudar a rota (mudanças) a qualquer momento sem quebrar."
  },
  {
    "enunciado": "A XP estimula o uso de cartões CRC (Classe-Responsabilidade-Colaborador) para identificar e organizar a refatoração e o design.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Cartões CRC são uma técnica de modelagem simples e tátil usada no XP para pensar no design orientado a objetos colaborativamente. Analogia: Usar fichas de papel na mesa para simular como os objetos do sistema conversam entre si."
  },
  {
    "enunciado": "A XP recomenda a criação de protótipos operacionais, denominados soluções pontuais (spikes), que devem ser implementados e avaliados.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Spikes são experimentos rápidos de código usados para reduzir riscos técnicos ou aprender sobre uma nova tecnologia antes da implementação real. Analogia: É fazer um rascunho rápido em um guardanapo para testar uma ideia antes de começar a pintura na tela."
  },
  {
    "enunciado": "Uma das práticas da XP é a integração contínua que visa aperfeiçoar o projeto de codificação tal que a estrutura interna se aprimora sem que seu comportamento se altere.",
    "correta": "E",
    "tema": "Extreme Programming (XP)",
    "justificativa": "O enunciado descreve a **Refatoração**. Integração Contínua é a prática de mesclar o código ao repositório principal frequentemente. Analogia: Refatorar é limpar a casa. Integração Contínua é trazer as compras para dentro assim que chega do mercado, para não acumular."
  },
  {
    "enunciado": "A prática do XP que consiste em escrever os testes automatizados antes de escrever o código da funcionalidade é denominada Test-first.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Escrever o teste primeiro garante que o código seja testável e atenda exatamente ao requisito, evitando código desnecessário. Analogia: Você define a linha de chegada antes de começar a correr."
  },
  {
    "enunciado": "Enquanto a metodologia Scrum traz uma abordagem mais voltada para a gestão, a metodologia XP tem maior enfoque nas práticas técnicas.",
    "correta": "C",
    "tema": "Scrum vs XP",
    "justificativa": "Scrum é um framework de gerenciamento de projetos; XP é uma metodologia de desenvolvimento de software com práticas de engenharia rigorosas. Analogia: Scrum organiza o campeonato e a tabela; XP ensina os jogadores a chutar a bola e fazer passes."
  },
  {
    "enunciado": "Na metodologia XP, todo código deve possuir testes de unidade, os quais devem ser executados com sucesso antes que uma entrega seja feita.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "A qualidade no XP é inegociável. Código sem testes ou com testes falhando não pode ser integrado ou entregue. Analogia: O avião não decola se qualquer luz de alerta estiver piscando no painel."
  },
  {
    "enunciado": "A técnica de revisão e programação por pares é útil para melhorar a qualidade do código, mas requer habilidades de comunicação e colaboração.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Pair Programming exige interação social constante. É tecnicamente superior, mas humanamente exigente. Analogia: Dançar em dupla exige que você coordene seus passos com o parceiro, o que é mais difícil (mas mais bonito) do que dançar sozinho."
  },
  {
    "enunciado": "O just in time e o poka yoke são duas ferramentas nativas e exclusivas do método ágil XP.",
    "correta": "E",
    "tema": "Lean vs XP",
    "justificativa": "Estes conceitos originam-se do **Lean Manufacturing** (Sistema Toyota). O XP pode se beneficiar deles, mas não são ferramentas exclusivas ou nativas do XP como o TDD. Analogia: Usar capacete (Poka Yoke/Segurança) é uma prática geral, não uma invenção exclusiva de quem anda de bicicleta (XP)."
  },
  {
    "enunciado": "A metodologia XP define que a programação seja feita em pares: dois desenvolvedores codificam o mesmo programa, ao mesmo tempo e no mesmo computador.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Definição correta de Pair Programming: um piloto e um navegador compartilhando um único monitor e teclado/mouse. Analogia: Como piloto e copiloto em um rali; um dirige, o outro navega, ambos focados em chegar rápido e seguro."
  },
  {
    "enunciado": "Na XP, as histórias dos usuários devem descrever os detalhes técnicos da solução, tais como a modelagem do banco de dados.",
    "correta": "E",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Histórias de Usuário devem focar no **valor de negócio** e na linguagem do cliente, não em detalhes técnicos de implementação como banco de dados. Analogia: O cliente pede 'um quarto bem iluminado', não 'lâmpadas LED de 12W com soquete E27'."
  },
  {
    "enunciado": "O valor fundamental da XP que permite ao cliente conduzir diariamente o desenvolvimento e garantir que a equipe direcione suas atenções ao que gera valor é o feedback.",
    "correta": "C",
    "tema": "Valores do XP",
    "justificativa": "Feedback rápido e constante (do cliente e do sistema via testes) é o motor do XP. Analogia: É como dirigir com GPS; o feedback constante da rota permite corrigir o caminho imediatamente se você errar uma curva."
  },
  {
    "enunciado": "Na metodologia XP, a atividade de planejamento se inicia com o levantamento de requisitos em histórias de usuários, onde clientes e desenvolvedores decidem como agrupá-las.",
    "correta": "C",
    "tema": "Planejamento XP",
    "justificativa": "O 'Planning Game' do XP envolve o cliente definindo o escopo (histórias) e os desenvolvedores estimando, colaborando para definir o release. Analogia: O cliente escolhe as cartas do baralho (funcionalidades) que quer jogar, e o time diz quanto custa cada jogada."
  },
  {
    "enunciado": "Um aspecto central na XP é o fato de que a elaboração do projeto (design) ocorre tanto antes quanto depois de se ter iniciado a codificação.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "O design é evolutivo. Existe um design simples inicial, mas ele é refinado continuamente durante a codificação via refatoração. Analogia: Você faz um esboço antes de pintar, mas continua ajustando os traços enquanto aplica as cores."
  },
  {
    "enunciado": "Em XP, a estruturação do valor feedback pode ser alcançada de forma rápida por meio de testes automatizados de software.",
    "correta": "C",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Testes automatizados dão feedback em segundos se uma mudança quebrou algo, permitindo correção imediata. Analogia: O corretor ortográfico dá feedback imediato enquanto você digita, evitando que você entregue um texto cheio de erros."
  },
  {
    "enunciado": "O refactoring de código não faz parte do modelo XP, visto que a expectativa é a entrega ágil e não a recriação de código.",
    "correta": "E",
    "tema": "Extreme Programming (XP)",
    "justificativa": "Refactoring é uma prática **obrigatória** no XP. Sem ele, o código apodrece (dívida técnica) e a agilidade é perdida. Analogia: Dizer que limpar a cozinha não faz parte de cozinhar porque 'atrasa' o jantar; logo a cozinha fica inutilizável."
  }
];
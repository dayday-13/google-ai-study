import { Level, MissionType, Character, LeaderboardUser } from '../types';

export const INITIAL_CHARACTERS: Character[] = [
  {
    id: 'robo',
    name: 'Robozinho Aprendiz',
    levelRequired: 1,
    description: 'Seu primeiro robô assistente. Amigável e sempre pronto para compilar ideias!',
    powerName: 'Circuito Otimista',
    powerDescription: 'Nenhum poder especial, mas transborda carisma para apoiar você no início!',
    powerBonusRatio: 1.0,
    powerHintDiscount: 0,
    emoji: '🤖',
    baseColor: 'bg-indigo-500',
    activeSkinId: 'default',
    skins: [
      { id: 'default', name: 'Alumínio Clássico', cost: 0, unlocked: true, colorClass: 'bg-slate-500', emoji: '🤖' },
      { id: 'gold', name: 'Dourado Premium', cost: 30, unlocked: false, colorClass: 'bg-amber-500', emoji: '✨🤖' },
      { id: 'neon', name: 'Cyber Neon', cost: 60, unlocked: false, colorClass: 'bg-emerald-500', emoji: '👾🤖' }
    ]
  },
  {
    id: 'hacker',
    name: 'Hacker Amigável',
    levelRequired: 2,
    description: 'Especialista em segurança digital e truques rápidos de terminal.',
    powerName: 'Cripto-Bônus',
    powerDescription: 'Garante +25% de moedas virtuais extras ao completar lições.',
    powerBonusRatio: 1.25,
    powerHintDiscount: 0,
    emoji: '👤',
    baseColor: 'bg-emerald-600',
    activeSkinId: 'default',
    skins: [
      { id: 'default', name: 'Capuz Negro', cost: 0, unlocked: true, colorClass: 'bg-zinc-800', emoji: '👤' },
      { id: 'whitehat', name: 'White Hat (Chapéu Branco)', cost: 40, unlocked: false, colorClass: 'bg-stone-200', emoji: '👒' },
      { id: 'matrix', name: 'Código Cascata', cost: 75, unlocked: false, colorClass: 'bg-green-600', emoji: '🕶️' }
    ]
  },
  {
    id: 'cientista',
    name: 'Cientista de Dados Ada',
    levelRequired: 4,
    description: 'Adora analisar dados, otimizar árvores de busca e organizar bases gigantes.',
    powerName: 'Atalho Algorítmico',
    powerDescription: 'Ganhe 50% de desconto no custo de moedas ao solicitar dicas.',
    powerBonusRatio: 1.0,
    powerHintDiscount: 5, // saves 5 coins on hints (or half price)
    emoji: '👩‍🔬',
    baseColor: 'bg-pink-500',
    activeSkinId: 'default',
    skins: [
      { id: 'default', name: 'Jaleco Branco', cost: 0, unlocked: true, colorClass: 'bg-slate-100', emoji: '👩‍🔬' },
      { id: 'mad', name: 'Mente Brilhante', cost: 50, unlocked: false, colorClass: 'bg-purple-600', emoji: '🧠👩‍🔬' },
      { id: 'astro', name: 'Astro-Física', cost: 90, unlocked: false, colorClass: 'bg-cyan-900', emoji: '👩‍🚀' }
    ]
  },
  {
    id: 'mestre',
    name: 'Mestre Linus',
    levelRequired: 6,
    description: 'Lenda da computação de baixo nível. Sabe de cabeça todos os opcodes e ponteiros.',
    powerName: 'Soberania do Kernel',
    powerDescription: '+40% de moedas bônus e dicas pela metade do preço!',
    powerBonusRatio: 1.4,
    powerHintDiscount: 5,
    emoji: '🧙‍♂️',
    baseColor: 'bg-violet-600',
    activeSkinId: 'default',
    skins: [
      { id: 'default', name: 'Túnica de Monge', cost: 0, unlocked: true, colorClass: 'bg-amber-900', emoji: '🧙‍♂️' },
      { id: 'cyber', name: 'Mago Holográfico', cost: 120, unlocked: false, colorClass: 'bg-fuchsia-600', emoji: '🔮🧙‍♂️' }
    ]
  }
];

export const INITIAL_LEADERBOARD: LeaderboardUser[] = [
  { id: 'l1', name: 'DevMestre_99', avatar: '🧙‍♂️', avatarColor: 'bg-gradient-to-r from-yellow-400 to-amber-500', level: 7, score: 1450 },
  { id: 'l2', name: 'HackerSilencioso', avatar: '👤', avatarColor: 'bg-zinc-800', level: 6, score: 1120 },
  { id: 'l3', name: 'AnaC_Sharp', avatar: '👩‍💻', avatarColor: 'bg-pink-500', level: 5, score: 850 },
  { id: 'l4', name: 'BinaryBot', avatar: '🤖', avatarColor: 'bg-blue-500', level: 4, score: 620 },
  { id: 'l5', name: 'PythonKid', avatar: '🐍', avatarColor: 'bg-green-500', level: 3, score: 410 },
  { id: 'l6', name: 'CafeinaCode', avatar: '☕', avatarColor: 'bg-amber-700', level: 2, score: 250 },
  { id: 'l7', name: 'NoobEstudante', avatar: '👶', avatarColor: 'bg-teal-500', level: 1, score: 80 }
];

export const LEVELS: Level[] = [
  {
    id: 1,
    title: 'Nível 1: Fundamentos',
    theme: 'Variáveis, Operadores e Lógica Básica',
    description: 'Dê seus primeiros passos no universo do código! Entenda como computadores guardam dados e fazem contas básicas.',
    badge: 'Code',
    projectTitle: 'TermoConv',
    projectDescription: 'Crie um Conversor de Temperatura interativo calculando Celsius para Fahrenheit usando variáveis e operadores matemáticos.',
    missions: [
      {
        id: '1_1',
        levelId: 1,
        type: MissionType.QUIZ,
        title: 'O que é uma Variável?',
        description: 'Aprenda como o código armazena dados em memória temporária para uso futuro.',
        instructions: 'Escolha a declaração que melhor define uma variável na programação:',
        options: [
          { id: 'a', text: 'Um valor fixo que nunca pode ser alterado durante todo o programa.' },
          { id: 'b', text: 'Uma caixinha com nome na memória do computador para guardar dados ou valores.' },
          { id: 'c', text: 'Uma palavra-chave reservada usada exclusivamente para enviar emails.' },
          { id: 'd', text: 'Um tipo de tela para carregar animações 3D.' }
        ],
        correctAnswer: 'b',
        hint: 'Pense em gavetas ou caixas rotuladas com uma etiqueta onde você bota coisas dentro.',
        rewardCoins: 10
      },
      {
        id: '1_2',
        levelId: 1,
        type: MissionType.CODE_FILL,
        title: 'Declarando uma Variável',
        description: 'Dê vida à sua primeira variável associando um nome bonito a um número.',
        instructions: 'Complete a linha de código para criar uma variável chamada `pontos` acumulando o valor `100`.',
        codeTemplate: '___ = 100\nprint(pontos)',
        correctAnswer: 'pontos',
        hint: 'Digite apenas o nome da variável que o print está tentando exibir abaixo.',
        rewardCoins: 15
      },
      {
        id: '1_3',
        levelId: 1,
        type: MissionType.DRAG_DROP,
        title: 'Mapeando Tipos de Dados',
        description: 'Valores diferentes necessitam de recipientes com tipos correspondentes.',
        instructions: 'Ordene as linhas para montar a definição de tipos corretos correspondentes (Nome, Idade, PossuiAcesso):',
        dragBlocks: [
          'nome = "Bob" (String)',
          'idade = 18 (Integer)',
          'possui_acesso = True (Boolean)'
        ],
        correctOrder: [
          'nome = "Bob" (String)',
          'idade = 18 (Integer)',
          'possui_acesso = True (Boolean)'
        ],
        hint: 'Primeiro texto entre aspas (String), depois número sem pontos (Integer) e por fim True/False (Boolean).',
        rewardCoins: 20
      }
    ]
  },
  {
    id: 2,
    title: 'Nível 2: Estruturas de Controle',
    theme: 'Condicionais (If/Else) e Loops',
    description: 'Faça seu programa tomar decisões inteligentes e repetir tarefas cansativas com condicionais e laços de repetição.',
    badge: 'GitBranch',
    projectTitle: 'AdivinhaNúmero',
    projectDescription: 'Comprima as regras lógicas de um jogo onde o computador pensa em um segredo e guia o chute do usuário com dicas maior ou menor.',
    missions: [
      {
        id: '2_1',
        levelId: 2,
        type: MissionType.QUIZ,
        title: 'O Poder da Decisão',
        description: 'Usando "Se" (if) e "Se não" (else) para ramificar os possíveis caminhos do software.',
        instructions: 'Se a variável `idade = 15`, qual bloco será executado no trecho?\n\nif idade >= 18:\n  print("Entrada Liberada")\nelse:\n  print("Entrada Proibida")',
        options: [
          { id: 'a', text: 'Imprime "Entrada Liberada".' },
          { id: 'b', text: 'Imprime "Entrada Proibida".' },
          { id: 'c', text: 'Ambos serão mostrados simultaneamente.' },
          { id: 'd', text: 'Ocorrerá um erro porque a idade é ímpar.' }
        ],
        correctAnswer: 'b',
        hint: 'Substitua idade por 15. A condição (15 >= 18) é Verdadeira ou Falsa?',
        rewardCoins: 15
      },
      {
        id: '2_2',
        levelId: 2,
        type: MissionType.CODE_FILL,
        title: 'Completando a Decisão',
        description: 'Coloque as chaves lógicas corretas.',
        instructions: 'Complete com a palavra reservada padrão para lidar com a rota alternativa caso a primeira condição seja falsa:',
        codeTemplate: 'temperatura = 30\nif temperatura > 35:\n  print("Muito Quente!")\n___:\n  print("Clima Agradável")',
        correctAnswer: 'else',
        hint: 'É a palavra inglesa usada para determinar "caso contrário/senão". Todo em minúsculo.',
        rewardCoins: 20
      },
      {
        id: '2_3',
        levelId: 2,
        type: MissionType.DRAG_DROP,
        title: 'Ordenando Repetições',
        description: 'Arrume a sintaxe de um loop for convencional que repete 3 vezes.',
        instructions: 'Arraste os blocos na ordem sequencial válida para somar 1 a cada volta de um contador que começa em zero:',
        dragBlocks: [
          'for i in range(3):',
          '  soma = soma + 1',
          'soma = 0'
        ],
        correctOrder: [
          'soma = 0',
          'for i in range(3):',
          '  soma = soma + 1'
        ],
        hint: 'Primeiro inicializamos a variável "soma", depois declaramos a linha de início do laço "for", e por fim o incremento indentado.',
        rewardCoins: 25
      }
    ]
  },
  {
    id: 3,
    title: 'Nível 3: Funções e Modularização',
    theme: 'Criação de Funções, Parâmetros e Retornos',
    description: 'Aprenda a encapsular blocos de códigos reutilizáveis, nomeá-los, passar parâmetros e coletar resultados calculados.',
    badge: 'Cpu',
    projectTitle: 'DescontoLive',
    projectDescription: 'Escreva uma função que recebe o valor do carrinho e o cupom de desconto inserido pelo cliente para recalcular o total da compra.',
    missions: [
      {
        id: '3_1',
        levelId: 3,
        type: MissionType.QUIZ,
        title: 'Por que usar Funções?',
        description: 'Qual a principal vantagem de empacotar código em estruturas de funções?',
        instructions: 'Selecione o benefício prioritário de usar funções:',
        options: [
          { id: 'a', text: 'Evita a repetição desnecessária de código idêntico e melhora a organização.' },
          { id: 'b', text: 'Deixa o programa travado na memória para otimizar a velocidade de download.' },
          { id: 'c', text: 'Permite carregar arquivos do Excel de forma mágica.' },
          { id: 'd', text: 'Faz com que as variáveis fiquem coloridas na tela do celular.' }
        ],
        correctAnswer: 'a',
        hint: 'Pense na regra D.R.Y (Don\'t Repeat Yourself) - Não repita a si mesmo.',
        rewardCoins: 20
      },
      {
        id: '3_2',
        levelId: 3,
        type: MissionType.CODE_FILL,
        title: 'Retornando Valores',
        description: 'Faça a função enviar a resposta calculada de volta ao fluxo principal.',
        instructions: 'Substitua a lacuna com a palavra-chave que devolve o valor para quem chamou a função:',
        codeTemplate: 'def multiplicar(a, b):\n  resultado = a * b\n  ___ resultado\n\nx = multiplicar(2, 5)',
        correctAnswer: 'return',
        hint: 'A palavra-chave em inglês para devolver o controle e o valor calculado ao invocador.',
        rewardCoins: 20
      },
      {
        id: '3_3',
        levelId: 3,
        type: MissionType.DRAG_DROP,
        title: 'Estruturação Básica',
        description: 'Ordene os blocos para declarar e chamar uma função que diz "Olá".',
        instructions: 'Arrume a ordem correta de declaração antes da chamada de execução:',
        dragBlocks: [
          'def saudar(nome):',
          'saudar("Alice")',
          '  print("Olá, " + nome)'
        ],
        correctOrder: [
          'def saudar(nome):',
          '  print("Olá, " + nome)',
          'saudar("Alice")'
        ],
        hint: 'Primeiro a assinatura "def", depois a instrução indentada de print, e no final a chamada direta fora da identação.',
        rewardCoins: 25
      }
    ]
  },
  {
    id: 4,
    title: 'Nível 4: Estruturas de Dados',
    theme: 'Listas, Dicionários (Chave-Valor) e conceitos de Árvores',
    description: 'Armazene e manipule coleções de dados estruturadas de forma rápida, eficiente e altamente flexível.',
    badge: 'Database',
    projectTitle: 'EstoqueTracker',
    projectDescription: 'Gerencie o catálogo de uma lojinha cadastrando e atualizando estoques de produtos usando um dicionário interativo mapeando id para quantidade.',
    missions: [
      {
        id: '4_1',
        levelId: 4,
        type: MissionType.QUIZ,
        title: 'Entendendo Dicionários',
        description: 'Dicionários guardam elementos por formato de chave-valor, facilitando consultas ultra-rápidas por nomes definidos.',
        instructions: 'Considere o dicionário:\n\nprecos = {"banana": 3, "uva": 5}\n\nComo pegamos o valor da uva?',
        options: [
          { id: 'a', text: 'precos[1]' },
          { id: 'b', text: 'precos["uva"]' },
          { id: 'c', text: 'precos.get(5)' },
          { id: 'd', text: 'precos[0]' }
        ],
        correctAnswer: 'b',
        hint: 'Em dicionários, acessamos as informações passando a chave textual exata entre colchetes, não o índice numérico.',
        rewardCoins: 25
      },
      {
        id: '4_2',
        levelId: 4,
        type: MissionType.CODE_FILL,
        title: 'Adicionando à Lista',
        description: 'Insira dinamicamente um novo valor no final de uma lista ordenada de pendências.',
        instructions: 'Qual método padrão em arrays/listas insere um valor no final? Complete a lacuna:',
        codeTemplate: 'frutas = ["Maçã", "Pera"]\nfrutas.___("Abacaxi")\nprint(frutas) # Saída: ["Maçã", "Pera", "Abacaxi"]',
        correctAnswer: 'append',
        hint: 'Começa com a letra "a" e significa "anexar" ou "adicionar no final" em inglês.',
        rewardCoins: 25
      }
    ]
  },
  {
    id: 5,
    title: 'Nível 5: Orientação a Objetos',
    theme: 'Classes, Atributos, Métodos e Instanciação',
    description: 'Modelize o mundo real no seu código! Crie moldes (Classes) com características (Atributos) e ações (Métodos).',
    badge: 'Cuboid',
    projectTitle: 'PetVirtual',
    projectDescription: 'Crie uma classe Tamagotchi. Instancie seu próprio mascote digital definindo nome, alimente-o e controle seus níveis de energia!',
    missions: [
      {
        id: '5_1',
        levelId: 5,
        type: MissionType.QUIZ,
        title: 'O Molde e o Objeto',
        description: 'Qual a diferença crucial entre uma Classe e um Objeto?',
        instructions: 'Marque a definição correta de Classe e Objeto:',
        options: [
          { id: 'a', text: 'A Classe é o molde/projeto de engenharia; o Objeto é a instância física criada a partir desse molde.' },
          { id: 'b', text: 'O Objeto é o molde; a Classe é a cópia em preto-e-branco do sistema.' },
          { id: 'c', text: 'Não há diferença, são apenas nomes sinônimos no JavaScript moderno.' },
          { id: 'd', text: 'Classe é um tipo de dado primitivo de 4 bits, objeto é de 16 bits.' }
        ],
        correctAnswer: 'a',
        hint: 'A planta de uma casa é a classe, enquanto a casa construída onde você mora é o objeto.',
        rewardCoins: 25
      },
      {
        id: '5_2',
        levelId: 5,
        type: MissionType.CODE_FILL,
        title: 'Instanciando Classes',
        description: 'Crie um objeto carro a partir da classe Carro.',
        instructions: 'Construa a instância preenchendo a lacuna de criação:',
        codeTemplate: 'class Carro:\n  def __init__(self, cor):\n    self.cor = cor\n\nmeu_carro = ___("Vermelho")\nprint(meu_carro.cor)',
        correctAnswer: 'Carro',
        hint: 'Você deve chamar o nome da própria Classe como se fosse uma função para fabricar o objeto.',
        rewardCoins: 30
      }
    ]
  },
  {
    id: 6,
    title: 'Nível 6: Algoritmos e Otimização',
    theme: 'Buscas, Complexidade de Tempo (Big O) e Otimizações de Fluxo',
    description: 'Descubra a diferença de performance entre resolver um problema na força bruta e usar um algoritmo elegante e estruturado.',
    badge: 'Zap',
    projectTitle: 'SearchVisualizer',
    projectDescription: 'Compare a velocidade colossal de uma busca binária ordenada contra uma busca linear em um array gigante de cadastros.',
    missions: [
      {
        id: '6_1',
        levelId: 6,
        type: MissionType.QUIZ,
        title: 'Busca Linear vs Binária',
        description: 'Se você tem uma lista telefônica de 1.000 nomes já ordenada de A a Z, qual a melhor forma de encontrar um número?',
        instructions: 'Selecione a abordagem algorítmica mais eficiente para listas ordenadas:',
        options: [
          { id: 'a', text: 'Busca linear: olhar um por um de cima abaixo até encontrar.' },
          { id: 'b', text: 'Busca binária: abrir no meio, descartar metade incorreta repetidas vezes.' },
          { id: 'c', text: 'Embaralhar todos os números aleatoriamente antes de ler.' },
          { id: 'd', text: 'Apagar a lista telefônica e reescrever todos de trás para frente.' }
        ],
        correctAnswer: 'b',
        hint: 'Ao descartar metades da lista a cada chute, você reduz o esforço drasticamente de 1.000 passos para no máximo 10!',
        rewardCoins: 30
      },
      {
        id: '6_2',
        levelId: 6,
        type: MissionType.CODE_FILL,
        title: 'Melhorando Complexidade',
        description: 'Entenda se um algoritmo é rápido observando quantas vezes ele repete em loops encadeados.',
        instructions: 'Se um algoritmo possui dois loops aninhados (um dentro do outro) onde ambos rodam N vezes, qual sua complexidade? Complete o expoente: O(N^___)',
        codeTemplate: 'for i in range(N):\n  for j in range(N):\n    fazer_algo_rapido()\n\n# Complexidade é Quadrática: O(N^___)',
        correctAnswer: '2',
        hint: 'Aninhamento de 1 loop equivalente a N gera O(N). Dois loops multiplicam resultando em N elevado a...',
        rewardCoins: 30
      }
    ]
  },
  {
    id: 7,
    title: 'Nível 7: Projetos Práticos',
    theme: 'Desenvolvimento de Automações, Mini-jogos e Chatbots',
    description: 'Parabéns por chegar ao topo! Agora é hora de praticar combinando tudo o que aprendeu em utilitários e jogos incríveis.',
    badge: 'Terminal',
    projectTitle: 'JogoDaForca',
    projectDescription: 'Monte e execute as amarras lógicas definitivas do clássico Jogo da Forca, operando listas de palavras, verificação de letras e limite de erros.',
    missions: [
      {
        id: '7_1',
        levelId: 7,
        type: MissionType.QUIZ,
        title: 'Integração de Conhecimento',
        description: 'Ao planejar um Jogo da Forca, qual estrutura armazena idealmente as palavras secretas sorteadas?',
        instructions: 'Selecione a coleção mais recomendada para guardar as strings das palavras secretas:',
        options: [
          { id: 'a', text: 'Uma variável booleana simples.' },
          { id: 'b', text: 'Uma lista (ou array) contendo as strings das palavras.' },
          { id: 'c', text: 'Uma única string gigante misturando todas as palavras sem espaços.' },
          { id: 'd', text: 'Uma árvore de decisão binária balanceada.' }
        ],
        correctAnswer: 'b',
        hint: 'As listas nos permitem guardar múltiplos itens textuais e usar funções nativas para sortear/escolher elementos com facilidade.',
        rewardCoins: 35
      },
      {
        id: '7_2',
        levelId: 7,
        type: MissionType.CODE_FILL,
        title: 'Verificando Existência',
        description: 'Complete uma das principais ações da engenharia do jogo: descobrir se uma letra pertence à palavra.',
        instructions: 'Complete a palavra reservada para checar a presença da letra chutada dentro da palavra secreta:',
        codeTemplate: 'letra = "a"\npalavra_secreta = "codequest"\nif letra ___ palavra_secreta:\n  print("Acertou a letra!")',
        correctAnswer: 'in',
        hint: 'A palavra-chave de duas letras em inglês que significa "dentro de" ou "em".',
        rewardCoins: 40
      }
    ]
  }
];

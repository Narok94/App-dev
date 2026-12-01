export interface StudyItem {
  id: string;
  title: string;
  url: string;
  kind: 'lesson' | 'exercise';
}

interface StudyGroup {
  id: string;
  title: string;
  items: StudyItem[];
}

interface StudyWorld {
  number: number;
  title: string;
  url: string;
  groups: StudyGroup[];
}

type CatalogGroup = [title: string, path: string, items: [title: string, slug: string, exercise?: true][]];

// Ordem e URLs do conteúdo dos quatro mundos no catálogo oficial do Curso em Vídeo.
const catalog: [title: string, slug: string, groups: CatalogGroup[]][] = [
  ["Fundamentos", "python-3-mundo-1", [
    ["Introdução ao Mundo da Programação","introducao-ao-mundo-da-programacao-3", [
      ["Aula 1 – Seja um Programador","seja-um-programador"],
    ]],
    ["Primeiros passos com o Python","primeiros-passos-com-o-python", [
      ["Aula 2 – Para que serve o Python?","para-que-serve-o-python"],
      ["Aula 3 – Instalando o Python3 e o IDLE","instalando-o-python3-e-o-idle"],
      ["Aula 4 – Primeiros comandos em Python3","primeiros-comandos-em-python3"],
      ["Aula 5 – Instalando o PyCharm e o QPython3","instalando-o-pycharm-e-o-qpython3"],
      ["Exercício 1 – Deixando tudo pronto","exercicio-1-deixando-tudo-pronto",true],
      ["Exercício 2 – Respondendo ao Usuário","exercicio-2-respondendo-ao-usuario",true],
    ]],
    ["Tratando dados e fazendo contas","tratando-dados-e-fazendo-contas", [
      ["Aula 6 – Tipos Primitivos e Saída de Dados","tipos-primitivos-e-saida-de-dados"],
      ["Exercício 3 – Somando dois números","exercicio-3-somando-dois-numeros",true],
      ["Exercício 4 – Dissecando uma Variável","exercicio-4-dissecando-uma-variavel",true],
      ["Aula 7 – Operadores Aritméticos","operadores-aritmeticos-2"],
      ["Exercício 5 – Antecessor e Sucessor","exercicio-5-antecessor-e-sucessor",true],
      ["Exercício 6 – Dobro, Triplo, Raiz Quadrada","exercicio-6-dobro-triplo-raiz-quadrada",true],
      ["Exercício 7 – Média Aritmética","exercicio-7-media-aritmetica",true],
      ["Exercício 8 – Conversor de Medidas","exercicio-8-conversor-de-medidas",true],
      ["Exercício 9 – Tabuada","exercicio-9-tabuada",true],
      ["Exercício 10 – Conversor de Moedas","exercicio-10-conversor-de-moedas",true],
      ["Exercício 11 – Pintando Parede","exercicio-11-pintando-parede",true],
      ["Exercício 12 – Calculando Descontos","exercicio-12-calculando-descontos",true],
      ["Exercício 13 – Reajuste Salarial","exercicio-13-reajuste-salarial",true],
      ["Exercício 14 – Conversor de Temperaturas","exercicio-14-conversor-de-temperaturas",true],
      ["Exercício 15 – Aluguel de Carros","exercicio-15-aluguel-de-carros",true],
    ]],
    ["Usando módulos do Python","usando-modulos-do-python", [
      ["Aula 8 – Utilizando Módulos","utilizando-modulos"],
      ["Exercício 16 – Quebrando um número","exercicio-16-quebrando-um-numero",true],
      ["Exercício 17 – Catetos e Hipotenusa","exercicio-17-catetos-e-hipotenusa",true],
      ["Exercício 18 – Seno, Cosseno e Tangente","exercicio-18-seno-cosseno-e-tangente",true],
      ["Exercício 19 – Sorteando um item na lista","exercicio-19-sorteando-um-item-na-lista",true],
      ["Exercício 20 – Sorteando uma ordem na lista","exercicio-20-sorteando-uma-ordem-na-lista",true],
      ["Exercício 21 – Tocando um MP3","exercicio-21-tocando-um-mp3",true],
      ["Aula 9 – Manipulando Texto","manipulando-texto"],
      ["Exercício 22 – Analisador de Textos","exercicio-22-analisador-de-textos",true],
      ["Exercício 23 – Separando dígitos de um número","exercicio-23-separando-digitos-de-um-numero",true],
      ["Exercício 24 – Verificando as primeiras letras de um texto","exercicio-24-verificando-as-primeiras-letras-de-um-texto",true],
      ["Exercício 25 – Procurando uma string dentro de outra","exercicio-25-procurando-uma-string-dentro-de-outra",true],
      ["Exercício 26 – Primeira e última ocorrência de uma string","exercicio-26-primeira-e-ultima-ocorrencia-de-uma-string",true],
      ["Exercício 27 – Primeiro e último nome de uma pessoa","exercicio-27-primeiro-e-ultimo-nome-de-uma-pessoa",true],
    ]],
    ["Condições em Python (if..else)","condicoes-em-python-if-else", [
      ["Aula 10 – Condições (Parte 1)","condicoes-parte-1"],
      ["Exercício 28 – Jogo da Adivinhação v.1.0","exercicio-28-jogo-da-adivinhacao-v-1-0",true],
      ["Exercício 29 – Radar eletrônico","exercicio-29-radar-eletronico",true],
      ["Exercício 30 – Par ou Ímpar?","exercicio-30-par-ou-impar",true],
      ["Exercício 31 – Custo da Viagem","exercicio-30-custo-da-viagem",true],
      ["Exercício 32 – Ano Bissexto","exercicio-32-ano-bissexto",true],
      ["Exercício 33 – Maior e menor valores","exercicio-33-maior-e-menor-valores",true],
      ["Exercício 34 – Aumentos múltiplos","exercicio-34-aumentos-multiplos",true],
      ["Exercício 35 – Analisando Triângulo v1.0","exercicio-35-analisando-triangulo-v1-0",true],
    ]],
    ["Adicionando cores ao Python","adicionando-cores-ao-python", [
      ["Aula 11 – Cores no Terminal","cores-no-terminal"],
    ]],
  ]],
  ["Controle de fluxo", "python-3-mundo-2", [
    ["Introdução ao Mundo 2","introducao-ao-mundo-2", [
      ["Aula 11 – Dicas e Regras","aula-11-dicas-e-regras"],
    ]],
    ["Condições em Python (if..elif)","condicoes-em-python-if-elif", [
      ["Aula 12 – Condições Aninhadas","condicoes-aninhadas"],
      ["Exercício 36 – Aprovando Empréstimo","exercicio-36-aprovando-emprestimo",true],
      ["Exercício 37 – Conversor de Bases Numéricas","exercicio-37-conversor-de-bases-numericas",true],
      ["Exercício 38 – Comparando números","exercicio-38-comparando-numeros",true],
      ["Exercício 39 – Alistamento Militar","exercicio-39-alistamento-militar",true],
      ["Exercício 40 – Aquele clássico da Média","exercicio-40-aquele-classico-da-media",true],
      ["Exercício 41 – Classificando Atletas","exercicio-41-classificando-atletas",true],
      ["Exercício 42 – Analisando Triângulos v2.0","exercicio-42-analisando-triangulos-v2-0",true],
      ["Exercício 43 – Índice de Massa Corporal","exercicio-43-indice-de-massa-corporal",true],
      ["Exercício 44 – Gerenciador de Pagamentos","exercicio-44-gerenciador-de-pagamentos",true],
      ["Exercício 45 – GAME: Pedra Papel e Tesoura","exercicio-45-game-pedra-papel-e-tesoura",true],
    ]],
    ["Repetições em Python (for)","repeticoes-em-python-for", [
      ["Aula 13 – Estrutura de repetição for","estrutura-de-repeticao-for-2"],
      ["Exercício 46 – Contagem regressiva","exercicio-46-contagem-regressiva",true],
      ["Exercício 47 – Contagem de pares","exercicio-47-contagem-de-pares",true],
      ["Exercício 48 – Soma ímpares múltiplos de três","exercicio-48-soma-impares-multiplos-de-tres",true],
      ["Exercício 49 – Tabuada v.2.0","exercicio-49-tabuada-v-2-0",true],
      ["Exercício 50 – Soma dos pares","exercicio-50-soma-dos-pares",true],
      ["Exercício 51 – Progressão Aritmética","exercicio-51-progressao-aritmetica",true],
      ["Exercício 52 – Números primos","exercicio-52-numeros-primos",true],
      ["Exercício 53 – Detector de Palíndromo","exercicio-53-detector-de-palindromo",true],
      ["Exercício 54 – Grupo da Maioridade","exercicio-54-grupo-da-maioridade",true],
      ["Exercício 55 – Maior e menor da sequência","exercicio-55-maior-e-menor-da-sequencia",true],
      ["Exercício 56 – Analisador completo","exercicio-56-analisador-completo",true],
    ]],
    ["Repetições em Python (while)","repeticoes-em-python-while", [
      ["Aula 14 – Estrutura de repetição while","aula-14-estrutura-de-repeticao-while"],
      ["Exercício 57 – Validação de Dados","exercicio-57-validacao-de-dados",true],
      ["Exercício 58 – Jogo da Adivinhação v2.0","exercicio-58-jogo-da-adivinhacao-v2-0",true],
      ["Exercício 59 – Criando um Menu de Opções","exercicio-59-criando-um-menu-de-opcoes",true],
      ["Exercício 60 – Cálculo do Fatorial","exercicio-60-calculo-do-fatorial",true],
      ["Exercício 61 – Progressão Aritmética v2.0","exercicio-61-progressao-aritmetica-v2-0",true],
      ["Exercício 62 – Super Progressão Aritmética v3.0","exercicio-62-super-progressao-aritmetica-v3-0",true],
      ["Exercício 63 – Sequência de Fibonacci v1.0","exercicio-63-sequencia-de-fibonacci-v1-0",true],
      ["Exercício 64 – Tratando vários valores v1.0","exercicio-64-tratando-varios-valores-v1-0",true],
      ["Exercício 65 – Maior e Menor valores","exercicio-65-maior-e-menor-valores",true],
      ["Aula 15 – Interrompendo repetições while","aula-15-interrompendo-repeticoes-while"],
      ["Exercício 66 – Vários números com flag","exercicio-66-varios-numeros-com-flag",true],
      ["Exercício 67 – Tabuada v3.0","exercicio-67-tabuada-v3-0",true],
      ["Exercício 68 – Jogo do Par ou Ímpar","exercicio-68-jogo-do-par-ou-impar",true],
      ["Exercício 69 – Análise de dados do grupo","exercicio-69-analise-de-dados-do-grupo",true],
      ["Exercício 70 – Estatísticas em produtos","exercicio-70-estatisticas-em-produtos",true],
      ["Exercício 71 – Simulador de Caixa Eletrônico","exercicio-71-simulador-de-caixa-eletronico",true],
    ]],
  ]],
  ["Estruturas de dados e funções", "python-3-mundo-3", [
    ["Tuplas em Python","tuplas-em-python", [
      ["Aula 16 – Tuplas","tuplas"],
      ["Exercício 72 – Número por Extenso","exercicio-72-numero-por-extenso",true],
      ["Exercício 73 – Tuplas com Times de Futebol","exercicio-73-tuplas-com-times-de-futebol",true],
      ["Exercício 74 – Maior e menor valores em Tupla","exercicio-74-maior-e-menor-valores-em-tupla",true],
      ["Exercício 75 – Análise de dados em uma Tupla","exercicio-75-analise-de-dados-em-uma-tupla",true],
      ["Exercício 76 – Lista de Preços com Tupla","exercicio-76-lista-de-precos-com-tupla",true],
      ["Exercício 77 – Contando vogais em Tupla","exercicio-77-contando-vogais-em-tupla",true],
    ]],
    ["Listas em Python","listas-em-python", [
      ["Aula 17 – Listas (Parte 1)","listas-parte-1"],
      ["Exercício 78 – Maior e Menor valores na Lista","exercicio-78-maior-e-menor-valores-na-lista",true],
      ["Exercício 79 – Valores únicos em uma Lista","exercicio-79-valores-unicos-em-uma-lista",true],
      ["Exercício 80 – Lista ordenada sem repetições","exercicio-80-lista-ordenada-sem-repeticoes",true],
      ["Exercício 81 – Extraindo dados de uma Lista","exercicio-81-extraindo-dados-de-uma-lista",true],
      ["Exercício 82 – Dividindo valores em várias listas","exercicio-82-dividindo-valores-em-varias-listas",true],
      ["Exercício 83 – Validando expressões matemáticas","exercicio-83-validando-expressoes-matematicas",true],
      ["Aula 18 – Listas (Parte 2)","listas-parte-2"],
      ["Exercício 84 – Lista composta e análise de dados","exercicio-84-lista-composta-e-analise-de-dados",true],
      ["Exercício 85 – Listas com pares e ímpares","exercicio-85-listas-com-pares-e-impares",true],
      ["Exercício 86 – Matriz em Python","exercicio-86-matriz-em-python",true],
      ["Exercício 87 – Mais sobre Matriz em Python","exercicio-87-mais-sobre-matriz-em-python",true],
      ["Exercício 88 – Palpites para a Mega Sena","exercicio-88-palpites-para-a-mega-sena",true],
      ["Exercício 89 – Boletim com listas compostas","exercicio-89-boletim-com-listas-compostas",true],
    ]],
    ["Dicionários em Python","dicionarios-em-python", [
      ["Aula 19 – Dicionários","dicionarios"],
      ["Exercício 90 – Dicionário em Python","exercicio-90-dicionario-em-python",true],
      ["Exercício 91 – Jogo de Dados em Python","exercicio-91-jogo-de-dados-em-python",true],
      ["Exercício 92 – Cadastro de Trabalhador em Python","exercicio-92-cadastro-de-trabalhador-em-python",true],
      ["Exercício 93 – Cadastro de Jogador de Futebol","exercicio-93-cadastro-de-jogador-de-futebol",true],
      ["Exercício 94 – Unindo dicionários e listas","exercicio-94-unindo-dicionarios-e-listas",true],
      ["Exercício 95 – Aprimorando os Dicionários","exercicio-95-aprimorando-os-dicionarios",true],
    ]],
    ["Funções em Python","funcoes-em-python", [
      ["Aula 20 – Funções (Parte 1)","funcoes-parte-1"],
      ["Exercício 96 – Função que calcula área","exercicio-96-funcao-que-calcula-area",true],
      ["Exercício 97 – Um print especial","exercicio-97-um-print-especial",true],
      ["Exercício 98 – Função de Contador","exercicio-98-funcao-de-contador",true],
      ["Exercício 99 – Função que descobre o maior","exercicio-99-funcao-que-descobre-o-maior",true],
      ["Exercício 100 – Funções para sortear e somar","exercicio-100-funcoes-para-sortear-e-somar",true],
      ["Aula 21 – Funções (Parte 2)","funcoes-parte-2"],
      ["Exercício 101 – Funções para votação","exercicio-101-funcoes-para-votacao",true],
      ["Exercício 102 – Função para Fatorial","exercicio-102-funcao-para-fatorial",true],
      ["Exercício 103 – Ficha do Jogador","exercicio-103-ficha-do-jogador",true],
      ["Exercício 104 – Validando entrada de dados em Python","exercicio-104-validando-entrada-de-dados-em-python",true],
      ["Exercício 105 – Analisando e gerando Dicionários","exercicio-105-analisando-e-gerando-dicionarios",true],
      ["Exercício 106 – Interactive helping system in Python","exercicio-106-interactive-helping-system-in-python",true],
    ]],
    ["Modularização em Python","modularizacao-em-python", [
      ["Aula 22 – Módulos e Pacotes","modulos-e-pacotes"],
      ["Exercício 107 – Exercitando módulos em Python","exercicio-107-exercitando-modulos-em-python",true],
      ["Exercício 108 – Formatando Moedas em Python","exercicio-108-formatando-moedas-em-python",true],
      ["Exercício 109 – Formatando Moedas em Python","exercicio-109-formatando-moedas-em-python-2",true],
      ["Exercício 110 – Reduzindo ainda mais seu programa","exercicio-110-reduzindo-ainda-mais-seu-programa",true],
      ["Exercício 111 – Transformando módulos em pacotes","exercicio-111-transformando-modulos-em-pacotes",true],
      ["Exercício 112 – Entrada de dados monetários","exercicio-112-entrada-de-dados-monetarios",true],
    ]],
    ["Tratamento de Erros em Python","tratamento-de-erros-em-python", [
      ["Aula 23 – Tratamento de Erros e Exceções","aula-23-tratamento-de-erros-e-excecoes"],
      ["Exercício 113 – Funções aprofundadas em Python","exercicio-113-funcoes-aprofundadas-em-python",true],
      ["Exercício 114 – Site está acessível?","exercicio-114-site-esta-acessivel",true],
      ["Exercício 115a – Criando um menu","exercicio-115a",true],
      ["Exercício 115b – Arquivos com Python","exercicio-115b-arquivos-com-python",true],
      ["Exercício 115c – Finalizando o projeto","exercicio-115c-finalizando-o-projeto",true],
    ]],
  ]],
  ["Orientação a objetos", "python-3-mundo-4-40-horas", [
    ["Programação orientada a objetos","mundo-4", [
      ["Python Orientado a Objetos: O Guia Definitivo para Iniciantes – Onde está o Mundo 4 de Python?","python-orientado-a-objetos-o-guia-definitivo-para-iniciantes-onde-esta-o-mundo-4-de-python"],
      ["Crise do Software: O motivo do surgimento da POO","crise-do-software-o-motivo-do-surgimento-da-poo"],
      ["Por que Aprender POO em Python? Entenda as Principais Vantagens","por-que-aprender-poo-em-python-entenda-as-principais-vantagens"],
      ["POO para Iniciantes: Guia Definitivo – Classes, Objetos, Atributos, etc","poo-para-iniciantes-guia-definitivo-classes-objetos-atributos-etc"],
      ["PyCharm mudou! Saiba como treinar Python no PC, celular e tablet","pycharm-mudou-saiba-como-treinar-python-no-pc-celular-e-tablet"],
      ["Python Orientado a Objetos: Criando Classes e Objetos na Prática","python-orientado-a-objetos-criando-classes-e-objetos-na-pratica"],
      ["Melhorando Classes e Criando uma Conta Bancária na Prática","melhorando-classes-e-criando-uma-conta-bancaria-na-pratica"],
      ["Rich no Python: Cores, Emojis, Tabelas e Debug Muito Mais Bonitos","rich-no-python-cores-emojis-tabelas-e-debug-muito-mais-bonitos"],
      ["Aprenda Programação Orientada a Objetos com Desafios em Python","aprenda-programacao-orientada-a-objetos-com-desafios-em-python",true],
      ["Classes, Objetos e Atributos","classes-objetos-e-atributos",true],
      ["Sistema de Produtos com Programação Orientada a Objetos","sistema-de-produtos-com-programacao-orientada-a-objetos",true],
      ["Criando um Sistema de Análise de Churrasco com Python","criando-um-sistema-de-analise-de-churrasco-com-python",true],
      ["Livro com Validação de Limite de Páginas","livro-com-validacao-de-limite-de-paginas",true],
      ["Criei uma Classe GAMER em Python e organizei os jogos favoritos","criei-uma-classe-gamer-em-python-e-organizei-os-jogos-favoritos",true],
      ["Desenvolvi uma CANETA que escreve colorido em Python","desenvolvi-uma-caneta-que-escreve-colorido-em-python",true],
      ["Controle Remoto em Python","controle-remoto-em-python",true],
      ["Herança em Python explicada como nunca fizeram","heranca-em-python-explicada-como-nunca-fizeram"],
      ["Abstração um dos Pilares Centrais da Programação Orientada a Objetos","abstracao-um-dos-pilares-centrais-da-programacao-orientada-a-objetos"],
      ["Desafios de Herança, Abstração e Classes","desafios-de-heranca-abstracao-e-classes",true],
      ["Esse exercício de polígonos vai quebrar sua lógica (ou evoluir)","esse-exercicio-de-poligonos-vai-quebrar-sua-logica-ou-evoluir",true],
      ["Programei uma MÁQUINA DE CAFÉ","programei-uma-maquina-de-cafe",true],
      ["Programei um sistema de FRETE com POO","programei-um-sistema-de-frete-com-poo",true],
      ["Criei um sistema que calcula salário automaticamente","criei-um-sistema-que-calcula-salario-automaticamente",true],
      ["Criei um SISTEMA DE BATALHA RPG em Python","criei-um-sistema-de-batalha-rpg-em-python",true],
      ["Encapsulamento: público, protegido e privado (Parte 1)","encapsulamento-publico-protegido-e-privado-parte-1"],
      ["Encapsulamento: Getters, Setters e @Property (Parte2)","encapsulamento-getters-setters-e-property-parte2"],
      ["DOMINE Encapsulamento em Python com Getters, Setters e 6 Projetos Reais","domine-encapsulamento-em-python-com-getters-setters-e-6-projetos-reais",true],
      ["Termostato Inteligente com Encapsulamento e Try/Except","termostato-inteligente-com-encapsulamento-e-try-except",true],
      ["Crie um Diário Secreto com Encapsulamento e Senha","crie-um-diario-secreto-com-encapsulamento-e-senha",true],
      ["Criptografia de Senhas com SHA-256, Hashlib e Encapsulamento","criptografia-de-senhas-com-sha-256-hashlib-e-encapsulamento",true],
      ["Criando uma Classe Retângulo com Encapsulamento","criando-uma-classe-retangulo-com-encapsulamento",true],
      ["Como Proteger uma Conta Bancária com Hash SHA-256","como-proteger-uma-conta-bancaria-com-hash-sha-256",true],
      ["Classes Aluno e Professor Utilizando Herança","classes-aluno-e-professor-utilizando-heranca",true],
      ["Polimorfismo em Python: Override, Overload e Duck Typing Explicados","polimorfismo-em-python-override-overload-e-duck-typing-explicados"],
      ["Operator Overloading em Python: Personalizando Operadores na Prática","operator-overloading-em-python-personalizando-operadores-na-pratica"],
      ["7 Desafios de Polimorfismo em Python | POO na Prática","7-desafios-de-polimorfismo-em-python-poo-na-pratica",true],
      ["Criando Funcionários com Herança e Polimorfismo","criando-funcionarios-com-heranca-e-polimorfismo",true],
      ["Simulando Arquivos PDF e DOC com Polimorfismo","simulando-arquivos-pdf-e-doc-com-polimorfismo",true],
      ["Criando um Sistema de Pagamentos com Polimorfismo","criando-um-sistema-de-pagamentos-com-polimorfismo",true],
      ["Criando Mensagens, Alertas e Erros com Polimorfismo","criando-mensagens-alertas-e-erros-com-polimorfismo",true],
      ["Criando um Carrinho de Compras com Agregação","criando-um-carrinho-de-compras-com-agregacao",true],
      ["Aprenda REGEX em Python Criando um Validador de Dados","aprenda-regex-em-python-criando-um-validador-de-dados",true],
      ["Criando um Exportador de Dados com Polimorfismo","criando-um-exportador-de-dados-com-polimorfismo",true],
      ["Banco de Dados com Python: Aprenda SQL do Zero","banco-de-dados-com-python-aprenda-sql-do-zero"],
      ["Banco de Dados com Python: SQLite, Consultas e SQL Injection","banco-de-dados-com-python-sqlite-consultas-e-sql-injection"],
      ["Tratamento de Datas e Cálculo de Idade com SQLite","tratamento-de-datas-e-calculo-de-idade-com-sqlite",true],
      ["O Que é CRUD? Aprenda a Criar um Sistema com Python","o-que-e-crud-aprenda-a-criar-um-sistema-com-python"],
      ["Aprenda o C de Create: Criando um Cadastro de Pessoas","aprenda-o-c-de-create-criando-um-cadastro-de-pessoas",true],
      ["Aprenda o R de Read: Como Listar e Buscar Pessoas em Python","aprenda-o-r-de-read-como-listar-e-buscar-pessoas-em-python",true],
      ["Excluindo Registros com Segurança usando SQLite","excluindo-registros-com-seguranca-usando-sqlite",true],
    ]],
  ]],
];

export const studyWorlds: StudyWorld[] = catalog.map(([title, slug, groups], index) => {
  const url = 'https://www.cursoemvideo.com/curso/' + slug + '/';
  const number = index + 1;

  return {
    number,
    title,
    url,
    groups: groups.map(([groupTitle, path, items]) => ({
      id: path,
      title: groupTitle,
      items: items.map(([itemTitle, itemSlug, exercise]) => ({
        id: number + '-' + itemSlug,
        title: itemTitle,
        url: url + 'aulas/' + path + '/modulos/' + itemSlug + '/',
        kind: exercise ? 'exercise' : 'lesson',
      })),
    })),
  };
});

export const studyItems = studyWorlds.flatMap((world) => world.groups.flatMap((group) => group.items));
export const itemsById = new Map(studyItems.map((item) => [item.id, item]));

# ⚔️ Inventário Arcano de Valdrik

Projeto desenvolvido durante as aulas de **Desenvolvimento Web do SENAI**, utilizando **HTML, CSS e JavaScript** para criar um sistema de gerenciamento de inventário inspirado em jogos RPG.

A aplicação simula a mochila de um personagem, permitindo adicionar itens, visualizar informações, aplicar filtros, calcular valores e identificar itens com estoque baixo.

O projeto foi desenvolvido com foco na prática de **JavaScript, manipulação do DOM, arrays, objetos, classes e lógica de programação**.

## 🚀 Funcionalidades

### 🧙 Gerenciamento de itens

O usuário pode cadastrar novos itens informando:

* Nome;
* Preço;
* Categoria;
* Quantidade;
* Imagem.

Os dados são transformados em objetos da classe `Item` e adicionados dinamicamente ao inventário.

### 💰 Cálculo de valores

Cada item possui um método `calcularSubtotal()`, responsável por calcular:

**Preço × Quantidade**

Também é possível calcular o patrimônio total do inventário em peças de ouro.

### 🏷️ Sistema de desconto

A função **Pechincha Arcana** aplica automaticamente um desconto de **10%** nos preços dos itens utilizando o método `.map()`.

O projeto cria uma nova representação dos itens com os valores atualizados sem alterar diretamente os objetos originais.

### 🧪 Filtro por categoria

A **Visão Alquímica** permite visualizar somente os itens pertencentes à categoria **Poções**, utilizando `.filter()`.

Também existe uma opção para remover os filtros e retornar à visualização completa do inventário.

### ⚠️ Sistema de alerta de estoque

Itens com quantidade inferior a **3 unidades** recebem uma indicação visual de estoque baixo com a mensagem **"ACABANDO!"**.

Essa regra é aplicada dinamicamente durante a renderização dos itens.

### 📐 Monitoramento da janela

A aplicação identifica as dimensões atuais da janela do navegador utilizando `window.innerWidth` e `window.innerHeight`.

Essas informações são atualizadas quando o tamanho da janela é alterado.

### 🛡️ Validação lógica

O sistema possui uma condição de proteção para o cálculo do patrimônio:

* O inventário precisa possuir itens;
* A largura da tela precisa ser superior a 480px.

Caso alguma dessas condições não seja atendida, uma mensagem de erro é exibida ao usuário.

## 🛠️ Tecnologias utilizadas

* **HTML5**
* **CSS3**
* **JavaScript**
* **DOM**
* **Arrays**
* **Objetos**
* **Classes**
* **Métodos `.map()` e `.filter()`**
* **Estruturas condicionais**
* **Eventos**
* **Manipulação dinâmica de elementos HTML**

## 📂 Estrutura do projeto

```text
RPG/
│
└── RPG-project/
    │
    ├── index.html
    ├── script.js
    ├── style.css
    │
    ├── img-1.png
    ├── img-2.png
    ├── img-3.png
    └── img-4.png
```

A estrutura principal é composta pelo `index.html`, responsável pela estrutura da aplicação, `style.css`, responsável pela apresentação visual, e `script.js`, que concentra as classes, dados, regras e interações do sistema.

## 🧠 Conceitos de programação aplicados

Este projeto foi utilizado para praticar conceitos importantes de JavaScript, incluindo:

* Criação e utilização de classes;
* Instanciação de objetos;
* Manipulação de arrays;
* Criação de métodos;
* Manipulação do DOM;
* Eventos de formulário;
* Eventos de janela;
* Estruturas condicionais;
* Operador ternário;
* Laços de repetição;
* `.map()`;
* `.filter()`;
* Conversão e tipagem de valores;
* Renderização dinâmica de elementos.

## 🎯 Objetivo

O objetivo do projeto foi transformar conceitos de programação em uma aplicação web interativa, utilizando uma temática de RPG para tornar o exercício mais próximo de uma aplicação real.

Além da construção da interface, o projeto buscou desenvolver a capacidade de **modelar dados, criar regras de negócio e fazer a interface responder dinamicamente às ações do usuário**.

## 📚 Principais aprendizados

Durante o desenvolvimento, foram praticados conceitos fundamentais para o desenvolvimento de software, principalmente:

* Organização de dados;
* Criação de regras de negócio;
* Resolução de problemas;
* Manipulação de informações em memória;
* Desenvolvimento de interfaces interativas;
* Pensamento lógico;
* JavaScript aplicado a uma aplicação real.

## 👨‍💻 Autor

**Yago Dinato da Silva**

Estudante de **Análise e Desenvolvimento de Sistemas**.

🔗 GitHub: https://github.com/YagoDinato

---

⭐ Projeto desenvolvido para fins acadêmicos e de aprendizado em Desenvolvimento Web.

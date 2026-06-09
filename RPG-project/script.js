/* Projeto: Sistema de Inventário Arcano de Valdrik
  Autor: YAGO DINATO DA SILVA
  Descrição: Manipulação de DOM, Arrays, Objetos e Lógica para simular um inventário RPG.
*/

// ==========================================
// REQUISITO 1: A Forja dos Itens
// ==========================================

// 1.1 e 1.2 - Molde Estruturado e Atributos
class Item {
    constructor(id, nome, preco, categoria, quantidade, imagem) {
        this.id = id;
        this.nome = nome;
        this.preco = preco;
        this.categoria = categoria;
        this.quantidade = quantidade;
        this.imagem = imagem;
    }

    // 1.3 - Método Interno
    calcularSubtotal() {
        return this.preco * this.quantidade;
    }
}

// 1.4 - Inventário Inicial Imutável
const inventarioOriginal = [
    new Item(1, "Espada de Aço Valiriano", 500, "Armas", 1, "img-1.png"),
    new Item(2, "Escudo de Carvalho", 180, "Escudos", 4, "img-2.png"),
    new Item(3, "Poção de Cura Maior", 50, "Poções", 10, "img-3.png"),
    new Item(4, "Elixir de Mana Azul", 75, "Poções", 2, "img-4.png")
];

// Estado atual do inventário de Valdrik (mutável para adicionar itens e filtros)
let inventarioExibicao = [...inventarioOriginal];

// ==========================================
// CAPTURA DE ELEMENTOS DO DOM
// ==========================================
const mochilaContainer = document.getElementById('mochilaContainer');
const formAdicionar = document.getElementById('formAdicionar');
const painelJanela = document.getElementById('dimensoesTela');
const btnPechincha = document.getElementById('btnPechincha');
const btnFiltroPocoes = document.getElementById('btnFiltroPocoes');
const btnMostrarTodos = document.getElementById('btnMostrarTodos');
const btnContarOuro = document.getElementById('btnContarOuro');
const mensagemErro = document.getElementById('mensagemErro');
const painelOuro = document.getElementById('painelOuro');
const valorTotalOuro = document.getElementById('valorTotalOuro');

// ==========================================
// REQUISITO 2: Ações de Valdrik
// ==========================================

// 2.3 - Sensor de Janela (onresize)
window.onresize = function() {
    const largura = window.innerWidth;
    const altura = window.innerHeight;
    painelJanela.innerText = `${largura}px x ${altura}px`;
};
// Chama a função uma vez no carregamento para preencher o valor inicial
window.onresize();

// 2.1 - Habilidade "Comprar e Guardar"
formAdicionar.addEventListener('submit', function(evento) {
    evento.preventDefault(); // Bloqueia o recarregamento da página

    // Captura de valores
    const nome = document.getElementById('inputNome').value;
    const categoria = document.getElementById('inputCategoria').value;
    const imagem = document.getElementById('inputImagem').value;

    // 2.2 - Sanitização e Tipagem
    const preco = Number(document.getElementById('inputPreco').value);
    const quantidade = Number(document.getElementById('inputQuantidade').value);

    // Criação do novo item
    const novoId = inventarioExibicao.length + 1;
    const novoItem = new Item(novoId, nome, preco, categoria, quantidade, imagem);

    inventarioExibicao.push(novoItem);
    desenharMochilaNaTela(inventarioExibicao);
    
    // Limpa o formulário
    formAdicionar.reset(); 
});

// ==========================================
// REQUISITO 3 e 4: Feitiços e Leis do Reino
// ==========================================

// 3.1 - Exibição por Esteira Mágica
function desenharMochilaNaTela(arrayItens) {
    mochilaContainer.innerHTML = ''; // Limpa o baú antes de redesenhar

    arrayItens.forEach(item => {
        const divCartao = document.createElement('div');
        divCartao.classList.add('cartao-item');

        // 4.1 - Sentido de Escassez (Alerta em Tempo Real)
        if (item.quantidade < 3) {
            divCartao.classList.add('critico');
        }

        // 4.2 - Tag de Perigo (Operador Ternário)
        const tagAlerta = item.quantidade < 3 ? '<span class="tag-perigo">ACABANDO!</span>' : '';

        // Monta a estrutura HTML interna do cartão
        divCartao.innerHTML = `
            ${tagAlerta}
            <img src="${item.imagem}" alt="${item.nome}" onerror="this.src='https://via.placeholder.com/150/000000/FFFFFF/?text=Sem+Imagem'">
            <h3>${item.nome}</h3>
            <p><strong>Categoria:</strong> ${item.categoria}</p>
            <p><strong>Preço:</strong> ${item.preco.toFixed(2)} Ouro</p>
            <p><strong>Qtd:</strong> ${item.quantidade}</p>
            <p><strong>Subtotal:</strong> ${item.calcularSubtotal().toFixed(2)} Ouro</p>
        `;

        mochilaContainer.appendChild(divCartao);
    });
}

// 3.2 - Pechincha Arcana (.map())
btnPechincha.addEventListener('click', () => {
    // Cria um novo array sem alterar os objetos originais instanciados
    const inventarioComDesconto = inventarioExibicao.map(item => {
        return new Item(
            item.id, 
            item.nome, 
            item.preco * 0.9, // Reduz o preço em 10%
            item.categoria, 
            item.quantidade, 
            item.imagem
        );
    });
    
    desenharMochilaNaTela(inventarioComDesconto);
});

// 3.3 - Visão Alquímica (.filter())
btnFiltroPocoes.addEventListener('click', () => {
    const apenasPocoes = inventarioExibicao.filter(item => item.categoria === "Poções");
    desenharMochilaNaTela(apenasPocoes);
});

// Botão extra para resetar os filtros e mostrar a mochila normal
btnMostrarTodos.addEventListener('click', () => {
    desenharMochilaNaTela(inventarioExibicao);
});

// 4.3 e 4.4 - Contagem de Ouro e Trava Lógica
btnContarOuro.addEventListener('click', () => {
    // Oculta mensagens anteriores
    mensagemErro.classList.add('oculto');
    painelOuro.classList.add('oculto');

    // 4.4 - Trava de Proteção Lógica (&&)
    if (inventarioExibicao.length > 0 && window.innerWidth > 480) {
        
        let total = 0;
        
        // 4.3 - Contagem de Ouro (Loop Clássico)
        for (let i = 0; i < inventarioExibicao.length; i++) {
            total += inventarioExibicao[i].calcularSubtotal();
        }

        valorTotalOuro.innerText = total.toFixed(2);
        painelOuro.classList.remove('oculto');
        
    } else {
        // Desvio de fluxo para estado de erro
        mensagemErro.innerText = "Erro: Tela muito pequena para abrir o baú ou baú vazio!";
        mensagemErro.classList.remove('oculto');
    }
});

// Inicialização: Desenha a mochila assim que a página carrega
desenharMochilaNaTela(inventarioExibicao);
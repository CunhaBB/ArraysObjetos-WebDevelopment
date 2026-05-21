// objetos

const produto = {
    //chave: valor, -> caracteristica: valor;
    nome: "Mouse Gamer", 
    preco: 89.90,
    categoria: "Informática",
}
console.log(produto);
console.log(produto.nome);

//arrays
//const nomes = [1,8.6, 'texto', true, [], {}]
const nomes = ['ana', "carlos", "mariana"]
//uma lista guarda as informaçoes em indices -> 0, ...
console.log(nomes);
console.log(nomes[2]);

const produtos = [
    {
        nome: "Teclado mecanico", 
        preco: 199.90, 
        categoria:"Informática"
    },
    {
        nome: "Cadeira Gamer", 
        preco: 899.90, 
        categoria:"Móveis"
    },
    {
        nome: "Monitor 144hz", 
        preco: 749.90, 
        categoria:"Informática"
    }
]

produtos.forEach((produto) =>{
    console.log(produto.nome);
});

produtos.forEach((produto) =>{
    console.log(`${produto.nome} - R$ ${produto.preco.toFixed(2)}`);
});

// const listaProdutos = document.createElement("div");
// const listaProdutos = document.addEventListener('click', () => {});
// const listaProdutos = document.getElementsByClassName("classe")
// const listaProdutos = document.querySelector('p #lista-produos . classe')
// const listaProdutos = document.querySelectorAll('p #lista-produos . classe')
// const listaProdutos = document.getElementsByTagName('div')

const listaProdutos = document.getElementById('lista-produtos');

produtos.forEach((produto) =>{
    listaProdutos.innerHTML += `
        <div class="card">
            <h2>${produto.nome}</h2>
            <p><strong>Preço:</strong> R$ ${produto.preco}</p>
            <p><strong>Categoria:</strong> R$ ${produto.categoria}</p>
        </div>
    `;
});
//para fazer mais de uma vez tem que colocar o + antes do =
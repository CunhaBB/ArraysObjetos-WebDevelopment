const alunos = [
    {
        nome: "Carlos", 
        idade: 20, 
        curso:"Ciência da Computação",
        nota: 8.5
    },
    {
        nome: "Joseph", 
        idade: 19, 
        curso:"Eng. da Computação",
        nota: 9.0
    },
    {
        nome: "Cleiton", 
        idade: 18, 
        curso:"Ciencia de Dados",
        nota: 7.5
    },
    {
        nome: "Lincolm", 
        idade: 21, 
        curso:"Eng. de Software",
        nota: 6.0
    },
    
]

const listaAlunos = document.getElementById('lista-alunos');

alunos.forEach((aluno) => {
    const situacao = aluno.nota >=7? "Aprovado" : "Revisar Conteúdo"

    listaAlunos.innerHTML +=`
        <div class="card">
            <h2>${aluno.nome}</h2>
            <p><strong>Idade:</strong> ${aluno.idade}</p>
            <p><strong>Curso:</strong> ${aluno.curso}</p>
            <p><strong>Situação:</strong> ${situacao}</p>
        </div>
    `;
    
})
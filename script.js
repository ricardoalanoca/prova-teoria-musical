const quiz = document.getElementById("quiz");

quiz.addEventListener("submit", function(e){

e.preventDefault();

let score = 0;

const respostas = document.querySelectorAll(
'input[type="radio"]:checked'
);

respostas.forEach(resp=>{
score += Number(resp.value);
});

const total = 3;

const porcentagem =
Math.round((score/total)*100);

const nome =
document.getElementById("nome").value;

let mensagem;

if(porcentagem >= 70){
mensagem = "✅ APROVADO";
}else{
mensagem = "❌ REPROVADO";
}

document.getElementById("resultado").innerHTML = `
<h2>${nome}</h2>
<p>Acertos: ${score}/${total}</p>
<p>Nota: ${porcentagem}%</p>
<p>${mensagem}</p>
`;

window.scrollTo({
top:document.body.scrollHeight,
behavior:"smooth"
});

});
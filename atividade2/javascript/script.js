function validar(){
    const idade = document.getElementById('idade').value;
    const nivel = document.getElementById('nivel').value;
    const msg = document.getElementById('mensagem');

    if (idade >= 16 && nivel > 5){
        msg.innerText = "Inscrição aceita: Categoria PRO";
        msg.style.color = "green"; 
    } else if(idade >= 16 && nivel <= 5){
        msg.innerText = "Inscrição aceita: Categoria Iniciante";
        msg.style.color = "blue";
    } else {
        msg.innerText = "Inscrição recusada: Idade mínima 16 anos";
        msg.style.color = "red";
    }
}

// DESAFIO 1

function validar1(){
    const senha1 = document.getElementById('senha1').value;
    const senha2 = document.getElementById('senha2').value;
    const msg = document.getElementById('mensagem');

    if (senha1.length >= 8){
        if (senha1 === senha2){
            msg.innerText = "Inscrição aceita";
            msg.style.color = "green";
        } else {
            msg.innerText = "Suas senhas não correspondem";
            msg.style.color = "red";
        }
    } else {
        msg.innerText = "Sua senha deve ter no mínimo 8 caracteres";
        msg.style.color = "red";
    }
}
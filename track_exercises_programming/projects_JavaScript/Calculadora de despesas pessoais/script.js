let total = 0;

// Formata o vakor para o formato monetário brasileiro: R$ 0,00
function formatar(numero) {
    return "R$ " + numero.toFixed(2).replace(".", ",");
}

function escreverDespesas() {
    const tipo = document.getElementById("tipo").value;
    const valor = Number(document.getElementById("amount").value);

    // Verifica se o valor é válido
    if (valor <= 0) {
        alert("Digite um valor válido.");
        return;
    }

    // Adiciona a despesa à lista
    let lista = document.getElementById("expense-list");
    lista.innerHTML += "<li><span>" + tipo + "</span><span>" + formatar(valor) + "</span></li>";

    // Soma o valor da despesa ao total e atualiza o elemento HTML correspondente
    total = total + valor;
    document.getElementById("total-expenses").innerHTML = formatar(total);

    // Limpa os campos do formulário
    document.getElementById("amount").value = "";
    document.getElementById("tipo").value = "";
} 


function calcular() {
    const salario = Number(document.getElementById("salario").value);

    const despesasFixas =
        Number(document.getElementById("aluguel").value) +
        Number(document.getElementById("energia").value) +
        Number(document.getElementById("internet").value);

    const despesasVariaveis =
        Number(document.getElementById("supermercado").value) +
        Number(document.getElementById("combustivel").value) +
        Number(document.getElementById("lazer").value);

    const totalDespesas = despesasFixas + despesasVariaveis;
    const saldo = salario - totalDespesas;

    document.getElementById("resultado").innerHTML = `
        <p><strong>Total de Despesas:</strong> R$ ${totalDespesas.toFixed(2)}</p>
        <p><strong>Saldo Disponível:</strong> R$ ${saldo.toFixed(2)}</p>
    `;
}

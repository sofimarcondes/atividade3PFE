function gerarTicket() {

    const nomeRaw = document.getElementById('input-nome').value.trim();

    // Validação
    if (nomeRaw.length < 3 || nomeRaw.split(' ').length < 2) {
        alert("Digite nome e sobrenome válidos!");
        return;
    }

    const nomeLimpo = nomeRaw.toUpperCase();
    const primeiroNome = nomeLimpo.split(' ')[0];
    const ultimoNome = nomeLimpo.split(' ')[nomeLimpo.split(' ').length - 1];

    const dataAtual = new Date();
    const dataPrazo = new Date();

    const diasUrgencia = parseInt(
        document.getElementById('select-urgencia').value
    );

    dataPrazo.setDate(dataAtual.getDate() + diasUrgencia);

    document.getElementById('out-nome').textContent =
        `${primeiroNome} ${ultimoNome}`;
    document.getElementById('out-data').textContent =
        dataAtual.toLocaleDateString('pt-BR');
    document.getElementById('out-prazo').textContent =
        dataPrazo.toLocaleDateString('pt-BR');
    document.getElementById('ticket-resultado').style.display = 'block';
}
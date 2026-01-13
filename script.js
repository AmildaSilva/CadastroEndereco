//1. Ouvir o evento de qundo o usuário sair do campo CEP
document.getElementById('cep').addEventListener('blur', function (evento) {
    const elemento = evento.target;
    const cepInformado = elemento.value;

    //2. Validar o CEP (apenas números e 8 dígitos)
    if (!(cepInformado.length === 8)) {
        return;
    }
    //3. Fazer a requisição para o ViaCEP
    //3.1 Promessa que fetch vai buscar os dados na URL
    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(resposta => resposta.json())
        .then(dados => {   //3.2 Preencher os campos do formulário com os dados do CEP
            if (!dados.erro) {
                document.getElementById('logradouro').value = dados.logradouro;
                document.getElementById('bairro').value = dados.bairro;
                document.getElementById('cidade').value = dados.localidade;
                document.getElementById('estado').value = dados.uf;

            } else {
                alert('CEP não encontrado');
            }

        })
        .catch(erro => console.error('Erro ao buscar o CEP:', erro));
}); 

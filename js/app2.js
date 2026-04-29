let carrinho = [];

function adicionar() {

    let itemSelecionado = document.getElementById('produto').value;
    let quantidade = Number(document.getElementById("quantidade").value);
    let campoTotal = document.getElementById('valor-total');
    let lista = document.getElementById("lista-produtos");

    if (quantidade <= 0) {
        alert("DÍGITE UMA QUANTIDADE INVÁLIDA")
        return
    }

    let partes = itemSelecionado.split(" - R$");
    let nomeproduto = partes[0];
    let valor = Number(partes[1]);

    let subtotal = valor * quantidade;

    let total = Number(campoTotal.innerHTML.replace("R$", ""))
    let novo = subtotal + total;


    let produtoexiste = carrinho.find(item => item.nome === nomeproduto)

    if (produtoexiste) {
        produtoexiste.quantidade += quantidade;
    } else {
        carrinho.push({
            nome: nomeproduto,
            quantidade: quantidade,
            preco: valor
        });
    }

    lista.innerHTML = ""

    carrinho.forEach(item => {

    let subtotalItem = item.quantidade * item.preco;

    
    lista.innerHTML += `
        <section class="carrinho__produtos__produto">
          <span class="texto-azul">${item.quantidade}x</span> ${item.nome} 
          <span class="texto-azul">R$${subtotalItem}</span>
        </section>`;
});

    

    campoTotal.innerText = `R$${novo}`;

}


function limpar(){
    let campoTotal = document.getElementById('valor-total');
      let lista = document.getElementById("lista-produtos");
       let quantidade = document.getElementById("quantidade");
    campoTotal.innerText = ''
    lista.innerText = ' '
    quantidade.value = ''
    carrinho = []
}
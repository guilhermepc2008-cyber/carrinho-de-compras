function adicionar() {
    let formulario = document.getElementById('produto').value;
    let quantidade = document.getElementById("quantidade").value
    let valortotal = document.getElementById('valor-total').innerText.replace("R$", "");
    let lista = document.getElementById("lista-produtos")
    let al = document.getElementById('valor-total');


    let valoratual = Number(valortotal);
    let calculo;
    let resultadoseparado;


    if (formulario == "Fone de ouvido - R$100") {
        calculo = (quantidade * 100) + valoratual
        resultadoseparado = quantidade * 100;
        al.innerText = "R$" + calculo;
        
        lista.innerHTML =    lista.innerHTML + `<section class="carrinho__produtos__produto">
          <span class="texto-azul">${quantidade}x</span> Fone de ouvido <span class="texto-azul">R$${resultadoseparado}</span>
        </section>`
    } else if (formulario == "Celular - R$1400") {
        calculo = (quantidade * 1400) + valoratual;
        al.innerText = "R$" + calculo;
           resultadoseparado = quantidade * 1400;
          lista.innerHTML =    lista.innerHTML + `<section class="carrinho__produtos__produto">
          <span class="texto-azul">${quantidade}x</span> Celular <span class="texto-azul">R$${resultadoseparado}</span>
        </section>`
    } else if (formulario== "Oculus VR - R$5000") {
        calculo = (quantidade * 5000) + valoratual;
           resultadoseparado = quantidade * 5000;
          lista.innerHTML =   lista.innerHTML + `<section class="carrinho__produtos__produto">
          <span class="texto-azul">${quantidade}x</span> óculos VR <span class="texto-azul">R$${resultadoseparado}</span>
        </section>`
        al.innerText = "R$" + calculo;
    }



}

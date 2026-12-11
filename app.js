/*
05 - Troca de imagens
*/

const fotoBebida = document.getElementById("foto-bebida")    /* foto principal */
const botoesBebida = document.querySelectorAll(".btn-bebida") /* todos os botões */ 

botoesBebida.forEach(function (botaoClicado) {
    botaoClicado.addEventListener("click", function() {
      console.log(botaoClicado)
      const novaFoto = botaoClicado.getAttribute("data-foto")
      const novaDescricao = botaoClicado.getAttribute("data-descricao")
      console.log(novaFoto)
      console.log(novaDescricao)  
      /* troca a imagem principal pela foto clicada */
      fotoBebida.setAttribute("src", novaFoto)
      fotoBebida.setAttribute("alt", novaDescricao)

      botoesBebida.forEach(function (outroBotao) {
        /* remove a classe ativo de todos os botões */
        outroBotao.classList.remove("ativo")
      })
           /* Adiciona a classe ativo apenas no botão clicado */
           botaoClicado.classList.add("ativo")

    })
    

})
/*
06 - FORMULÁRIO DE PEDIDO ONLINE
*/

// Pegar os campos do formulário
const formPedido = document.getElementById("form-pedido")
const campoItem = document.getElementById("item-pedido")
const listaPedido = document.getElementById("lista-pedido")
const totalPedido = document.getElementById("total-pedido")

// Criar uma função para calcular a quantidade de itens no pedido
function atualizarTotal(){

    // children = os <li> que estão dentro da <ul>
    const quantidade = listaPedido.children.length

    if(quantidade === 0){
        totalPedido.textContent = "Você está sem tarefas"
    }else{
        totalPedido.textContent = "Quantidade de tarefas: " + quantidade
    }
    if(quantidade >= 10){
      console.log("Deu certo!")
      campoItem.readOnly = true;
      totalPedido.textContent = "Você chegou no limite de tarefas " + quantidade
    }
}

// Quando o botão do formulário for clicado 
formPedido.addEventListener("submit", function (event) {
   event.preventDefault()       /* impede que o formulário recarregue a página */

// Recupera o texto digitado 
const textoDigitado = campoItem.value.trim()    /* trim() tira os espaços vazios das pontas */
if (textoDigitado === "" || textoDigitado.length < 3){
  campoItem.focus()
  return       // return interrompe a execução
} 




   // Cria o <li> e coloca o texto digitado nele
   const item = document.createElement("li")
   item.textContent = textoDigitado

   // Criar o botão de remover e colocar dentro do <li>
   const botaoRemover = document.createElement("button")
   botaoRemover.type = "button"
   botaoRemover.className = "btn-remover"
   botaoRemover.innerHTML = "<i class='bi bi-x-lg'></i>"
   item.appendChild(botaoRemover)
   
   // Remover o item quando clicado 
   botaoRemover.addEventListener("click", function () {
      item.remove()
      atualizarTotal()
   })

   // Insere o <li> com o texto dentro da <ul>
   listaPedido.appendChild(item)

   // Limpar o campo de digitação
   campoItem.value = ""
   campoItem.focus()                 /* colocar cursor de volta no campo */
   atualizarTotal() 
})
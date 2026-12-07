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
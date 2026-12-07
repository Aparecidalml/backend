import PromptSync from "prompt-sync"
const prompt = PromptSync()
console.log(` ## CARDÁPIO ##
    1- Burguer - R$ 19,50
    ...
    7- Caipira - R$ 22,50
    `)
let opcao = Number(prompt(`Digite de 1 a 7 para escolher 
                    seu pedido: `))
let qtdade = Number(prompt(`Digite a quantidade: `))
switch(opcao){
    case 1:
        console.log('Pedido: ', qtdade, 'Burger\n Total:', qtdade*19.50)
    break
    //...
    default:
        console.log('Número Inválido! Escolha de 1 a 7.')    
}
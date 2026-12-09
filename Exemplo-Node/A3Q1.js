import PromptSync from "prompt-sync"
const prompt = PromptSync()

let animais = ['Leão', 'Girafa', '...']
console.log('Lista de Animais: ', animais)
let qtade = Number(prompt('Quer inserir quantos animais? '))
for(let i = 1; i<=qtade; i++){
    animais.push(prompt('Digite o nome do animal: '))   
}

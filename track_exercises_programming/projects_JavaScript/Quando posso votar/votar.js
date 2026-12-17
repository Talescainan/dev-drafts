const readline = require('readline')

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question('Qual a sua idade? ', (resposta) => {
    const idade = Number(resposta)
    if (idade >= 16 && idade < 17) {
        console.log('Você pode votar, mas é opcional.')
        console.log('Caso você não vote, não sofrerá penalidades previstas em lei.')
    } else if (idade >= 18 && idade < 59) {
        console.log('Você pode votar, seu voto é obrigatório!')
        console.log('Caso você não vote, poderá sofrer penalidades previstas em lei.')
    } else if (idade >= 60) {
        console.log('Você pode votar, mas é opcional.')
        console.log('Caso você não vote, não sofrerá penalidades previstas em lei.')
    } else {
        console.log('Você ainda não pode votar.')
    }
    rl.close()
})
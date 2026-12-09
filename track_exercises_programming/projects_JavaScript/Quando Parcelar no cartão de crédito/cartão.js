const readline = require('readline')

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question('Qual o valor da compra? ', (resposta) => {
    const valorCompra = Number(resposta.replace(',', '.'))

    if (valorCompra > 1000 && valorCompra <= 10000) {
        console.log('Você pode parcelar em até 12x sem juros.')
        console.log('Seu valor por parcela será de R$' + (valorCompra / 12).toFixed(2))
    } else if (valorCompra > 200 && valorCompra <= 500) {
        console.log('Você pode parcelar em até 3x sem juros.')
        console.log('Seu valor por parcela será de R$' + (valorCompra / 3).toFixed(2))
    } else {
        console.log('Você não pode parcelar essa compra.')
    }

    rl.close()
})
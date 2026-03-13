class ContaBancaria{
    // O símbolo # torna o atributo privado
    #saldo = 0

    constructor(titular) {
        this.titular = titular
    }

    //Método para depositar
    depositar(valor) {
        if (valor > 0) {
            this.#saldo += valor
            console.log(`Deposito de R${valor} realizado`)
        }
    }

    //Método público para ver o saldo (somente leitura)
    get consultaSaldo() {
        return `Saldo atual: ${this.#saldo}`
    }
}

const minhaConta = new ContaBancaria("Advogado Paloma")
minhaConta.depositar(10000) 
console.log(minhaConta.consultaSaldo)
minhaConta.depositar(2500) 
console.log(minhaConta.consultaSaldo)
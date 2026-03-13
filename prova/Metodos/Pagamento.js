export class Pagamento{
    // -- Encapsulamento torna o campo privadao
    #valor

    constructor(valor) {
        if(this.constructor === Pagamento) {
            throw new Error("Classe abstrata não pode ser instanciada")
        }
        this.#valor = valor > 0 ? valor: 0
    }
    get valor() {
        return this.#valor
    }

    processar() {
        throw new Error("O método processar deve ser implementado.")
    }
}
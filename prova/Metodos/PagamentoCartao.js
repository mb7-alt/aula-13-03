import { Pagamento } from "./Pagamento.js"
export class PagamentoCartao extends Pagamento{
    constructor(valor,numeroCartao) {
        super(valor)
        this.numeroCartao = numeroCartao
    }

    //POLIMORFISMO
    processar() {
        console.log(`💳 [CARTÃO] cobrando R${this.valor} no cartão final ${this.numeroCartao.slice(-4)}`)
    }
}
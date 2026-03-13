import { Pagamento } from "./Pagamento.js"
export class PagamentoPix extends Pagamento{
    constructor(valor, ChavePix) {
        super(valor)
        this.ChavePix = ChavePix
    }

    //POLIMORFIEMO
    processar() {
        console.log(`📱 [PIX] Gerando QR Code do R${this.valor} para: ${this.ChavePix}`)
    }
}
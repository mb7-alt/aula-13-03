import { PagamentoPix } from "./Metodos/PagamentoPIX.js"
import { PagamentoCartao } from "./Metodos/PagamentoCartao.js"
const carrinhoDeCompras = [
    new PagamentoPix(150.00, "financeiro@loja.com"),
    new PagamentoCartao(450.00, "4444-5555-6666-7777"),
    new PagamentoPix(25.00, "venda@loja.com")
]


carrinhoDeCompras.forEach(Pagamento => {
    Pagamento.processar()
})
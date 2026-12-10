import { useState } from 'react'
import Contador from './components/Contador/Contador'
import CardapioItem from './components/CardapioItem/CardapioItem'
import Pedido from './components/Pedido/Pedido'
import Checkout from './components/Checkout/Checkout'
import { cardapio } from './data/cardapio'

function App() {
  const [pedido, setPedido] = useState([])
  const [confirmacao, setConfirmacao] = useState(null)

  function adicionar(item) {
    setConfirmacao(null)
    setPedido((atual) => {
      const existe = atual.find((p) => p.id === item.id)
      if (existe) {
        // objeto novo com a quantidade atualizada (sem mutar)
        return atual.map((p) => (p.id === item.id ? { ...p, quantidade: p.quantidade + 1 } : p))
      }
      // array novo: itens antigos + o novo
      return [...atual, { ...item, quantidade: 1 }]
    })
  }

  function diminuir(id) {
    setPedido((atual) =>
      atual
        .map((p) => (p.id === id ? { ...p, quantidade: p.quantidade - 1 } : p))
        .filter((p) => p.quantidade > 0),
    )
  }

  function remover(id) {
    setPedido((atual) => atual.filter((p) => p.id !== id))
  }

  function confirmar(dados) {
    const onde = dados.retirada === 'mesa' ? `na mesa ${dados.mesa}` : 'para viagem'
    setConfirmacao(`Pedido enviado, ${dados.nome}! Vamos levar ${onde} em instantes.`)
    setPedido([])
  }

  return (
    <div className="min-h-screen bg-[#f6fbfa] text-slate-800">
      <header className="bg-gradient-to-r from-teal-700 to-cyan-600 text-white">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-6">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-2xl">☕</span>
          <div>
            <h1 className="text-2xl font-extrabold">Café Maré</h1>
            <p className="text-sm text-teal-100">Cardápio e pedido com useState</p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8">
        <Contador />

        <section>
          <h2 className="mb-4 text-xl font-extrabold text-teal-900">Partes 2 e 3 — Cardápio, pedido e checkout</h2>
          <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
              {cardapio.map((item) => (
                <CardapioItem key={item.id} item={item} onAdicionar={adicionar} />
              ))}
            </div>

            <aside className="space-y-4 lg:sticky lg:top-4 lg:self-start">
              {confirmacao && (
                <p role="status" className="rounded-2xl bg-emerald-100 p-4 text-sm font-bold text-emerald-800">
                  ✓ {confirmacao}
                </p>
              )}
              <Pedido
                itens={pedido}
                onAumentar={adicionar}
                onDiminuir={diminuir}
                onRemover={remover}
                onEsvaziar={() => setPedido([])}
              />
              <Checkout temItens={pedido.length > 0} onConfirmar={confirmar} />
            </aside>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App

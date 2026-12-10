import { useEffect, useState } from 'react'
import { formatarPreco } from '../../data/cardapio'

// Item do cardápio com feedback visual ao adicionar
function CardapioItem({ item, onAdicionar }) {
  const [adicionado, setAdicionado] = useState(false)

  useEffect(() => {
    if (!adicionado) return
    const timer = setTimeout(() => setAdicionado(false), 1200)
    return () => clearTimeout(timer)
  }, [adicionado])

  function adicionar() {
    onAdicionar(item)
    setAdicionado(true)
  }

  return (
    <article className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-teal-100">
      <img src={item.imagem} alt={item.nome} className="aspect-[4/3] w-full object-cover" />
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-bold uppercase tracking-wide text-teal-600">{item.categoria}</p>
        <h3 className="font-extrabold text-slate-800">{item.nome}</h3>
        <p className="mb-3 mt-1 text-lg font-extrabold text-teal-700">{formatarPreco(item.preco)}</p>
        <button
          type="button"
          onClick={adicionar}
          className={`mt-auto rounded-full py-2 font-bold text-white transition ${
            adicionado ? 'scale-95 bg-emerald-500' : 'bg-teal-600 hover:bg-teal-700'
          }`}
        >
          {adicionado ? '✓ No pedido!' : '+ Adicionar'}
        </button>
      </div>
    </article>
  )
}

export default CardapioItem

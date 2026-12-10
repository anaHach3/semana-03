import { formatarPreco } from '../../data/cardapio'

// Parte 2: itens do pedido e total (calculado com reduce)
function Pedido({ itens, onAumentar, onDiminuir, onRemover, onEsvaziar }) {
  const total = itens.reduce((soma, item) => soma + item.preco * item.quantidade, 0)
  const quantidade = itens.reduce((soma, item) => soma + item.quantidade, 0)

  return (
    <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-teal-100">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-extrabold text-teal-900">Seu pedido</h2>
        <span className="rounded-full bg-teal-100 px-3 py-0.5 text-sm font-bold text-teal-800">
          {quantidade} {quantidade === 1 ? 'item' : 'itens'}
        </span>
      </div>

      {itens.length === 0 ? (
        <p className="rounded-2xl bg-teal-50 p-4 text-center text-sm text-teal-800">
          Nenhum item ainda. Escolha algo gostoso no cardápio ☕
        </p>
      ) : (
        <ul className="divide-y divide-teal-50">
          {itens.map((item) => (
            <li key={item.id} className="flex items-center gap-3 py-2.5">
              <img src={item.imagem} alt="" className="h-11 w-11 rounded-xl object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold">{item.nome}</p>
                <p className="text-xs text-slate-500">{formatarPreco(item.preco * item.quantidade)}</p>
              </div>
              <div className="flex items-center gap-1">
                <button type="button" onClick={() => onDiminuir(item.id)} className="h-7 w-7 rounded-full bg-teal-50 font-bold text-teal-800 hover:bg-teal-100" aria-label={`Diminuir ${item.nome}`}>−</button>
                <span className="w-6 text-center text-sm font-bold">{item.quantidade}</span>
                <button type="button" onClick={() => onAumentar(item)} className="h-7 w-7 rounded-full bg-teal-50 font-bold text-teal-800 hover:bg-teal-100" aria-label={`Aumentar ${item.nome}`}>+</button>
              </div>
              <button type="button" onClick={() => onRemover(item.id)} className="text-xs font-bold text-rose-600 hover:underline">
                Tirar
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-3 flex items-center justify-between border-t-2 border-dashed border-teal-100 pt-3">
        <span className="font-bold text-slate-600">Total</span>
        <span className="text-2xl font-extrabold text-teal-700">{formatarPreco(total)}</span>
      </div>
      {itens.length > 0 && (
        <button type="button" onClick={onEsvaziar} className="mt-3 w-full rounded-full border-2 border-rose-200 py-1.5 text-sm font-bold text-rose-600 hover:bg-rose-50">
          Cancelar pedido
        </button>
      )}
    </section>
  )
}

export default Pedido

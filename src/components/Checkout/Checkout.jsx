import { useState } from 'react'

// Parte 3: formulário controlado com validação do nome
function Checkout({ temItens, onConfirmar }) {
  const [nome, setNome] = useState('')
  const [mesa, setMesa] = useState('')
  const [retirada, setRetirada] = useState('mesa')
  const [erros, setErros] = useState({})

  function confirmar(evento) {
    evento.preventDefault()
    const novosErros = {}
    if (!nome.trim()) novosErros.nome = 'O nome é obrigatório.'
    if (retirada === 'mesa' && !mesa) novosErros.mesa = 'Informe o número da mesa.'
    if (!temItens) novosErros.pedido = 'Adicione pelo menos um item ao pedido.'
    setErros(novosErros)

    if (Object.keys(novosErros).length === 0) {
      onConfirmar({ nome: nome.trim(), retirada, mesa })
      setNome('')
      setMesa('')
    }
  }

  return (
    <form onSubmit={confirmar} noValidate className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-teal-100">
      <h2 className="mb-3 text-lg font-extrabold text-teal-900">Finalizar pedido</h2>

      <label htmlFor="nome" className="text-sm font-bold text-slate-700">
        Seu nome <span className="text-rose-500">*</span>
      </label>
      <input
        id="nome"
        value={nome}
        onChange={(evento) => setNome(evento.target.value)}
        placeholder="Para chamarmos no balcão"
        className={`mt-1 w-full rounded-xl border-2 px-3 py-2 focus:outline-none focus:ring-4 ${
          erros.nome ? 'border-red-500 bg-red-50 focus:ring-red-100' : 'border-teal-200 focus:border-teal-500 focus:ring-teal-100'
        }`}
      />
      {erros.nome && <p className="mt-1 text-sm font-bold text-red-600">{erros.nome}</p>}

      <fieldset className="mt-4">
        <legend className="text-sm font-bold text-slate-700">Como vai querer?</legend>
        <div className="mt-1 grid grid-cols-2 gap-2">
          {[
            ['mesa', 'Comer aqui'],
            ['viagem', 'Para viagem'],
          ].map(([valor, texto]) => (
            <label key={valor} className={`cursor-pointer rounded-xl border-2 px-3 py-2 text-center text-sm font-bold ${retirada === valor ? 'border-teal-500 bg-teal-50 text-teal-800' : 'border-slate-200 text-slate-500'}`}>
              <input type="radio" name="retirada" value={valor} checked={retirada === valor} onChange={() => setRetirada(valor)} className="sr-only" />
              {texto}
            </label>
          ))}
        </div>
      </fieldset>

      {retirada === 'mesa' && (
        <div className="mt-4">
          <label htmlFor="mesa" className="text-sm font-bold text-slate-700">Número da mesa</label>
          <input
            id="mesa"
            type="number"
            min="1"
            value={mesa}
            onChange={(evento) => setMesa(evento.target.value)}
            className={`mt-1 w-full rounded-xl border-2 px-3 py-2 focus:outline-none ${erros.mesa ? 'border-red-500 bg-red-50' : 'border-teal-200 focus:border-teal-500'}`}
          />
          {erros.mesa && <p className="mt-1 text-sm font-bold text-red-600">{erros.mesa}</p>}
        </div>
      )}

      {erros.pedido && <p className="mt-4 rounded-xl bg-amber-50 p-3 text-sm font-bold text-amber-800">{erros.pedido}</p>}

      <button type="submit" className="mt-5 w-full rounded-full bg-teal-600 py-2.5 font-extrabold text-white hover:bg-teal-700">
        Enviar pedido
      </button>
    </form>
  )
}

export default Checkout

# Semana 03 — Café Maré (estado e pedido)

Entregável 3 de **Desenvolvimento de Interfaces Dinâmicas e Reativas**, feito por **Ana**.

App de cafeteria com **React + Tailwind CSS**: um contador de copos de água com `useState`, um cardápio com **pedido**, **total**, **feedback visual** ao adicionar e um **checkout com validação**.

> **Trabalho em dupla:** este entregável é complementar ao de **Gabriel Januth Souza**. Como o professor pediu, fizemos a atividade em dupla e cada um construiu a própria versão, com tema, dados e identidade visual diferentes (aqui, tudo em turquesa).

## Como rodar

```bash
npm install
npm run dev
```

Abra o endereço que o terminal mostrar (normalmente `http://localhost:5173`).

## Estrutura

```
src/
├── components/
│   ├── Contador/Contador.jsx          ← Parte 1 (copos de água)
│   ├── CardapioItem/CardapioItem.jsx  ← Parte 2 (botão com feedback)
│   ├── Pedido/Pedido.jsx              ← Parte 2 (itens e total)
│   └── Checkout/Checkout.jsx          ← Parte 3 (validação)
├── data/cardapio.js                   ← itens, preços e fotos
├── App.jsx                            ← estado do pedido
└── main.jsx
```

## Partes da atividade

### Parte 1 — Contador com useState
```jsx
const [copos, setCopos] = useState(0)
setCopos((anterior) => anterior + 1)
```
Cada clique em **+**, **−** ou **Zerar** chama `setCopos`, e o React renderiza o componente de novo com o número atualizado. Os copinhos abaixo do número se enchem até a meta de 8, e o **−** fica desabilitado no zero.

### Parte 2 — Cardápio e pedido
- O pedido fica em um estado no `App` e desce por props para o `Pedido`.
- **Adicionar** sem mutar o estado:
  ```jsx
  return [...atual, { ...item, quantidade: 1 }]                        // item novo
  atual.map((p) => (p.id === item.id ? { ...p, quantidade: p.quantidade + 1 } : p)) // item repetido
  ```
- **Diminuir / tirar** com `map` + `filter`, que sempre devolvem um array novo.
- **Total** com `reduce` (`preco × quantidade`).
- **Feedback visual:** o botão fica verde, mostra "✓ No pedido!" e volta ao normal depois de 1,2 s (`setTimeout` com cleanup).
- Fotos reais do [Unsplash](https://unsplash.com).

### Parte 3 — Checkout com validação
Formulário controlado. Ao clicar em **Enviar pedido**:
- nome vazio → campo com **borda vermelha** (`border-red-500`) e a mensagem **"O nome é obrigatório."**;
- "Comer aqui" sem número da mesa → erro na mesa;
- pedido vazio → aviso amarelo;
- tudo certo → mensagem de confirmação e o pedido é zerado.

## Parte 4 — Reflexão

> **Por que não devemos mutar o estado diretamente (ex: `carrinho.push(item)`) e qual a importância do spread operator (`[...carrinho, item]`)?**

O React só sabe que precisa atualizar a tela quando recebe um estado **diferente** do anterior, e ele compara pela **referência** (se é o mesmo objeto na memória), não pelo conteúdo.

```jsx
pedido.push(item)   // ❌ altera o mesmo array
setPedido(pedido)   // o React recebe a mesma referência e acha que nada mudou
```

O item até entra no array, mas a tela não atualiza. Além disso, mutar o estado:
- muda os dados "por baixo" de outros componentes que receberam o mesmo array;
- apaga o valor anterior, o que atrapalha a depuração e recursos como desfazer;
- engana `useEffect`, `useMemo` e `React.memo`, que também comparam referências.

```jsx
setPedido([...pedido, item]) // ✅ array novo
```

O **spread** copia os itens antigos para um **array novo** e acrescenta o item. O original fica intacto (imutabilidade) e o React recebe uma referência nova, então percebe a mudança e redesenha. Com objetos é igual: `{ ...item, quantidade: item.quantidade + 1 }` cria um objeto novo em vez de fazer `item.quantidade++`.

Regra que segui no projeto: **nunca alterar o estado; sempre criar uma cópia com a mudança e entregar a cópia para o `set`**.

// Cardápio do Café Maré. Fotos reais do Unsplash (licença gratuita).
const foto = (id) => `https://images.unsplash.com/${id}?w=480&h=360&fit=crop&auto=format&q=75`

export const cardapio = [
  { id: 1, nome: 'Cappuccino', categoria: 'Bebida quente', preco: 12.5, imagem: foto('photo-1572442388796-11668a67e53d') },
  { id: 2, nome: 'Café gelado', categoria: 'Bebida gelada', preco: 14.9, imagem: foto('photo-1461023058943-07fcbe16d735') },
  { id: 3, nome: 'Limonada com hortelã', categoria: 'Bebida gelada', preco: 9.9, imagem: foto('photo-1621263764928-df1444c5e859') },
  { id: 4, nome: 'Milkshake de cookies', categoria: 'Bebida gelada', preco: 18.0, imagem: foto('photo-1563805042-7684c019e1cb') },
  { id: 5, nome: 'Croissant', categoria: 'Salgado', preco: 8.5, imagem: foto('photo-1555507036-ab1f4038808a') },
  { id: 6, nome: 'Panquecas com mirtilo', categoria: 'Doce', preco: 22.0, imagem: foto('photo-1506084868230-bb9d95c24759') },
  { id: 7, nome: 'Fatia de bolo de chocolate', categoria: 'Doce', preco: 13.0, imagem: foto('photo-1578985545062-69928b1d9587') },
  { id: 8, nome: 'Donut colorido', categoria: 'Doce', preco: 7.5, imagem: foto('photo-1551024601-bec78aea704b') },
]

export const formatarPreco = (valor) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

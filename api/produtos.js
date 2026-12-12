const produtos = [
  {
    id: 1,
    title: 'Caneca do programador',
    price: 39.9,
    image: 'https://www.artgeek.com.br/caneca-rotina-programador-black'
  },
  {
    id: 2,
    title: 'Camiseta Olá, mundo',
    price: 59.9,
    image: 'https://www.camisetasdeprogramador.com.br/camisetasdeprogramador/product/python-hello-world?srsltid=AY6E962BE3sAlxqp-bHJ5GndVG6ZBLoH7X5-Kk0iYKJJrP68OASZKt71'
  }
];

export function GET() {
  return Response.json(produtos);
}
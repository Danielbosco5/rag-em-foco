'use strict';

function exigir(condicao, mensagem) {
  if (!condicao) throw Error(mensagem);
}

function lista(valor, nome, limite = 1000) {
  exigir(Array.isArray(valor) && valor.length > 0 && valor.length <= limite,
    nome + ' deve ter de 1 a ' + limite + ' itens.');
  return valor;
}

function texto(valor) {
  return typeof valor === 'string' && valor.trim().length > 0;
}

function porcentagem(valor) {
  return (100 * valor).toLocaleString('pt-BR', { maximumFractionDigits: 2 }) + '%';
}

function arredondar(valor) {
  return Number(valor.toFixed(5));
}

function analisar({ k, consultas }) {
  exigir(Number.isInteger(k) && k > 0, 'k deve ser inteiro positivo.');
  function avaliar(ids, relevantes) {
    exigir(Array.isArray(ids) && ids.every(texto), 'Cada ranking deve conter IDs de texto.');
    const topo = ids.slice(0, k);
    const acertos = new Set(topo.filter(id => relevantes.has(id)));
    const posicao = topo.findIndex(id => relevantes.has(id)) + 1;
    return [acertos.size / relevantes.size, posicao ? 1 / posicao : 0];
  }
  const dados = lista(consultas, 'Consultas').map(({ pergunta, relevantes, a, b }) => {
    exigir(texto(pergunta) && lista(relevantes, 'Relevantes').every(texto), 'Revise pergunta e IDs.');
    const alvos = new Set(relevantes);
    return [pergunta, ...avaliar(a, alvos), ...avaliar(b, alvos)];
  });
  const media = i => dados.reduce((soma, linha) => soma + linha[i], 0) / dados.length;
  const delta = (media(3) - media(1)) * 100;
  return {
    indicadores: [['Recall A@' + k, porcentagem(media(1))], ['Recall B@' + k, porcentagem(media(3))],
      ['Variação B − A', arredondar(delta) + ' pp']],
    barras: ['Recall A', 'Recall B', 'MRR A', 'MRR B'].map((rotulo, i) => {
      const valor = media([1,3,2,4][i]);
      return [rotulo, valor, porcentagem(valor)];
    }),
    colunas: ['Consulta','Recall A','Recall B','RR A','RR B'],
    linhas: dados.map(([q, a, ra, b, rb]) => [q, porcentagem(a), porcentagem(b), arredondar(ra), arredondar(rb)])
  };
}

if (typeof module !== 'undefined') module.exports = analisar;

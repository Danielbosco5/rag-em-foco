# RAG em Foco

Compare duas estratégias de busca pelas fontes relevantes que elas recuperam.

[**Abrir demonstração**](https://danielbosco5.github.io/rag-em-foco/) · [Ver dados fictícios](exemplo.json) · [Ver algoritmo](analise.js)

## Experimente

Ajuste k e informe os IDs relevantes e os rankings A e B de cada consulta. Use **Analisar** para recalcular e **Baixar resultado** para salvar o relatório completo em JSON.

### Resultado do exemplo

Indicador | Valor
---|---:
Recall A@3 | 62,5%
Recall B@3 | 87,5%
Variação B − A | 25 pp

## Como funciona

Cada consulta recebe o mesmo peso. Nos primeiros k resultados, cada ID relevante conta uma vez. O inverso da posição do primeiro acerto vale zero quando nenhum item relevante aparece. Os rankings podem ser vazios. A avaliação mede a recuperação de documentos, etapa anterior à geração de respostas.

Recall mede a fração de fontes relevantes encontradas. MRR resume a posição da primeira fonte correta.

## Executar localmente

Baixe o repositório e abra `index.html` no navegador. A página lê arquivos JSON de até 2 MB e exibe até 150 linhas na tabela. O cálculo roda no seu dispositivo, sem chaves de API ou dependências externas.

Para rodar os testes e reproduzir o exemplo pelo terminal, use Node.js 20 ou superior.

```sh
node --test teste.cjs
node -e "console.table(require('./analise.js')(require('./exemplo.json')).linhas)"
```

[Outros projetos de IA de Daniel Bosco](https://github.com/Danielbosco5#ferramentas-de-ia)

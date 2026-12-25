# Gerador de techno cyber

App que compõe techno direto no navegador. Ao abrir, responda 10 perguntas só tocando nas opções e ouça a música crescer a cada resposta. Também dá para tocar em **Gerar** e receber uma faixa pronta, ou em **Começar do zero** e montar parte por parte. Depois ajuste velocidade, peso, sombra, energia e falhas, ligue, desligue ou troque cada camada, salve e baixe em MP3.

## Como abrir

É um arquivo só, sem instalação: abra o `index.html` no navegador.

## Como funciona

- As perguntas têm 7 opções cada: 7^10 = 282.475.249 combinações de respostas. Cada resposta define uma parte do som.
- Um número sorteado de 64 bits (a semente) preenche o resto, então respostas iguais dão músicas diferentes.
- O "código da música" guarda a semente, as respostas e os controles, então o mesmo código traz sempre a mesma composição.
- Todos os sons são sintetizados na hora com a Web Audio do navegador. Não há samples nem áudio gravado.
- `index.html` está dividido em seis partes comentadas: composição, som, estado, tocador, tela e chuva.

## Licenças

- Código: MIT (veja `LICENSE`).
- O MP3 é criado com o [lamejs](https://github.com/zhuker/lamejs) (LGPL), baixado só quando alguém pede o arquivo.
- As fontes Chakra Petch e DotGothic16 vêm do Google Fonts (licença OFL).

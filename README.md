# Gerador de músicas

App que compõe música direto no navegador, em sete estilos: techno cyber, funk do Rio, funk de Minas, lo-fi, synthwave, bossa eletrônica e trilha de cinema. Ao abrir, responda 10 perguntas só tocando nas opções e ouça a música crescer a cada resposta. Também dá para tocar em **Gerar** e receber uma faixa pronta, ou em **Começar do zero** e montar parte por parte. Depois ajuste velocidade, peso, sombra, energia e falhas, ligue, desligue ou troque cada camada, salve e baixe em MP3.

## Como abrir

É um arquivo só, sem instalação: abra o `index.html` no navegador.

## Como funciona

- As perguntas têm 7 opções cada: 7^10 = 282.475.249 combinações de respostas. Cada resposta define uma parte do som.
- Os estilos são pacotes de regras (`STY`, no `index.html`): velocidade, padrões de bateria, baixo, acordes, instrumentos e espaço.
- Um número sorteado de 64 bits (a semente) preenche o resto, então respostas iguais dão músicas diferentes.
- O "código da música" guarda a semente, as respostas e os controles, então o mesmo código traz sempre a mesma composição.
- Todos os sons são sintetizados na hora com a Web Audio do navegador. Não há samples nem áudio gravado.
- `index.html` está dividido em seis partes comentadas: composição, som, estado, tocador, tela e chuva.

## De onde vêm as regras do funk

Os ritmos foram recriados por síntese, sem samples nem trechos de gravações.

- **Rio:** electro e Miami bass, a base Volt Mix e o tamborzão (1998), com bumbo, tom e congas aguda e grave. Fontes: [SciELO](https://www.scielo.br/j/vb/a/QnVRPGWKdVp4Zs9cKVgPJQP/), [Unirio](https://seer.unirio.br/simpom/article/download/5598/5055/28068), [iGroove](https://www.igroove.com.br/post/como-fazer-beat-de-funk).
- **Minas:** mais lento, minimalista e com muito eco, subgrave longo, agogô, cordas, flauta e silêncios. Fontes: [Mixmag](https://mixmag.net/feature/the-mix-011-dj-anderson-do-paraiso-interview-funk-mineiro-baile-brazil-belo-horizonte), [Crack Magazine](https://crackmagazine.net/article/profiles/deeper-and-deeper-funk-mineiro/2), [Letras](https://www.letras.mus.br/blog/funk-de-bh/).

## Licenças

- Código: MIT (veja `LICENSE`).
- O MP3 é criado com o [lamejs](https://github.com/zhuker/lamejs) (LGPL), baixado só quando alguém pede o arquivo.
- As fontes Chakra Petch e DotGothic16 vêm do Google Fonts (licença OFL).

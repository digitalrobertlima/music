# Gerador de techno cyber

App que compõe techno direto no navegador. Toque em **Gerar** e nasce uma faixa nova; depois ajuste velocidade, peso, sombra, energia e falhas, ligue, desligue ou troque cada camada, salve e baixe em MP3.

## Como abrir

É um arquivo só, sem instalação: abra o `index.html` no navegador.

## Como funciona

- Cada música nasce de um número sorteado (a semente) e dos controles. O "código da música" guarda os dois, então o mesmo código traz sempre a mesma composição.
- Todos os sons são sintetizados na hora com a Web Audio do navegador. Não há samples nem áudio gravado.
- `index.html` está dividido em seis partes comentadas: composição, som, estado, tocador, tela e chuva.

## Licenças

- Código: MIT (veja `LICENSE`).
- O MP3 é criado com o [lamejs](https://github.com/zhuker/lamejs) (LGPL), baixado só quando alguém pede o arquivo.
- As fontes Chakra Petch e DotGothic16 vêm do Google Fonts (licença OFL).

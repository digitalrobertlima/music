# Gerador de músicas

App que compõe música direto no navegador, em oito estilos: techno cyber, funk do Rio, funk de Minas, funk de carnaval, lo-fi, synthwave, bossa eletrônica e trilha de cinema. Ao abrir, responda 10 perguntas só tocando nas opções e ouça a música crescer a cada resposta. Também dá para tocar em **Gerar** e receber uma faixa pronta, ou em **Começar do zero** e montar parte por parte. Depois ajuste velocidade, peso, sombra, energia e falhas, ligue, desligue ou troque cada camada, salve e baixe em MP3.

## Como abrir

É um arquivo só, sem instalação: abra o `index.html` no navegador.

## Como funciona

- São 8 estilos na primeira pergunta e 7 opções nas outras nove: 8 × 7^9 = 322.828.856 combinações de respostas. Cada resposta define uma parte do som.
- Os estilos são pacotes de regras (`STY`, no `index.html`): velocidade, padrões de bateria, baixo, acordes, instrumentos e espaço.
- Um número sorteado de 64 bits (a semente) preenche o resto, então respostas iguais dão músicas diferentes.
- O "código da música" guarda a semente, as respostas e os controles, então o mesmo código traz sempre a mesma composição.
- Todos os sons são sintetizados na hora com a Web Audio do navegador. Não há samples nem áudio gravado.
- `index.html` está dividido em seis partes comentadas: composição, som, estado, tocador, tela e chuva.

## De onde vêm as regras do funk

Os ritmos foram recriados por síntese, sem samples nem trechos de gravações.

- **Rio:** electro e Miami bass, a base Volt Mix e o tamborzão (1998), com bumbo, tom e congas aguda e grave. Fontes: [SciELO](https://www.scielo.br/j/vb/a/QnVRPGWKdVp4Zs9cKVgPJQP/), [Unirio](https://seer.unirio.br/simpom/article/download/5598/5055/28068), [iGroove](https://www.igroove.com.br/post/como-fazer-beat-de-funk).
- **Minas:** mais lento, minimalista e com muito eco, subgrave longo, agogô, cordas, flauta e silêncios. Fontes: [Mixmag](https://mixmag.net/feature/the-mix-011-dj-anderson-do-paraiso-interview-funk-mineiro-baile-brazil-belo-horizonte), [Crack Magazine](https://crackmagazine.net/article/profiles/deeper-and-deeper-funk-mineiro/2), [Letras](https://www.letras.mus.br/blog/funk-de-bh/).
- **Carnaval:** funk rápido e pop, perto de 150 BPM, tocado com bateria de bloco: surdo, caixa com acentos de samba-reggae, repique, palmas e metais. O repique faz a chamada antes do auge e a banda para na paradinha. Fontes: [BHAZ](https://bhaz.com.br/carnaval2018/funk-mellody-e-pancadao-tocados-pela-bateria-de-escola-de-samba/), [Virada Drums](https://viradadrums.com/glossary-of-samba-terminology/), [Rhythms of Resistance](https://berlin.rhythms-of-resistance.org/old/music/sheets/pdf/sambareggae.pdf), [Wikipedia](https://en.wikipedia.org/wiki/Repinique).

## Licenças

- Código: MIT (veja `LICENSE`).
- O MP3 é criado com o [lamejs](https://github.com/zhuker/lamejs) (LGPL), baixado só quando alguém pede o arquivo.
- As fontes Chakra Petch e DotGothic16 vêm do Google Fonts (licença OFL).

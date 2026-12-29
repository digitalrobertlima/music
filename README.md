# Gerador de músicas

App que compõe música original direto no navegador, sem samples e sem áudio gravado. Escolha as respostas de 10 perguntas, ou aperte **Gerar**, e baixe a faixa em MP3.

- **Abrir o app:** https://digitalrobertlima.github.io/music/
- **Como funciona, em linguagem simples:** https://digitalrobertlima.github.io/music/sobre.html
- **O que mudou em cada versão:** [CHANGELOG.md](CHANGELOG.md)

## Como usar

| Para | Faça |
| --- | --- |
| Criar pelas perguntas | Responda as 10 perguntas. A música cresce a cada resposta. O botão **10 perguntas** abre de novo. |
| Receber uma faixa pronta | **Gerar** mantém o estilo e os controles e sorteia outra música. **Tudo aleatório** sorteia também o estilo, os controles e, às vezes, a voz. |
| Montar parte por parte | **Começar do zero** limpa a tela e indica o próximo toque. |
| Ligar ou desligar uma parte | Toque no nome dela: bumbo, prato, caixa, baixo, acorde, solo ou clima. No techno, três delas se chamam palma, ácido e sinal. |
| Trocar só uma parte | Toque nas setas abaixo do nome. |
| Pôr voz | Escolha uma voz em **Voz e clima etéreo** e dose o volume dela. |
| Deixar etéreo | Suba o controle **Etéreo**. Funciona com ou sem voz. |
| Desfazer | **Voltar**, até 50 passos. |
| Guardar | **Salvar na lista** guarda no aparelho. **Copiar código** serve para abrir a mesma música em outro lugar. |
| Baixar | **Preparar MP3** e depois **Baixar MP3**. |

Os controles são velocidade, peso, sombra, energia e falhas. A duração vai de 15 segundos a 5 minutos.

A lista fica só no navegador daquele aparelho. Limpar os dados do navegador apaga a lista, então copie o código das músicas importantes.

### Em segundo plano

No site aberto pelo Chrome no Android, a música foi feita para continuar com a tela bloqueada ou com outro app aberto. A tela de bloqueio mostra pausar, próxima (Gerar) e anterior (Voltar). A economia de bateria do aparelho pode interromper o som. O MP3 baixado toca em qualquer tocador.

## Telas

Computador, tablet e celular.

![Estúdio do gerador de músicas](docs/telas/musicas.webp)

### Perguntar a uma IA

O botão **Ver o texto para a IA** mostra um texto de até 1.500 letras para colar em qualquer IA e tirar dúvidas. Ele explica o app e descreve a música que está aberta: nome, estilo, velocidade, controles, partes e voz. Serve para pedir título, legenda ou ajuda com o som. O app não envia nada: a pessoa vê o texto e decide se cola.

![Caixa com o texto para a IA, no computador, no tablet e no celular](docs/telas/musicas-ia.webp)

## Estilos

| Estilo | Velocidade | Marca |
| --- | --- | --- |
| Techno cyber | 115 a 155 BPM | bumbo reto, baixo ácido, clima sombrio |
| Funk do Rio | 124 a 154 BPM | tamborzão, congas, som de videogame |
| Funk de Minas | 96 a 130 BPM | espaço, agogô, cordas, flauta, silêncios |
| Funk de carnaval | 128 a 160 BPM | surdo, repique, caixa, metais, paradinha |
| Lo-fi | 66 a 92 BPM | piano elétrico, balanço preguiçoso |
| Synthwave | 84 a 118 BPM | sintetizadores e caixa dos anos 80 |
| Bossa eletrônica | 104 a 140 BPM | violão, aro de caixa, flauta |
| Trilha de cinema | 58 a 100 BPM | cordas longas, tambores graves, coral |
| Natal | 84 a 136 BPM | guizos, sinos, caixinha de música, coral |
| Ethereal Cyber Funk | 100 a 142 BPM | coro gigante, notas beliscadas, linha ácida, batida de funk |
| Meditação cyber | 44 a 68 BPM | acordes que respiram, taças, coro suave, chuva digital |
| Circuito pesado | 82 a 116 BPM | grave rasgado e picotado, caixa enorme, orquestra ao fundo |

O estilo Natal usa só timbres e clima da época. As melodias vêm do sorteio, e nenhuma canção natalina foi usada como base.

### Ethereal Cyber Funk

É o estilo criado para este app. Ele junta três mundos:

- **Etéreo:** um coro gigante sem palavras. Uma voz sintética é empilhada 200 vezes em cada acorde, com pequenas diferenças de afinação, vibrato e entrada, dentro de uma sala de catedral. A melodia tem 8 compassos, em pergunta e resposta, para dar vontade de cantarolar.
- **Cyber:** a linha ácida do techno entra nas subidas e na segunda metade de cada auge, com gotas digitais agudas.
- **Funk:** bumbo, congas e grave na batida quebrada 3+3+2, que o coro também canta em sílabas curtas.

As notas beliscadas giram em grupos de 3, como uma valsa, sobre a batida em 4. As duas contagens se desencontram e se reencontram a cada 3 compassos. As notas beliscadas e a melodia também atrasam alguns milésimos, como quem respira.

### Circuito pesado

O peso vai do começo ao fim, sem parte morna. Um grave distorcido é cortado em fatias, e algumas delas gaguejam três vezes no espaço de uma. A batida anda em meio tempo, com uma caixa enorme no terceiro tempo do compasso. No auge, o som abre e tudo fica maior. A cada 4 compassos tudo para e só a máquina responde.

A orquestra é o tempero. Cordas em golpes curtos e um sintetizador dividem o mesmo desenho rápido, e um completa a frase do outro. Os tímpanos fazem o rufo antes do auge, e na segunda metade dele entram o tema de metais e uma parede de sintetizadores bem aberta.

A mistura de orquestra com sintetizador é uma técnica comum em trilhas de ficção científica. Nenhuma melodia, gravação ou trecho de trilha existente foi usado.

### Meditação cyber

Não tem batida. Os acordes, o coro e um sopro de ar enchem durante um compasso e esvaziam no seguinte, no ritmo de uma respiração lenta. Na velocidade mais baixa, cada ciclo dura cerca de 11 segundos. Uma taça ressoa a cada quatro compassos, um coração bate bem ao fundo, e o lado cyber aparece em gotas digitais e bipes distantes. Para muito silêncio, baixe a Energia.

É música para relaxar, sem promessa de efeito sobre a saúde.

## Voz e clima etéreo

Funcionam em qualquer estilo. As vozes não têm palavras e não imitam nenhuma pessoa: são ondas filtradas pelos formantes, as ressonâncias que diferenciam as vogais.

| Voz | Como soa |
| --- | --- |
| Aah e Ooh | sílabas longas, seguindo os acordes |
| Coral | acorde a várias vozes, que abre de "u" para "a" |
| Canto distante | solo agudo, com vibrato e notas que deslizam |
| Sussurro | só ar, no ritmo, de um lado para o outro |
| Robô | sílabas curtas, sem vibrato |

O **Etéreo** acrescenta uma sala muito longa, notas agudas que crescem devagar, brilhos e um sopro que sobe no fim de cada parte.

## As 10 perguntas

1. Que estilo combina com você hoje?
2. Para que é essa música?
3. Quanto tempo ela dura?
4. O que ela faz sentir?
5. Onde essa música acontece?
6. Qual é a pressa?
7. Quem faz a batida?
8. Que instrumento canta?
9. Quanta coisa acontece ao mesmo tempo?
10. Como ela termina?

A primeira tem 12 opções e as outras têm 7: 12 × 7^9 = **484.243.284** combinações de respostas.

## Semente e código da música

Cada música nasce de um número sorteado de 64 bits, a **semente**: são 18.446.744.073.709.551.616 possibilidades. As respostas escolhem as regras, e a semente decide os detalhes. Por isso, respostas iguais dão músicas diferentes.

O **código da música** tem partes separadas por hífen, nesta ordem:

| Parte | Conteúdo |
| --- | --- |
| 1 | semente, em base 36 (duas metades de 32 bits separadas por ponto) |
| 2 | versão de cada uma das 7 partes (as setas de trocar) |
| 3 | os 5 controles |
| 4 | partes ligadas |
| 5 | duração, em minutos |
| 6 | as 10 respostas, ou `n` se a música não veio das perguntas |
| 7 | estilo, ou `n` nas músicas da primeira versão |
| 8 | voz, volume da voz e etéreo, só quando usados |

O mesmo código traz sempre a mesma composição. Códigos das versões anteriores continuam funcionando.

## Uso comercial

Isto é informação geral, não orientação jurídica.

- O app não usa samples, gravações, vozes nem trechos de outras músicas. Os sons são calculados na hora.
- O projeto não cobra nem reivindica direitos sobre as faixas geradas. Você pode usá-las em vídeos, inclusive monetizados.
- **Semelhança:** nenhum gerador garante que uma faixa nunca lembre outra. Ritmos de gênero, como o tamborzão, são de uso comum. Ouça antes de publicar.
- **Autoria:** a [Lei 9.610/1998](https://www.planalto.gov.br/ccivil_03/LEIS/L9610.htm) trata como autor a pessoa física que cria a obra. Quanto disso vale para música gerada por computador [ainda está em debate](https://www.conjur.com.br/2026-mar-22/musica-criada-por-inteligencia-artificial-autoria-e-responsabilidade//?print=1). Escolher, montar e editar mostra mais participação humana do que só apertar um botão.
- **YouTube:** o Content ID exige [direitos exclusivos](https://support.google.com/youtube/answer/2605065) sobre o material. Como o app é aberto e o mesmo código gera a mesma música, não registre as faixas ali sem orientação.
- Guarde o código e o MP3 de cada faixa publicada, para mostrar como ela foi feita. Para contrato grande, fale com um advogado.

## Como funciona por dentro

Tudo está no `index.html`, sem etapa de build e sem dependências para tocar. Ele tem seis partes comentadas:

1. **Composição:** estilos (`STY`), perguntas (`QUIZ`) e as funções `build`, que monta a estrutura, e `events`, que diz o que toca em cada 1/16 de compasso. `etherEvents` acrescenta a voz e o etéreo.
2. **Som:** `Engine` sintetiza bumbo, pratos, tambores, baixo, acordes, solos e ambientes com a Web Audio.
3. **Estado:** semente, controles, lista salva e exportação. `render` monta a faixa e `toMp3` gera um MP3 estéreo de 256 kbps.
4. **Tocador:** agenda as notas com antecedência. Com a página escondida, deixa 15 segundos prontos e usa a Media Session para os controles da tela de bloqueio.
5. **Tela:** botões, controles e perguntas.
6. **Chuva:** os símbolos que caem são as notas chegando.

Para testar no computador, baixe o repositório e abra o `index.html` no navegador. O site é servido pelo GitHub Pages a partir da `main`.

Teste do texto para a IA: `npm i playwright && node testes/resumo-ia.mjs`.

### Regras para mudar o código

- Uma música salva não pode mudar. Não reordene `STY` e não altere os padrões de um estilo existente. Para uma ideia nova, acrescente um estilo no fim da lista e a posição dele na tela em `SHOW`. O código guarda cada resposta em um só caractere de base 36, então cabem até 35 estilos.
- `QUIZ1` é a primeira edição das perguntas e existe para abrir códigos antigos.
- A chave `techno-cyber` guarda a lista das pessoas no navegador. Não a renomeie.
- Não inclua samples nem gravações.

## De onde vêm as regras do funk

Os ritmos foram recriados por síntese a partir de características do gênero, sem copiar músicas.

- **Funk do Rio:** electro e Miami bass, a base Volt Mix e o tamborzão (1998), com bumbo, tom e congas aguda e grave. Fontes: [SciELO](https://www.scielo.br/j/vb/a/QnVRPGWKdVp4Zs9cKVgPJQP/), [Unirio](https://seer.unirio.br/simpom/article/download/5598/5055/28068), [iGroove](https://www.igroove.com.br/post/como-fazer-beat-de-funk).
- **Funk de Minas:** mais lento, minimalista e com muito eco, subgrave longo, agogô, cordas, flauta e silêncios. Fontes: [Mixmag](https://mixmag.net/feature/the-mix-011-dj-anderson-do-paraiso-interview-funk-mineiro-baile-brazil-belo-horizonte), [Crack Magazine](https://crackmagazine.net/article/profiles/deeper-and-deeper-funk-mineiro/2), [Letras](https://www.letras.mus.br/blog/funk-de-bh/).
- **Funk de carnaval:** funk rápido e pop tocado com bateria de bloco: surdo, caixa com acentos de samba-reggae, repique, palmas e metais. O repique faz a chamada antes do auge e a banda para na paradinha. Fontes: [BHAZ](https://bhaz.com.br/carnaval2018/funk-mellody-e-pancadao-tocados-pela-bateria-de-escola-de-samba/), [Virada Drums](https://viradadrums.com/glossary-of-samba-terminology/), [Rhythms of Resistance](https://berlin.rhythms-of-resistance.org/old/music/sheets/pdf/sambareggae.pdf), [Wikipedia](https://en.wikipedia.org/wiki/Repinique).

## Privacidade

O app não tem conta, anúncio nem rastreamento próprio, e não envia suas músicas a lugar nenhum. Ele busca as fontes no Google Fonts e, só ao criar o MP3, o lamejs no jsDelivr.

## Licenças

- Código: MIT (veja [LICENSE](LICENSE)).
- O MP3 é criado com o [lamejs](https://github.com/zhuker/lamejs) (LGPL), baixado só quando alguém pede o arquivo.
- As fontes Chakra Petch e DotGothic16 vêm do Google Fonts (licença OFL).

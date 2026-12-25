# Alertas

> Escolha quais mensagens aparecem como pop-up no MavCraft GCS, por quanto tempo ficam na tela e o que é falado. Defina níveis de aviso de bateria e link, e crie suas próprias regras de aviso.

A aba **Alertas** na borda direita define como você é avisado sobre problemas. Estas configurações são deste computador. Elas não mudam o que o veículo faz. Para isso, veja [Segurança](https://docs.uavmatrix.com/pt/mavcraft/settings/safety/).

## Mensagens em pop-up

![A seção Mensagens em pop-up: um seletor de posição, tamanho do texto, o nível mais baixo que aparece como pop-up para mensagens do app e para textos do piloto automático, quanto tempo cada nível fica na tela, e um botão Mostrar uma mensagem de teste](https://docs.uavmatrix.com/pt/img/mavcraft/settings/alerts-popups.webp)

- **Posição** e **Tamanho do texto:** onde os pop-ups aparecem e qual é o tamanho deles.
- **Mensagens do app aparecem como pop-up a partir de:** o nível mais baixo que aparece como pop-up nas mensagens do próprio MavCraft.
- **Textos do piloto automático aparecem como pop-up a partir de:** o mesmo, para os textos que o veículo envia.
- **Fica na tela por:** quanto tempo cada nível fica na tela. **Até fechar** mantém o pop-up até você fechá-lo.
- **Mostrar uma mensagem de teste** mostra o resultado.

Tudo fica sempre listado no painel Mensagens, mesmo quando não aparece como pop-up. Alarmes de segurança de um veículo armado sempre aparecem como pop-up.

## Painel de mensagens

![A seção Painel de mensagens: Agrupar repetições ligado, juntar uma repetição que ocorra dentro de 2 minutos, e Coluna Ativo agora ligada](https://docs.uavmatrix.com/pt/img/mavcraft/settings/alerts-panel.webp)

- **Agrupar repetições:** o mesmo texto de novo soma a um contador, em vez de criar uma nova linha.
- **Juntar uma repetição que ocorra dentro de:** quanto tempo esperar antes que uma repetição ganhe uma nova linha.
- **Coluna Ativo agora:** mostra avisos e erros que ainda estão acontecendo.

## Silenciados por enquanto

![A seção Silenciados por enquanto com uma mensagem, GPS 1: interferência detectada, 15 minutos restantes, e um botão Reativar](https://docs.uavmatrix.com/pt/img/mavcraft/settings/alerts-silenced.webp)

Clique com o botão direito em um pop-up ou em uma linha de Mensagens para silenciá-lo por de 1 minuto a 1 hora, ou por **este voo**. Ele continua listado em Mensagens, mas não aparece como pop-up nem é falado. As mensagens silenciadas aparecem aqui, com um botão para trazê-las de volta.

Enquanto o veículo estiver armado, um alarme de segurança pode ser silenciado por no máximo 5 minutos.

## Textos silenciados

![A seção Textos silenciados com um texto, EKF3 IMU0 está usando GPS, um botão Reativar e Redefinir configurações de mensagens](https://docs.uavmatrix.com/pt/img/mavcraft/settings/alerts-muted.webp)

Um texto silenciado fica quieto até você reativá-lo. Silencie um texto pela linha dele no painel Mensagens. **Redefinir configurações de mensagens** volta aos padrões.

## Voz

![A seção Voz: Falar alertas ligado, voz Ava (inglês), volume, velocidade da fala, tons de aviso e um botão Testar](https://docs.uavmatrix.com/pt/img/mavcraft/settings/alerts-voice.webp)

- **Falar alertas:** liga ou desliga a voz.
- **Voz:** **Ava** é uma voz gravada em inglês. Ela vem como um plugin gratuito. **Padrão do sistema** usa a voz do seu computador.
- **Gravar nomes e textos novos:** na primeira vez que a Ava precisar de um nome ou texto novo, essas palavras são enviadas uma vez para a UAVmatrix para serem gravadas, e a gravação fica guardada neste computador. O texto não é armazenado. Desligue para não enviar nada.
- **Tons de aviso:** um tom para um aviso, dois tons para um aviso crítico.
- **Testar** toca um exemplo.

## Anúncios

![A seção Anúncios: uma chave liga ou desliga para mudanças de modo, armamento, pontos de passagem, bateria, link, GPS, mensagens do piloto automático e tráfego, e anúncios de altitude](https://docs.uavmatrix.com/pt/img/mavcraft/settings/alerts-announce.webp)

Escolha o que é falado.

- **Falar mensagens de:** o quão grave uma mensagem do piloto automático precisa ser para ser lida em voz alta.
- **Anúncios de altitude:** diz a altitude a cada tantos metros. 0 desliga.
- **Leitura de status:** diz altitude, velocidade e bateria a cada tantos segundos. 0 desliga.

Uma bateria crítica é sempre anunciada.

## Limites de alerta

![A seção Limites de alerta: bateria baixa 30 %, bateria crítica 15 %, tensões, dispersão das células, sinal de rádio, perda de pacotes, altitude e distância da casa](https://docs.uavmatrix.com/pt/img/mavcraft/settings/alerts-thresholds.webp)

Os níveis em que o MavCraft avisa você no HUD, na barra superior e por voz. 0 desliga uma verificação.

- Use os dois níveis de **tensão** quando a porcentagem da bateria não estiver calibrada. Eles valem para o pacote inteiro.
- O **Aviso de dispersão das células** precisa de uma bateria que informe cada célula.
- **Altitude acima da casa** e **Distância da casa** apenas avisam. Eles não param o veículo. Para isso, use a [geocerca](https://docs.uavmatrix.com/pt/mavcraft/settings/safety/#geofence).

## Regras de alerta

Crie seus próprios alertas em qualquer valor que o veículo envie.

![Uma regra de alerta aberta: valor Corrente, quando acima de 45 A, por pelo menos 3 s, falar Corrente alta, gravidade Aviso, depois falar, tom e mensagem, para o veículo ativo, repetir a cada 30 s](https://docs.uavmatrix.com/pt/img/mavcraft/settings/alerts-rule-open.webp)

1. Clique em **Adicionar regra**.
2. Escolha o **Valor**, por exemplo **Corrente**.
3. Em **Quando**, escolha acima ou abaixo e digite o limite. **Agora** mostra o valor neste momento.
4. **Por pelo menos** é quanto tempo ele precisa durar. Alguns segundos evitam alarmes falsos.
5. Em **Falar**, digite o que você quer ouvir e ver.
6. Escolha a **Gravidade** e o que deve acontecer: **Falar**, **Tom** ou **Mensagem**.
7. Clique em **Testar** para experimentar.

Algumas regras úteis:

| Regra | Valor | Quando | Por pelo menos |
| --- | --- | --- | --- |
| Corrente alta | Corrente | acima de 45 A | 3 s |
| Perto do limite de altura | Altitude | acima de 110 m | 1 s |
| Poucos satélites | Satélites | abaixo de 8 | 5 s |

Source: https://docs.uavmatrix.com/pt/mavcraft/settings/messages-and-alerts/

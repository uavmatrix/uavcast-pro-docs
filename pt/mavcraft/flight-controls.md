# Controles de voo

> Use o medidor Controles de voo na visão de voo do MavCraft GCS para pausar ou continuar um veículo, mudar a altitude ou a velocidade, abortar um pouso e retomar uma missão interrompida.

O MavCraft GCS está em alfa. Espere bugs e teste os comandos em voo com cuidado antes de depender deles.

O medidor **Controles de voo** é uma pequena fileira de botões de voo na visão de voo. Ele age nos veículos que você selecionou no painel [Frota](https://docs.uavmatrix.com/pt/mavcraft/fleet/), ou no veículo ativo quando nenhum está selecionado.

## O medidor Controles de voo

![A fileira Controles de voo: um botão Pausar em laranja, um botão de altitude mostrando 42 m com uma seta para cima e para baixo, e um botão de velocidade mostrando 6,5 m/s com um medidor. A fileira tem um fundo escuro e arredondado](https://docs.uavmatrix.com/img/mavcraft/flight-controls-row.webp)

A fileira é um medidor na visão de voo. Ela fica no canto superior direito, logo à esquerda de **+ Medidor**, e a visão de voo começa com ela uma vez. Os botões mostram valores ao vivo: a altitude e a velocidade do veículo que você está controlando.

- Remova-a como qualquer medidor. Para adicioná-la de volta, escolha **Medidor** e depois **Controles de voo**. Há uma fileira por visão de voo.
- Mova, estilize ou trave-a como qualquer outro medidor. A fileira assume a largura dos próprios botões e não pode ser redimensionada.
- Clique com o botão direito na fileira e escolha **Editar controles de voo** para adicionar, remover ou arrastar botões. Você também pode adicionar seus próprios botões de ação, pressionados com a mesma confirmação de um painel de controle.
- Cada tipo de veículo mantém a própria lista: copters, aviões, VTOLs, rovers e barcos, submarinos e outros veículos. **Repor para ...** devolve uma lista aos padrões.

A fileira mostra os controles integrados abaixo. Um controle aparece somente quando os veículos selecionados podem usá-lo.

| Controle | Aparece quando | Funciona quando |
| --- | --- | --- |
| Pausar, depois Continuar | O veículo tem um modo Manter | Pausar: está armado e não pausado. Continuar: está pausado |
| Altitude | O veículo pode mudar de altitude | Está armado e voando |
| Velocidade | O veículo pode mudar de velocidade | Está armado |
| Raio | O veículo é um avião | Sempre |
| Abortar pouso | O veículo ativo voa um pouso em uma missão | Sempre |

## Pausar e Continuar

![A fileira Controles de voo enquanto um veículo está pausado: o botão Pausar virou um botão laranja Continuar com um ícone de play, seguido do botão de altitude mostrando 42 m e do botão de velocidade mostrando 6,5 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-paused.webp)

**Pausar** para os veículos selecionados onde estão. Em uma missão, **Continuar** retoma a missão. Enquanto um veículo estiver pausado, o botão Pausar vira **Continuar**, e o botão fica destacado.

Quando o modo de voo do veículo consegue parar no lugar, Pausar mantém o veículo nesse modo. Em outros modos, Pausar troca o veículo para o modo Manter dele. Continuar pede uma prévia e um deslize, como os outros comandos enviados ao veículo.

Pausar pede um segundo clique por padrão. Você pode mudar isso em **Editar controles de voo**.

## Mudar a altitude

![A caixa Mudar altitude: uma leitura Agora 42 m, um botão de menos, um campo com 42 e a unidade m, um botão de mais, a linha Acima da casa, e um botão laranja com o texto Ir para 42 m](https://docs.uavmatrix.com/img/mavcraft/flight-controls-altitude.webp)

Clique no botão de altitude para abrir **Mudar altitude**. A caixa mostra a altitude atual como **Agora**, e o alvo acima da casa na unidade que você usa. Defina-o com os botões **−** e **+**, ou digite-o, depois pressione **Ir para** a nova altura. Quando o alvo é a altitude atual, a caixa avisa e o botão fica desligado.

Com vários veículos selecionados, a caixa começa pelo mais alto. O comando passa pela mesma prévia dos outros comandos da frota, para que você confira cada veículo antes de deslizar para enviar.

A altitude também pode ser ajustada em um passo fixo a cada clique, em vez de abrir a caixa. Escolha **Passos** para isso em **Editar controles de voo**.

## Mudar a velocidade

![A caixa Velocidade no solo: uma leitura Agora 6,5 m/s, um botão de menos, um campo com 7 e a unidade m/s, um botão de mais, e um botão laranja com o texto Definir 7 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-speed.webp)

Clique no botão de velocidade para abrir a caixa de velocidade. Ela se chama **Velocidade no solo** na maioria dos veículos, ou **Velocidade aerodinâmica** para aviões, e mostra o valor atual como **Agora**. Defina o alvo com **−** e **+**, ou digite-o, depois pressione **Definir** com a nova velocidade.

Uma mudança de velocidade só é aceita em Auto ou Guiado. Em qualquer outro modo, a prévia avisa que ela *Não aceita em ...*, então mude o modo antes.

## Raio (aviões)

O botão **Raio** aparece somente para aviões. Ele define o raio do círculo que os aviões voam ao orbitar, em Orbitar, Guiado, Retorno e nas órbitas de missão. Defina-o também antes da decolagem.

## Orbitar aqui

**Orbitar aqui** não fica na fileira. Clique com o botão direito em um ponto do mapa e escolha **Orbitar aqui…**. Um cartão pede o raio, a direção, a velocidade e a altitude, e um círculo no mapa mostra a órbita, que você pode arrastar para redimensioná-la.

Somente veículos que conseguem circular um ponto oferecem essa opção. Em um copter, o manche de aceleração ainda sobe e desce no modo círculo, então mantenha-o centralizado enquanto o veículo orbita. A prévia avisa quando um veículo voa primeiro até o centro, em Guiado, e depois para o círculo.

## Abortar pouso

**Abortar pouso** aparece somente enquanto o veículo ativo voa a parte de pouso de uma missão. É uma arremetida: o veículo sobe até a altitude de aborto do pouso e voa o pouso de novo. Ele pede um segundo clique por padrão.

O botão só aparece para veículos que conseguem arremeter, como o ArduPlane e o QuadPlane.

## Retomar missão

**Retomar missão** é um cartão na visão de voo. Ele aparece depois que uma missão para, por exemplo após Retorno, Pouso ou um desarme, e acompanha o ponto em que o veículo parou:

- Enquanto o veículo ainda estiver armado, o cartão oferece **Continuar missão no PP** e um número de ponto de passagem.
- Depois que o veículo é desarmado, você escolhe **Retomar a partir de** um ponto de passagem com um contador. O cartão pode então **Enviar missão a partir do PP** e dizer *Arme o veículo e depois inicie a missão*.
- Quando o veículo pousou depois do último ponto de passagem, o cartão diz *Pousou após o último ponto de passagem* e pergunta se deve remover a missão do veículo. **Manter** deixa a missão nele.

Retomar pula os pontos de passagem já voados e mantém as configurações de decolagem, velocidade e câmera do plano.

Source: https://docs.uavmatrix.com/pt/mavcraft/flight-controls/

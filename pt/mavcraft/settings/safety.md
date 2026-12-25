# Segurança

> Defina o que o seu veículo ArduPilot ou PX4 faz com bateria baixa, rádio perdido ou estação de controle perdida, além da altitude de retorno, velocidade de pouso e geocerca, no MavCraft GCS.

A aba **Segurança** na borda direita define o que o veículo faz sozinho quando algo dá errado. Essas configurações são parâmetros do veículo, então continuam funcionando quando o MavCraft está fechado.

Um valor é enviado ao veículo assim que você o altera. Você vê apenas as seções e configurações que o seu veículo tem. As imagens aqui mostram um multicóptero ArduPilot. **Mostrar todos os parâmetros** abre a lista completa em Params.

> **Teste antes de confiar**
>
> Depois de uma mudança, teste-a no chão com as hélices retiradas, ou voe primeiro no [simulador](https://docs.uavmatrix.com/pt/mavcraft/simulator/).

## Bateria

![A seção Bateria: tensão baixa de 14 V com ação RTL, tensão crítica de 13,2 V com ação Pousar, capacidade baixa desligada e capacidade de 5200 mAh](https://docs.uavmatrix.com/pt/img/mavcraft/settings/safety-battery.webp)

Há dois níveis. O **baixo** deve deixar energia suficiente para voltar para casa. O **crítico** é a última chance de pousar.

- **Tensão baixa** e **Ação de nível baixo**: normalmente **RTL**.
- **Tensão crítica** e **Ação crítica**: normalmente **Pousar**.
- **Capacidade baixa:** também conta como baixa quando restam menos mAh que este valor. 0 desliga.
- **Capacidade:** o tamanho da bateria em mAh.

Um ponto de partida comum para LiPo é 3,5 V por célula para baixa e 3,3 V para crítica. Para 4 células, isso dá 14,0 V e 13,2 V. Confira o datasheet da sua bateria.

No PX4, os níveis são em porcentagem: **Baixa**, **Crítica** e **Limite de emergência**.

## Rádio

![A seção Rádio: Ação do rádio RTL e PWM do rádio 975 µs](https://docs.uavmatrix.com/pt/img/mavcraft/settings/safety-radio.webp)

O que o veículo faz quando o sinal do transmissor é perdido.

- **Ação do rádio:** normalmente **RTL**.
- **PWM do rádio:** o sinal conta como perdido quando o acelerador fica abaixo deste valor. Defina-o pelo menos 10 µs abaixo do seu acelerador mais baixo, e acima do que o receptor envia quando perde o transmissor.

No PX4, o **Timeout de perda do rádio** é o tempo que o sinal precisa ficar ausente.

## Link da GCS

![A seção Link da GCS: Ação da GCS RTL e Timeout da GCS 5 segundos](https://docs.uavmatrix.com/pt/img/mavcraft/settings/safety-gcs.webp)

O que o veículo faz quando deixa de ouvir o MavCraft.

- **Ação da GCS:** o que fazer. Ligue isso quando voar sem transmissor, por exemplo por 4G.
- **Timeout da GCS:** quantos segundos esperar. Uma rede móvel pode ter pequenas falhas, então 5 segundos ou mais evitam alarmes falsos.

> **observação**
>
> Com isso ligado, fechar o MavCraft ou o link dele durante o voo também aciona a ação.

## EKF

![A seção EKF: Ação do EKF Pousar e Limite do EKF 0,8](https://docs.uavmatrix.com/pt/img/mavcraft/settings/safety-ekf.webp)

O EKF calcula onde o veículo está. Quando ele deixa de ter certeza, por exemplo com GPS ruim ou bússola perturbada, esta ação começa. Mantenha o limite em 0,8, a não ser que saiba por que está mudando.

## Retorno

![A seção Retorno: altitude de retorno 30 m, velocidade de retorno 0, orbitar sobre a casa por 5 segundos e velocidade de pouso 0,5 m/s](https://docs.uavmatrix.com/pt/img/mavcraft/settings/safety-return.webp)

- **Altitude de retorno:** o veículo sobe até esta altura antes de voar para casa. Defina-a acima de todas as árvores, mastros e prédios ao seu redor.
- **Velocidade de retorno:** 0 usa a velocidade normal do veículo.
- **Orbitar sobre o ponto de casa:** quanto tempo ele espera acima da casa antes de pousar.
- **Velocidade de pouso:** a velocidade da última parte do pouso.

## Geocerca

![A seção Geocerca: Cerca ligada, altitude máxima 100 m, raio 300 m e ação da cerca RTL ou Pousar](https://docs.uavmatrix.com/pt/img/mavcraft/settings/safety-fence.webp)

Um limite onde o veículo retorna.

- **Cerca:** ligada ou desligada.
- **Altitude máxima** e **Raio:** medidos a partir da casa.
- **Ação da cerca:** o que acontece quando ele chega lá.

Para desenhar áreas para ficar dentro e áreas para evitar no mapa, use a aba **Cerca** em [Planejar](https://docs.uavmatrix.com/pt/mavcraft/plan/).

## Offboard (PX4)

![A seção Offboard em um veículo PX4: ação em perda do offboard, modo Posição](https://docs.uavmatrix.com/pt/img/mavcraft/settings/px4-offboard.webp)

O que um veículo PX4 faz quando um computador de bordo, que o pilota no modo Offboard, para de responder.

## Outros pilotos automáticos

Alguns controladores de voo se apresentam como ArduPilot ou PX4, mas usam nomes de parâmetros próprios. Nesse caso, o MavCraft lista os parâmetros que parecem relacionados à segurança. Leia o manual do controlador de voo antes de alterá-los.

Source: https://docs.uavmatrix.com/pt/mavcraft/settings/safety/

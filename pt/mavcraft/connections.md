# Conexões

> Conecte o MavCraft GCS por USB, UDP ou TCP, ou a um drone UAVcast pela rede 4G ou 5G com o Connect ID dele. Adicione veículos, salve frotas e teste a demo.

Abra a gaveta **Conexões** clicando no chip de link na barra superior. Ela mostra com o que você está conectado, e é onde você conecta, adiciona veículos e testa a demo.

![A gaveta Conexões, conectada a um link UDP](https://docs.uavmatrix.com/pt/assets/images/drawer-link-01990e5146102dbd78e867cfed374fa8.webp)

## Duas formas de conectar

A seção **Conectar** tem duas abas:

- **Local:** um veículo próximo, por USB, rádio de telemetria, Wi-Fi ou uma porta de rede deste computador.
- **UAVcast 4G/5G:** um drone com UAVcast-Pro em qualquer lugar da internet, pela rede 4G ou 5G, sem redirecionamento de portas e sem VPN.

## Conectar um link local

![O painel Conectar na aba Local: um botão Buscar veículo, a caixa de seleção Conectar ao iniciar e as opções de Conexão manual Serial, UDP e TCP, com uma porta de escuta e um botão Conectar](https://docs.uavmatrix.com/img/mavcraft/connections-local.webp)

1. Abra **Conexões** e fique na aba **Local**.

2. Clique em **Buscar veículo**. O MavCraft procura um veículo na UDP 14550, na TCP 5760 e em autopilotos USB ou rádios de telemetria. Ative **Conectar ao iniciar** se quiser que isso aconteça toda vez que o app abrir.

3. Ou escolha um link em **Recentes**, ou abra **Conexão manual** e escolha o tipo:

   - **Serial:** escolha a porta e a taxa de baud (de 9600 a 921600).
   - **UDP:** a porta de escuta (14550 é a mais comum).
   - **TCP:** o host e a porta. O simulador escuta na TCP 5760.

## Conectar a um drone UAVcast (4G/5G)

Primeiro, no drone:

![A página Ground Control Stations do UAVcast-Pro: a chave Direct link está ligada, e a caixa Connect ID tem um botão Copy](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-direct-link.webp)

1. No UAVcast-Pro, abra **Ground Control Stations**.
2. Ligue **Direct link** e copie o **Connect ID** do drone. Ele tem 64 caracteres, usando os dígitos de 0 a 9 e as letras de a até f.

Depois, no MavCraft:

![O painel Trocar link com a aba UAVcast 4G/5G selecionada: uma caixa de Connect ID, um campo Nome, um botão Adicionar veículo desativado e o link Mostrar o Connect ID deste computador](https://docs.uavmatrix.com/img/mavcraft/connections-uavcast.webp)

1. Abra **Conexões** e escolha a aba **UAVcast 4G/5G**.
2. Cole o Connect ID. Dê um nome ao drone, se quiser, e escolha **Conectar**.
3. O MavCraft mostra **À espera de aprovação** e um código de aprovação. No UAVcast-Pro, em **Ground Control Stations › Direct link**, digite este código no pedido e permita.

![O aviso de aprovação do UAVcast-Pro: um pedido do MavCraft pede para conectar, com seis caixas para o código de 6 dígitos e os botões Negar, Permitir só visualização e Permitir](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-approve.webp)

Depois que você permitir, a telemetria e o vídeo começam sozinhos. O chip mostra se o caminho é **Direta** ou **Relay**. Um relay só é usado quando um caminho direto está bloqueado, e o link continua criptografado de qualquer forma.

Se precisar de um código, você também pode copiar o próprio Connect ID deste computador com **Mostrar o Connect ID deste computador**. Permita somente um pedido que mostre o código que você espera, porque nomes podem ser falsificados.

> **observação**
>
> Ativar o Direct link no drone exige uma conta de administrador no UAVcast-Pro. O link fica desligado em um drone que não tenha uma.

## Adicionar um veículo

Clique em **Adicionar veículo** para voar com mais de um veículo ao mesmo tempo. Os veículos já conectados continuam conectados. O novo entra na frota sozinho, pelo próprio link: um Connect ID na aba UAVcast, ou uma porta UDP, um endereço TCP ou uma porta USB na aba Local.

Cada veículo precisa do próprio link. Se dois veículos compartilharem um ID de sistema, o MavCraft oferece dar um novo ID a um deles, o que reinicia o autopiloto desse drone. O drone precisa estar desarmado antes.

## O cartão de status

![O cartão de status enquanto conectado: um rótulo Conectado com o botão Desconectar, um botão de salvar e Adicionar veículo, e uma linha de link UDP com seu menu ⋯](https://docs.uavmatrix.com/img/mavcraft/connections-status.webp)

O cartão de status no topo mostra quantos links estão abertos e quantos veículos estão OK, aguardando ou perdidos. Cada link é uma linha:

- **Filtrar veículos** encontra um veículo pelo nome ou pelo link.
- O menu **⋯** de uma linha reúne as ações desse link, como copiar o Connect ID ou fechar o link.
- **Clique duas vezes** em um nome para renomeá-lo.
- **Desligar tudo** fecha todos os links.

## Frotas salvas

![A seção Frotas salvas com uma frota chamada Equipe de levantamento, três links e botões para salvar em um arquivo, excluir e abrir, e Abrir arquivo da frota](https://docs.uavmatrix.com/pt/img/mavcraft/settings/link-fleets.webp)

**Frotas salvas** guarda um conjunto de links com um nome, para você abrir vários veículos juntos. Conecte seus drones e clique no botão salvar ao lado de **Adicionar veículo**. Clique em **Abrir** para conectar a todos de novo, ou salve a frota em um arquivo e abra-o em outro computador.

## Sua posição

![A seção Sua posição: fonte GPS por série/USB, porta serial, baud 9600, Sem posição ainda e Posição perdida após 3 segundos](https://docs.uavmatrix.com/pt/img/mavcraft/settings/link-position.webp)

Informa ao MavCraft onde **você** está. O modo Siga-me e os rastreadores de antena precisam disso. Escolha uma **Fonte**:

- **GPS por série/USB:** um receptor GPS conectado a este computador.
- **NMEA por TCP** ou **UDP:** um app de celular que compartilha o GPS dele pelo Wi-Fi.
- **Localização deste computador:** fácil, mas costuma ter precisão de dezenas de metros.

**Posição perdida após** é quanto tempo o Siga-me espera por uma nova posição antes que o veículo pare e mantenha a posição.

## Demo

![A seção Demo da gaveta Conexões: um botão Iniciar modo demo e um botão que abre mais simuladores, com uma breve descrição](https://docs.uavmatrix.com/img/mavcraft/connections-demo.webp)

A **Demo** inicia quatro drones simulados que voam uma missão sozinhos, com vídeo, avisos e tráfego aéreo simulado. Nada aqui acessa hardware real. Assuma o controle a qualquer momento: troque o modo, arme ou envie uma missão. Conectar um veículo real encerra a demo.

- **Iniciar modo demo** inicia a demo de quatro drones.
- Em **Mais simuladores** você pode iniciar um único simulador ArduCopter ou PX4, um enxame de 2 a 20 copters, ou um voo de balão ou foguete.
- Para um enxame, escolha o número de copters, o layout no solo (linha, grade ou círculo) e o espaçamento entre eles, de 3 a 50 m.

A demo se identifica em todos os lugares onde roda. Pare-a no mesmo lugar.

## Avançado

**Avançado** reúne as configurações que a maioria das pessoas nunca altera.

### Estação de controle terrestre

![As configurações da estação de controle terrestre: ID do sistema MAVLink 255, Emitir heartbeat ligado, Somente visualização neste dispositivo desligado](https://docs.uavmatrix.com/pt/img/mavcraft/settings/link-ground-station.webp)

- **ID do sistema MAVLink:** o ID com que este app envia mensagens, de 1 a 255. 255 é o ID usual de uma estação de controle terrestre. Use outro quando duas estações controlarem o mesmo veículo.
- **Emitir heartbeat:** avisa o veículo de que uma estação de controle terrestre está presente. A [failsafe da GCS](https://docs.uavmatrix.com/pt/mavcraft/settings/safety/#gcs-link) precisa disso.
- **Somente visualização neste dispositivo:** impede que este app envie qualquer coisa que altere o veículo. Em um link UDP ou TCP simples, só o MavCraft aplica isso, e não o veículo.

### Encaminhamento de MAVLink

![As configurações de encaminhamento MAVLink: Ativar desligado e nome do host localhost:14445](https://docs.uavmatrix.com/pt/img/mavcraft/settings/link-forwarding.webp)

Envia tudo o que o veículo transmite para outro programa, por exemplo o QGroundControl ou um script seu. Digite o endereço e a porta do programa em **Nome do host**.

```python
from pymavlink import mavutil

link = mavutil.mavlink_connection("udpin:0.0.0.0:14445")
link.wait_heartbeat()
print("Vehicle", link.target_system)
```

### Cursor-on-Target (TAK)

![As configurações de Cursor-on-Target: Enviar veículos desligado, endereço 239.2.3.1:6969, indicativo UAV e Mostrar como Friendly](https://docs.uavmatrix.com/pt/img/mavcraft/settings/link-cot.webp)

Mostra seus veículos no mapa do ATAK, WinTAK e iTAK.

1. Ative **Enviar veículos**.
2. Mantenha o endereço `239.2.3.1:6969` se os dispositivos TAK estiverem na mesma rede. Caso contrário, digite o endereço de um dispositivo TAK, ou da entrada UDP de um servidor TAK.
3. Escolha o **Indicativo**. O ID do veículo é acrescentado a ele, por exemplo UAV-1.

### Taxas de telemetria

![As configurações de Taxas de telemetria: Taxas em Auto, cerca de 3,7 kB/s vindos do veículo](https://docs.uavmatrix.com/pt/img/mavcraft/settings/link-rates.webp)

Com que frequência o veículo envia os próprios dados. **Auto** é o certo para a maioria dos links. Escolha **Personalizado** para um rádio lento e reduza as taxas até que a estimativa caiba. Um rádio a 57600 baud transporta cerca de 5 kB/s. **Veículo** mantém as taxas como o veículo as tem.

### Assinatura de mensagens

![As configurações de assinatura de mensagens: um campo de frase secreta com Gerar chave e Chave aleatória, a chave, Enviar chave ao veículo, Remover chave do veículo, Assinar meus links e Aceitar mensagens não assinadas](https://docs.uavmatrix.com/pt/img/mavcraft/settings/link-signing.webp)

Com a assinatura ativa, só uma estação de controle terrestre com a mesma chave pode comandar o veículo.

1. Conecte-se por um link em que você confia, como USB.
2. Digite uma frase secreta e clique em **Gerar chave**, ou clique em **Chave aleatória**.
3. Clique em **Enviar chave ao veículo**.
4. Ative **Assinar meus links** e reconecte.

A mesma frase secreta gera a mesma chave no Mission Planner. Guarde uma cópia dela. Se você perder a chave, conecte-se a um veículo ArduPilot por USB, que funciona sem ela, e remova a chave ali.

Source: https://docs.uavmatrix.com/pt/mavcraft/connections/

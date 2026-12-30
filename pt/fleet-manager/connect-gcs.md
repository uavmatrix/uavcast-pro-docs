# Conectar uma estação de controle terrestre

> Depois do pareamento, o Fleet Manager mostra o seu drone sem VPN e sem nada para configurar. Voe com ele pelo MavCraft, pelo link direto do drone, ou pelo QGroundControl ou Mission Planner, pela VPN própria do drone.

Depois que um drone é [pareado](https://docs.uavmatrix.com/pt/fleet-manager/pair-uav/), o Fleet Manager já o mostra no mapa ao vivo, transmite a telemetria dele e permite controlá-lo, sem VPN e sem nada para configurar. Essa conexão passa pela conexão criptografada do próprio drone, então, para a maioria das equipes, **não há mais nada a fazer aqui**: o Fleet Manager é a sua estação de controle terrestre, no navegador.

Você só precisa do restante desta página se também quiser voar com o drone a partir de softwares de controle terrestre separados no seu computador.

> **A VPN do Fleet Manager foi desativada**
>
> O Fleet Manager não executa mais uma VPN privada para a sua organização. Os drones alcançam o Fleet Manager pela própria conexão criptografada, e uma estação de controle terrestre se conecta pelo link direto do drone ou pela VPN própria do drone, como abaixo. A rede Tailscale ou ZeroTier de um drone, configurada no UAVcast-Pro, continua funcionando.

## Voar com o MavCraft

O [MavCraft](https://docs.uavmatrix.com/pt/mavcraft/) é o aplicativo de controle terrestre da UAVmatrix para Windows, macOS e Linux. Ele se conecta diretamente a um drone pelo **link direto** do drone — sem VPN, sem redirecionamento de portas e sem nada para abrir no seu roteador.

1. **Copie o Connect ID do drone.** No Fleet Manager, abra **Connect GCS** na barra lateral. Cada um dos seus drones mostra um **Connect ID**, o código que identifica o link direto dele. Copie o Connect ID do drone que você quer voar.
2. **Adicione a conexão no MavCraft.** No MavCraft, adicione uma conexão e cole o Connect ID. (Abrir o card **Open in MavCraft** de um drone no Fleet Manager preenche o Connect ID para você.)
3. **Aprove a estação de controle terrestre no drone.** Abra o UAVcast-Pro, vá em **Ground Control Stations** e, em **Direct link**, selecione **Allow** para a estação de controle terrestre que está aguardando. Confirme o código de 6 dígitos que o MavCraft mostra.

O MavCraft agora recebe o vídeo e a telemetria do drone pelo link direto. Cada estação de controle terrestre é aprovada por drone, então ninguém alcança o drone de outro operador.

## Voar com o QGroundControl ou o Mission Planner

O QGroundControl e o Mission Planner alcançam um drone por uma rede privada, e não pelo link direto. O Fleet Manager não fornece mais essa rede, então use a **VPN própria** do drone:

1. **Ative uma VPN no UAVcast-Pro.** No drone, abra o UAVcast-Pro e ative o **Tailscale** ou o **ZeroTier** nas configurações de VPN. Veja [Alcance seu drone via 4G com uma VPN](https://docs.uavmatrix.com/pt/uavcast-pro/connectivity/vpn/).

2. **Coloque a estação de controle terrestre na mesma rede.** Conecte o notebook com QGroundControl ou Mission Planner à mesma rede Tailscale ou ZeroTier, para que ele compartilhe um endereço privado com o drone.

3. **Envie os fluxos para ela.** No UAVcast-Pro, abra **Ground Control Stations** e adicione o endereço VPN do notebook como um destino, com as portas de telemetria e de vídeo. Veja [Envie telemetria e vídeo do drone para a sua estação de controle terrestre](https://docs.uavmatrix.com/pt/uavcast-pro/ground-stations/).

4. **Conecte o software de controle terrestre.**

   - **QGroundControl:** a telemetria na UDP 14550 conecta automaticamente. Para o vídeo, abra **Application Settings → Video**, defina **Source** como **UDP h.264 Video Stream** e a porta UDP como a que você definiu no UAVcast-Pro.
   - **Mission Planner:** escolha **UDP** na lista de conexão, selecione **Connect** e informe a porta de telemetria.

Para vários drones em um mesmo notebook e o layout das portas, veja [Transmita para várias estações de controle terrestre](https://docs.uavmatrix.com/pt/guides/multiple-ground-stations/).

Source: https://docs.uavmatrix.com/pt/fleet-manager/connect-gcs/

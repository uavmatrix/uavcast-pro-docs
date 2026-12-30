# Simulador

> Inicie o autopiloto real ArduPilot ou PX4 com um copter, avião, VTOL, rover ou submarino simulado no seu computador, a partir do MavCraft GCS, e teste as missões antes de voar.

A gaveta **Simulador** executa o código real do ArduPilot ou do PX4 no seu computador, com um veículo simulado. Use-a para aprender e para testar uma missão ou uma configuração de segurança antes de voar.

Clique em **Simulador** na barra superior enquanto nenhum veículo estiver conectado, ou clique com o botão direito no mapa de voo e escolha **Simular aqui**.

## Iniciar um veículo simulado

![A gaveta Simulador: a posição inicial, ArduPilot ou PX4, os tipos de veículo, o modelo, o firmware, o rumo, a velocidade da simulação, o número de veículos e o botão Iniciar e conectar](https://docs.uavmatrix.com/pt/img/mavcraft/settings/sim-drawer.webp)

1. **Casa:** arraste o pino laranja no mapa até o local onde o veículo deve começar.
2. Escolha **ArduPilot** ou **PX4**, o tipo de veículo e o **Modelo**.
3. Escolha a versão do **Firmware**. **Estável** é a mais usada.
4. Clique em **Iniciar e conectar**.

O simulador é baixado na primeira vez, cerca de alguns MB. Depois disso, funciona offline. O veículo então se comporta como um real: arme, troque o modo e envie uma missão.

- **Velocidade da simulação** faz o tempo passar mais rápido, por exemplo para testar uma missão longa.
- **Veículos** inicia um enxame. Cada veículo recebe seu próprio ID, com 5 m de distância entre eles.
- **Apagar parâmetros** começa com as configurações padrão, em vez das usadas da última vez.
- **Em execução** lista os veículos, com **Reiniciar** e **Parar**.

Para testar um plano, abra [Planejar](https://docs.uavmatrix.com/pt/mavcraft/plan/) e escolha **Voar no simulador**. O plano é enviado para você.

> **Windows e PX4**
>
> No Windows, o PX4 roda no WSL. Se você não o tiver, execute este comando uma vez no PowerShell como administrador e reinicie o Windows:
>
> ```powershell
> wsl --install
> ```

## Avançado

![A seção Avançado: um campo para uma linha de comando extra, com --rate 400 como exemplo, e Usar meu próprio build SITL](https://docs.uavmatrix.com/pt/img/mavcraft/settings/sim-advanced.webp)

- **Linha de comando extra:** opções passadas ao simulador. Para o PX4, digite os parâmetros como `NAME=VALUE`.
- **Usar meu próprio build SITL:** executa um programa que você compilou. Isso é necessário no macOS, ou para um firmware que você tenha alterado.

```bash
git clone --recurse-submodules https://github.com/ArduPilot/ardupilot
cd ardupilot
./waf configure --board sitl
./waf copter
# depois escolha build/sitl/bin/arducopter
```

Para uma prévia rápida, sem nenhuma configuração, use a [demo](https://docs.uavmatrix.com/pt/mavcraft/connections/#demo).

Source: https://docs.uavmatrix.com/pt/mavcraft/simulator/

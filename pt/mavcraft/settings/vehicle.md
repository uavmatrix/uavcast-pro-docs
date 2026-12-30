# Veículo, Saídas e Pré-voo

> Armar, decolar, mudar o modo de voo e verificar a saúde do veículo no MavCraft GCS. Mova servos e relés, acione funções auxiliares de RC e configure a lista de verificação de pré-voo.

Estas três abas na borda direita são sobre o veículo à sua frente.

## Ações

![A seção Ações da gaveta Veículo: Deslize para armar, Armar e decolar 10 m, Armar e iniciar missão, RTL, Pousar, Altitude de decolagem 10 m, e Velocidade no solo com um botão Definir](https://docs.uavmatrix.com/pt/img/mavcraft/settings/vehicle-actions.webp)

- **Deslize para armar:** arraste o controle até o outro lado. Deslize de novo para desarmar.
- **Armar e decolar:** arma o veículo e sobe até a **Altitude de decolagem** que você define abaixo dos botões.
- **Armar e iniciar missão:** voa a missão que está no veículo.
- **RTL** retorna para casa. **Pousar** pousa no ponto onde o veículo está.
- **Velocidade no solo:** muda a velocidade durante o voo.

> **perigo**
>
> Os motores podem começar a girar assim que o veículo estiver armado. Mantenha as pessoas longe das hélices, e retire as hélices quando testar na bancada.

## Modos de voo

![A seção Modos de voo com um botão por modo, como Stabilize, Guided, Loiter e RTL](https://docs.uavmatrix.com/pt/img/mavcraft/settings/vehicle-modes.webp)

Clique em um modo para mudar para ele. A lista mostra os modos que este veículo tem. Enquanto o veículo estiver armado, o MavCraft pede confirmação antes de mudar para um modo que precisa dos manches do piloto.

## Saúde

![A seção Saúde: RC OK, Variância do EKF 0,10, vibração, carga da CPU e qualidade do link, com bons valores em verde](https://docs.uavmatrix.com/pt/img/mavcraft/settings/vehicle-health.webp)

- **Variância do EKF:** o quanto o piloto automático tem certeza da própria posição. Verde é bom. O ArduPilot emite aviso em 0,8.
- **Vibração:** nos três eixos, em m/s². Fique abaixo de 30.
- **Carga da CPU** do controlador de voo.
- **Link:** mensagens por segundo, e quantas foram perdidas.

## Configuração e calibração

![A seção Configuração e calibração com botões para cada página de configuração, e Reiniciar veículo](https://docs.uavmatrix.com/pt/img/mavcraft/settings/vehicle-setup.webp)

Cada botão abre uma página em **Configuração**, como a de estrutura, bússola, rádio e teste de motores. **Reiniciar veículo** reinicia o controlador de voo. Ele só funciona com o veículo desarmado.

## Saídas

A aba **Saídas** move servos e liga e desliga relés manualmente, para uma garra, uma luz ou um disparador de câmera.

> **aviso**
>
> Saídas que acionam motores ou superfícies de controle podem mover o veículo. O MavCraft as oculta até você clicar em **+4 saídas de motor**, e pede confirmação antes de enviar qualquer coisa para elas ou enquanto o veículo estiver armado. Retire as hélices antes de testar.

### Saídas de servo

![A seção Saídas de servo: uma linha por saída com os botões Baixo, Médio, Alto e Alternar. A saída 9 se chama Garra e a saída 10 Luzes](https://docs.uavmatrix.com/pt/img/mavcraft/settings/outputs-servos.webp)

- **Baixo**, **Médio** e **Alto** enviam esse valor de PWM. **Alternar** vai para Baixo ou Alto, o que estiver mais distante.
- Clique no lápis para dar um nome à saída e definir os valores de Baixo e Alto. Eles começam em 1100 e 1900 µs, e são salvos para este veículo.
- O ArduPilot só deixa mover saídas não atribuídas, de passagem RC, garra ou pulverizador. As outras aparecem marcadas como **em uso**.

### Relés

![A seção Relés com um relé chamado Holofote e os botões Desligado, Ligado e Alternar](https://docs.uavmatrix.com/pt/img/mavcraft/settings/outputs-relays.webp)

Uma linha para cada relé configurado no veículo. Clique no lápis para dar um nome a eles.

Nenhum relé na lista? Defina a função e o pino do relé em Params, por exemplo:

```text
RELAY1_FUNCTION  1
RELAY1_PIN       54
```

### Funções auxiliares

![A seção Funções auxiliares com linhas para Camera Trigger, Gripper, Fence Enable e Relay2 On/Off, cada uma com Baixo, Médio e Alto](https://docs.uavmatrix.com/pt/img/mavcraft/settings/outputs-aux.webp)

Aciona uma das funções auxiliares de RC do ArduPilot sem um interruptor no transmissor. Escolha uma função na lista e clique em **Baixo**, **Médio** ou **Alto**, como se você tivesse movido o interruptor. Clique em **+** para adicionar uma linha. As linhas são salvas para este veículo.

### Saídas do PX4

![A seção Atuadores offboard em um veículo PX4: Atuador 1 na MAIN 5 e Atuador 2 na MAIN 6, com Baixo, Médio e Alto](https://docs.uavmatrix.com/pt/img/mavcraft/settings/px4-actuators.webp)

No PX4 você pode mover as saídas configuradas como **Offboard Actuator Set 1** até **6**. Defina essa função antes em **Configuração › Atuadores**. **Saídas ao vivo** mostra o valor de todas as saídas neste momento.

## Pré-voo

A aba **Pré-voo** mostra a sua lista de verificação, com uma lista separada para multicópteros, aviões, VTOLs e rovers. O MavCraft escolhe a lista que corresponde ao veículo conectado. O contador no topo mostra quantos itens já passaram.

### Verificações do piloto automático

![A seção Verificações do piloto automático: Não é possível armar, com Bússola não calibrada em vermelho e um link Corrigir](https://docs.uavmatrix.com/pt/img/mavcraft/settings/preflight-autopilot.webp)

O que o próprio piloto automático diz sobre o armamento. Se ele não puder armar, cada motivo aparece aqui, e **Corrigir** abre a página onde você pode resolver o problema.

### Verificações automáticas

![A seção Verificações automáticas: GPS fix, satélites, bateria, EKF e outras verificações com um ponto verde, amarelo ou vermelho, o valor atual e o limite](https://docs.uavmatrix.com/pt/img/mavcraft/settings/preflight-automatic.webp)

O MavCraft lê estes dados do veículo. Verde significa que passou, vermelho que não passou, e amarelo significa que ainda não há informação. O número cinza à direita é o limite. Clique no lápis no topo da gaveta para mudar os limites, ou para adicionar e remover verificações.

### Verificações manuais

![A seção Manual: uma lista de caixas de seleção, como Hélices presas e sem danos, e Bateria presa](https://docs.uavmatrix.com/pt/img/mavcraft/settings/preflight-manual.webp)

Itens que só você pode ver. Marque-os enquanto anda ao redor do veículo. As marcações são apagadas após cada voo. Use o lápis para escrever os seus próprios itens.

### Opções

![A seção Opções com Avisar ao armar ligado](https://docs.uavmatrix.com/pt/img/mavcraft/settings/preflight-options.webp)

**Avisar ao armar** pergunta antes se você deslizar para armar com itens em aberto. Ele nunca bloqueia o armamento.

Source: https://docs.uavmatrix.com/pt/mavcraft/settings/vehicle/

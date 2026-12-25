# Visão Planejar

> Monte uma missão na visão Planejar do MavCraft GCS, grave-a no veículo, inicie ou retome-a, confira as estatísticas, adicione padrões de levantamento e cercas, e armazene o mapa da missão em cache para voar offline.

A visão Planejar é onde você monta uma missão: os pontos de passagem, decolagem, pouso e retorno que um veículo voa. Abra-a pelo botão **Planejar** na barra esquerda.

> **Software em alfa**
>
> O MavCraft GCS está em alfa. Confira cada missão no mapa e na lista antes de gravá-la, e teste-a primeiro no simulador.

## Visão geral

![A visão Planejar: o mapa na parte de cima, com uma missão de seis itens desenhada sobre imagens de satélite de Mestia, Geórgia, e a lista da missão em um painel abaixo, com o botão Gravar e as abas Missão, Cerca e Rally na barra de ferramentas](https://docs.uavmatrix.com/img/mavcraft/plan-overview.webp)

O mapa ocupa a parte de cima da tela. A **lista da missão** corre pela parte de baixo: uma linha por item, com o comando, os parâmetros, a posição, a altitude e o referencial, além da distância, da inclinação, do rumo e do tempo estimado a partir do item anterior. A primeira linha, **Casa**, está sempre lá.

Você pode planejar sem um veículo. Adicione, mova e salve pontos de passagem com nada conectado. **Ler** e **Gravar** precisam de um veículo que o MavCraft consiga ver, então ficam apagados até que um se conecte. Um plano que você alterou mostra a marca **Não salvo**.

## Criar uma missão

- **Adicionar um ponto de passagem:** clique no mapa. O ponto vai para o fim da missão, na altitude e no referencial padrão definidos na barra de ferramentas.
- **Adicionar outros itens:** use **+Decolagem**, **+Ponto de passagem**, **+Pouso** ou **+RTL** na barra de ferramentas, ou use o botão **+** de uma linha para adicionar um item depois dela.
- **Editar uma linha:** mude o comando na lista, ou digite os valores na própria linha.
- **Reordenar:** arraste uma linha pela alça até um novo lugar na lista. Você também pode selecionar uma linha e usar as setas **Mover para cima** e **Mover para baixo**.
- **Excluir:** selecione uma linha e pressione **Del**, ou use o botão de excluir da linha.

A casa sempre fica em primeiro. Um ponto de passagem em 0° 0° não tem posição: o MavCraft o marca como tal, porque o ArduPilot o voaria como “onde o veículo está agora”. Clique no marcador dessa linha e arraste-o até o lugar que você quer.

## Gravar a missão no veículo

![Close da linha da missão, com o chip Gravado no Veículo 1, os botões Ler e Gravar acima delas, e as colunas Comando, P1 a P4, Lat, Lon e Alt](https://docs.uavmatrix.com/img/mavcraft/plan-mission-list.webp)

Clique em **Gravar** na barra de ferramentas para enviar a missão ao veículo conectado. **Ler** faz o contrário: carrega a missão do veículo no mapa.

![A barra de ferramentas da visão Planejar com as abas Missão, Cerca e Rally, um chip verde com o texto Gravado no Veículo 1, 6 itens, 19:16, e os botões Ler e Gravar](https://docs.uavmatrix.com/img/mavcraft/plan-write-chip.webp)

O chip ao lado dos botões diz o que o veículo tem:

- **Gravando no veículo, com uma barra de progresso:** os itens estão sendo enviados. O chip conta cada um conforme é enviado.
- **Gravado no veículo, com a contagem de itens e a hora:** o veículo tem este plano.
- **Ainda não está no veículo:** o plano na tela mudou desde que foi gravado ou lido. Pressione **Gravar** para enviá-lo.
- **Tem outro plano:** o plano do veículo foi substituído por outra estação de controle terrestre ou por um script. Leia-o, ou grave este.
- **Não gravado, com um motivo:** o veículo recusou um item. O motivo diz o que está errado, por exemplo “item inválido” ou “o referencial de altitude não é suportado”. Clique na mensagem para selecionar o item a que ela se refere, altere-o e grave de novo.

## Iniciar uma missão

Inicie a missão gravada pela seção **Ações** da gaveta **Veículo** na visão de voo. **Iniciar missão** pede confirmação antes de começar. **Armar e iniciar missão** arma o veículo primeiro, se ele não estiver armado.

- **Retomar missão:** se o veículo parou no meio do caminho, por exemplo após um RTL ou um pouso, o cartão **Retomar missão** na visão de voo oferece continuar a partir de um ponto de passagem que você escolher. Ajuste o ponto com as setas e depois continue. Se nenhum ponto foi alcançado ainda, o cartão diz que a missão começará do início.
- **Abortar pouso:** enquanto o veículo está armado, em AUTO e voando um item de pouso, aparece **Abortar pouso**. Ele faz o veículo subir até a altitude de aborto do pouso e voar o pouso de novo. É somente para o ArduPlane e o QuadPlane.
- **Mudar velocidade:** a visão de voo pode mudar a velocidade de cruzeiro em voo. O ArduPlane aceita em AUTO, Guiado ou AVOID_ADSB. O Copter aceita em AUTO, Guiado, RTL, FOLLOW ou AVOID_ADSB. Um aumento de 5 m/s ou mais pede confirmação.
- **Orbitar aqui:** clique com o botão direito em um ponto do mapa e escolha **Orbitar aqui…** para definir o raio, a direção, a velocidade e a altitude dele. É preciso um veículo em voo que consiga orbitar.

## Estatísticas da missão

O número de itens no fim da barra de ferramentas abre o painel de estatísticas da missão (a dica diz “Mostrar estatísticas da missão”). Ele calcula o que a missão consome antes de você voar.

![O grupo Tempo de voo do painel de estatísticas da missão: total 12:23, cruzeiro 11:18, subida 0:12, descida 0:53, esperas e atrasos 0:00 e retorno à casa 0:00](https://docs.uavmatrix.com/img/mavcraft/plan-stats-flight-time.webp)

- **Tempo de voo:** o total, e quanto dele é cruzeiro, subida, descida, esperas e atrasos, além do retorno à casa.
- **Rota:** a distância, quanto dela é feito de volta à casa, o ponto mais distante da casa, e a altura acima da casa e acima do solo.
- **Bateria:** a carga usada e o que resta no pouso. Isso precisa da capacidade da bateria definida em **Configuração › Bateria**. A corrente média vem dos voos deste veículo com um minuto ou mais, ou você pode digitar um valor próprio.
- **Outros:** o número de itens de foto, como a missão termina, e as taxas de subida e descida.

As alturas acima do solo precisam da elevação do terreno, definida em **Configurações do mapa**. Sem ela, o MavCraft conta as alturas do terreno como alturas acima da casa.

## Levantamento, cerca e rally

- **+Levantamento:** adiciona um padrão de levantamento. **Grade** voa faixas de ida e volta sobre uma área. **Corredor** voa faixas ao longo de uma estrada, um rio ou uma linha de transmissão. **Estrutura** voa anéis ao redor de um prédio ou torre, camada por camada. Um tipo de veículo que não consegue voar missões de levantamento mostra essas opções como indisponíveis.
- **Cerca:** a aba **Cerca** desenha áreas e círculos de permanência e de exclusão. Áreas de permanência são onde o veículo deve ficar. Áreas de exclusão são onde ele não deve entrar. Defina o que o veículo faz na cerca na gaveta **Segurança**. Veja [Gavetas de configurações](https://docs.uavmatrix.com/pt/mavcraft/settings/).
- **Rally:** a aba **Rally** adiciona pontos de encontro. Clique no mapa para colocar cada um.

![A aba Cerca da barra de ferramentas da visão Planejar, com os botões Ler e Gravar, os quatro botões Área de permanência, Círculo de permanência, Área de exclusão e Círculo de exclusão, e a mensagem de que nenhuma zona foi definida ainda](https://docs.uavmatrix.com/img/mavcraft/plan-fence-tab.webp)

As abas Cerca e Rally têm seus próprios botões **Ler**, **Gravar**, **Carregar** e **Salvar**.

## Armazenar esta missão em cache para uso offline

**Armazenar esta missão em cache** (o ícone de nuvem na barra de ferramentas) baixa os tiles do mapa e o terreno ao redor da missão, para que você possa voá-la sem internet. Um ponto no botão mostra se a área está em cache (verde) ou parcialmente em cache (âmbar). O item de pré-voo offline, em **Planejar › Armazenar esta missão em cache**, lista o que está faltando.

Source: https://docs.uavmatrix.com/pt/mavcraft/plan/

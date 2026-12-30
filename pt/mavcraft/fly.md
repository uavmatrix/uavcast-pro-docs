# Visão de voo

> Use a visão de voo do MavCraft GCS: o HUD e suas opções, o editor de layout do HUD, os menus do botão direito no mapa e no veículo, e as linhas de direção, etiquetas e espaço aéreo do mapa.

A visão de voo é onde você acompanha e controla um veículo. O mapa ocupa a tela toda. O HUD fica em um painel no canto superior esquerdo, e a faixa de mensagens corre pela parte de baixo. A barra superior mostra o nome do veículo, o firmware, o estado de armamento, o modo de voo, o fix do GPS, a bateria e o link.

![A visão de voo com um copter conectado: HUD no canto superior esquerdo, mapa, faixa de telemetria na parte inferior esquerda e as abas das gavetas à direita](https://docs.uavmatrix.com/img/mavcraft/fly-main.webp)

- **Barra esquerda:** alterna entre Voar, Planejar, Configuração, Parâmetros e Ferramentas. Logs, App e Ajuda ficam na parte de baixo.
- **Barra direita:** abre as gavetas de configurações do veículo. Veja [Gavetas de configurações](https://docs.uavmatrix.com/pt/mavcraft/settings/).
- **Faixa de telemetria:** altitude, velocidade no solo, subida, rumo, distância da casa, ponto de passagem, acelerador e corrente. Desligue-a em **Mapa › Faixa de telemetria** se quiser um mapa mais limpo.
- **Controles de voo** e **Medidor** (no canto superior direito) adicionam seus próprios instrumentos. Veja [Medidores](https://docs.uavmatrix.com/pt/mavcraft/gadgets/).
- **Mapa ou vídeo na visão principal:** dê um duplo clique no painel do HUD ou do vídeo para trocá-lo com a visão principal.

## HUD

O HUD é o painel de cabine: horizonte artificial, escada de inclinação, fita de rumo, fitas de velocidade e altitude, e os itens de status. Arraste-o para movê-lo e arraste um canto para redimensioná-lo. Clique com o botão direito nele para abrir o menu.

Fixe o HUD em um veículo com **Manter HUD neste veículo** (no menu do botão direito do veículo), para que escolher outro veículo não o mova.

### Opções do HUD

Clique com o botão direito no HUD (ou no vídeo) para abrir o menu dele:

| Opção | O que faz |
| --- | --- |
| **Sobreposição do HUD: Completo, Mínimo, Desligado** | Quanto do HUD é desenhado sobre o vídeo. |
| **Visualização principal: Mapa ou Vídeo** | Qual visão ocupa a tela. |
| **Editar disposição do HUD…** | Move, redimensiona, oculta ou reestiliza cada elemento. Veja abaixo. |
| **Itens do usuário** | Adiciona valores extras de telemetria ao HUD. |
| **Cor do céu e do solo** | Muda as duas cores do horizonte, ou as restaura. |
| **Tensão por célula da bateria** | Mostra volts por célula: desligado, automático a partir da tensão, ou um número fixo de células. |
| **Visão sintética** | Mostra o terreno atrás do HUD, com o mapa sobreposto a ele. |
| **Mostrar ícones** | Mostra ou oculta as barras de link e os marcadores de casa e de ponto de passagem. |
| **Réguas de velocidade e altitude** | Velocidade a partir do solo ou aerodinâmica, e altitude acima da casa ou acima do nível do mar. |
| **Itens do HUD** | Mostra ou oculta cada item: rumo, velocidade, altitude, conexão, erro de trajetória, rolagem e arfagem, GPS, bateria, bateria 2, EKF, vibração, status de pré-armamento, ângulo de ataque, vento, relógio e mensagens do autopiloto. |
| **Trocar mapa e vídeo** | Troca as visões (pressione **V**). |
| **Tela cheia** | Preenche a janela com o HUD ou o vídeo. |

O menu também tem **Vídeo** (escolha um stream, grave-o ou abra-o em janela própria), **Estatísticas do stream** e **Toque para apontar o gimbal**. Eles são explicados na aba Vídeo em [Gavetas de configurações](https://docs.uavmatrix.com/pt/mavcraft/settings/#video).

### Editor de layout do HUD

Escolha **Editar disposição do HUD…** para mudar o HUD. Cada tipo de veículo tem a própria disposição: multicóptero, helicóptero, avião, VTOL, rover, barco, submarino e outros. Sua primeira mudança dá a esse tipo a própria disposição. Sem veículo conectado, o editor mostra valores de exemplo.

- **Mova** um elemento arrastando-o. **Redimensione-o** por um canto. Segure **Alt** para posicioná-lo sem encaixar na grade.
- **Oculte** um elemento com **Del** ou com o ícone de olho na lista **Elementos**.
- **Desfaça** e **refaça** com **Ctrl+Z** e **Ctrl+Shift+Z**.
- Para cada elemento você pode definir a cor, a opacidade, o fundo, o tamanho, a espessura da linha, o contorno e o tamanho e a espessura do texto. A escada de inclinação tem espaçamento, alcance, arco de rolagem e configurações de marcas.
- **Copiar para…** dá esta disposição a outros tipos de veículo. **Exportar** salva a disposição em um arquivo, e **Importar** carrega uma.
- **Repor predefinição** devolve todos os elementos ao padrão desse tipo de veículo.
- **Adicionar valor** coloca qualquer valor de telemetria no HUD.

Pressione **Concluído** para sair do editor.

![O editor de layout do HUD para um multicóptero, com a lista Elementos à direita](https://docs.uavmatrix.com/pt/assets/images/hud-editor-59a3ebfb04838abf185f135ee482b21d.webp)

![O menu do botão direito do HUD](https://docs.uavmatrix.com/pt/assets/images/hud-menu-3b5f5cbbaaa982d950c8984bd23869b6.webp)

## Botão direito no mapa

Clique com o botão direito em qualquer ponto do mapa. O topo do menu mostra as coordenadas e a altura e o rumo a partir do veículo. Os itens que precisam de um veículo em voo ficam apagados até que um esteja conectado.

| Opção | O que faz |
| --- | --- |
| **Voar até aqui** | Envia o veículo a este ponto, mantendo a altitude dele. Veja a prévia primeiro. |
| **Voar até aqui na altitude…** | O mesmo, em uma altitude que você escolhe. |
| **Voar até as coordenadas…** | Digite uma posição para voar até ela. |
| **Orbitar aqui…** | Circula este ponto: raio, direção, velocidade e altitude. Arraste a alça no mapa para mudar o raio. |
| **Decolar…** | Decola e escolhe a altitude. Veja a prévia primeiro. |
| **Apontar câmera aqui** | Direciona o veículo e o gimbal para este ponto. **Apontar câmera para as coordenadas…** faz o mesmo para uma posição digitada. |
| **Tirar foto agora** e **Gimbal** | Dispara a câmera, ou olha direto para baixo ou para a frente. **Parar de apontar** limpa o alvo. |
| **Área coberta pela câmera** | Desenha o que a câmera vê, com uma área por foto para conferir a sobreposição. |
| **Definir casa** | Define a casa aqui, ou define a origem do EKF para voar sem GPS. |
| **Saltar para item da missão** | Continua a missão a partir de um dos itens dela. |
| **Pontos de interesse** | Adiciona um ponto aqui, exclui pontos, ou salva e carrega os pontos como um arquivo. |
| **Medir distância a partir daqui** | Clique para definir o ponto final. Clique de novo ou pressione **Esc** para limpar. |
| **Copiar coordenadas** | Copia a posição em graus decimais, ou em graus, minutos e segundos. |
| **Distância da cerca** | Desenha um anel no raio da geocerca ao redor da casa. |
| **Simular aqui** | Inicia um simulador ArduPilot com a casa neste ponto. |

![O menu do botão direito do mapa sem veículo conectado](https://docs.uavmatrix.com/pt/assets/images/map-menu-46186684e4bb565df32594d26fe7e636.webp)

## Botão direito em um veículo

Clique com o botão direito em um veículo na lista da frota para abrir o menu dele. Os itens incluem **Mostrar no mapa**, **Ativar**, **Manter HUD neste veículo**, **Configuração**, **Parâmetros**, **Vídeo**, **Nome e cor**, o estilo e o tamanho do ícone, **Etiquetas de veículos** e o agrupamento.

## Sobreposições do mapa

A aba **Mapa** na borda direita controla o que é desenhado no mapa. Veja [Gavetas de configurações › Mapa](https://docs.uavmatrix.com/pt/mavcraft/settings/#map) para a lista completa. As sobreposições mais usadas são:

- **Linhas de direção:** cada linha tem a própria cor e só aparece quando é útil.

  - **Proa** (vermelho): para onde o nariz aponta.
  - **Navegação** (verde, enquanto armado): o rumo que o autopiloto quer.
  - **Ponto de passagem** (laranja, enquanto armado): o rumo até o ponto de passagem atual.
  - **Rumo** (preto, acima de 1 m/s): a direção em que o veículo realmente se move.
  - **Curva** (ciano): o arco que o veículo voa com a velocidade e a inclinação atuais.

- **Legenda:** uma pequena chave que nomeia a cor de cada linha. Oculte-a sem ocultar as linhas.

- **Seta do vento:** a direção e a velocidade do vento ao lado do veículo, a partir da própria estimativa de vento dele.

- **Outros veículos:** desenha linhas também nos outros veículos da frota: desligado, selecionados ou todos.

- **Etiquetas de veículos:** mostra uma etiqueta acima de cada veículo com o nome, o modo, a altitude, a velocidade, a bateria ou o link. Escolha **Desligado**, **Frota** ou **Sempre**.

- **Espaço aéreo e aeroportos:** mostra os aeroportos e os anéis deles, e confere as missões contra eles. Os dados de espaço aéreo precisam de uma chave do openAIP, e a lista de aeroportos é baixada no primeiro uso.

- **Mapa base:** escolha o provedor, o tipo de rua ou satélite, e um estilo escuro onde o provedor tiver um.

> **Tiles do mapa**
>
> O mapa base carrega os tiles do provedor que você escolher. Se não tiver conexão com a internet, baixe uma área offline em **Mapa › Mapas offline** antes de sair, ou use um servidor de tiles seu.

Source: https://docs.uavmatrix.com/pt/mavcraft/fly/

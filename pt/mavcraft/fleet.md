# Frota

> Use o painel Frota na visão de voo do MavCraft GCS para selecionar, comandar e voar com vários drones, liderar uma formação e enviar um plano para uma frota.

O MavCraft GCS está em alfa. Espere encontrar bugs e teste com cuidado qualquer novo fluxo de trabalho antes de depender dele.

O painel **Frota** lista todos os veículos que você pareou com o MavCraft GCS. Escolha um ou vários veículos nele e então envie comandos, voe em formação ou dê a todos o mesmo plano.

## O painel Frota

![O painel Frota na visão de voo com quatro veículos: o Copter 1 está ativo e armado a 42 m, com 76 por cento de bateria; o Copter 2 também está armado e selecionado; o Copter 3 está desarmado em Orbitar, com um aviso de bateria; o Copter 4 está armado com um link desatualizado. A barra de comandos fica na parte de baixo do painel](https://docs.uavmatrix.com/img/mavcraft/fleet-panel.webp)

Cada linha mostra um veículo:

- O nome, com **Ativo** e uma coroa no veículo ativo.
- O modo de voo, a altitude acima da casa e a distância até a casa, ou um aviso como *Bateria em 31%*.
- **Armado** ou **Desarmado**, o nível da bateria e um ponto para o link: verde quando os dados estão atualizados, âmbar quando estão desatualizados, vermelho quando o link está perdido.

O cabeçalho do painel mostra quantos veículos estão selecionados, em relação ao total.

## Selecionar e tornar um veículo ativo

- Clique em uma linha para selecionar esse veículo. Shift-clique ou Ctrl-clique adiciona um veículo à seleção.
- Dê um duplo clique em uma linha, ou pressione Enter sobre ela, para tornar esse veículo **ativo**. O HUD, a Configuração e os Parâmetros seguem o veículo ativo, a menos que você mantenha o HUD em um veículo com **Manter HUD neste veículo**.
- **Selecionar todos** escolhe todos os veículos. **Limpar** esvazia a seleção.
- Com dois ou mais veículos selecionados, **Salvar como grupo** dá um nome à seleção. Os grupos salvos aparecem como chips acima das linhas: clique em um chip para selecionar os membros dele, e use o botão de excluir dele para remover o grupo.
- Clique com o botão direito em uma linha para abrir o menu dela.

![O menu do botão direito do Copter 2 no painel Frota: Mostrar no mapa, Ativar, Manter HUD neste veículo, Siga-me, Liderar uma formação, Configuração, Parâmetros, Vídeo, Nome e cor, Ícone do veículo, Etiquetas de veículos, Grupos, Modo, Retornar ao ponto de decolagem, Pousar, Parar e manter, Desconectar e Desparear](https://docs.uavmatrix.com/img/mavcraft/fleet-menu.webp)

O menu tem estas ações para um veículo:

- **Mostrar no mapa** centraliza o mapa nele e o acompanha.
- **Ativar**, **Manter HUD neste veículo**, **Configuração**, **Parâmetros** e **Vídeo**.
- **Siga-me…** e **Liderar uma formação**.
- **Nome e cor**, **Ícone do veículo**, **Etiquetas de veículos** e **Grupos**.
- **Modo**, **Retornar ao ponto de decolagem**, **Pousar** e **Parar e manter**, que agem somente neste veículo.
- **Desconectar** para de ouvir o veículo, mas mantém o pareamento. **Desparear** o remove da frota.

## Comandar a seleção

A barra de comandos na parte de baixo do painel envia comandos aos veículos selecionados. Sem nenhum selecionado, ela envia para toda a frota, e o rótulo diz isso (*Comando, todos os 4 veículos*).

![A barra de comandos da Frota para dois veículos selecionados: botões Armar, Decolagem, Missão, Modo, RTL, Pousar e Desarmar em uma linha; abaixo deles, um botão Formação e uma barra vermelha Segure para parar todos](https://docs.uavmatrix.com/img/mavcraft/fleet-command-bar.webp)

Os botões são **Armar**, **Decolagem**, **Missão**, **Modo**, **RTL**, **Pousar** e **Desarmar**. **Modo** lista os modos de voo que todos os alvos compartilham, depois os que só alguns deles têm.

Cada comando abre uma prévia antes de enviar qualquer coisa. A prévia mostra o que acontece com cada veículo, por exemplo *Pousa aqui a partir de 40 m*, e lista qualquer veículo que seja ignorado e o motivo, como *Já desarmado*. Você pode escalonar as altitudes, para que cada veículo suba um degrau acima do anterior, e definir um intervalo inicial em segundos, para que os veículos decolem um após o outro. Deslize para enviar.

**Segure para parar todos** para todos os veículos armados onde estão. Pressione e segure por um segundo.

## Voo em formação

Uma formação tem um líder e alas. O líder voa como de costume, e as alas mantêm seus lugares ao redor dele.

![A caixa Voar em formação: Copter 1 como líder, o formato Vee selecionado, espaçamento de 15 m e camadas de altura de 5 m. O Copter 2 está marcado como ala na camada 1, 5 m acima; o Copter 3 está marcado, mas não está voando; o Copter 4 não está marcado. Um controle deslizante na parte de baixo diz Deslize para iniciar com 1 ala](https://docs.uavmatrix.com/img/mavcraft/fleet-formation.webp)

Para iniciar uma formação:

1. Selecione os veículos, dois ou mais, e escolha **Formação** na barra de comandos. Ou clique com o botão direito em um veículo e escolha **Liderar uma formação**.
2. Escolha o **Líder**. O veículo ativo é escolhido primeiro.
3. Escolha um formato: Vee, Linha lado a lado, Coluna, Escalão à direita, Escalão à esquerda, Losango, Quadrado ou Círculo.
4. Defina o **Espaçamento**, de 5 a 200 m entre posições vizinhas, e as **Camadas de altura**, de 0 a 20 m, para que duas alas nunca voem na mesma altura.
5. Marque as alas. Uma ala precisa estar armada, voando e com posição para entrar. Um veículo que não esteja pronto diz o motivo, como *Não está voando*.
6. Deslize para iniciar.

A partir daí, as alas passam para Guiado e seguem a posição e o rumo do líder. Voar até, Missão, Manter, e as altitudes e velocidades enviadas ao grupo vão para o líder, e as alas o seguem. Retornar, Pousar e as mudanças de modo vão para todos os veículos. Uma ala sai da formação quando o modo dela muda ou quando você envia a ela um comando próprio. Aviões voam em um ponto à frente da posição deles e aceleram ou desaceleram para mantê-la.

**Parar** na barra de formação, no painel Frota, encerra a formação, e as alas mantêm a posição até você enviar a elas um comando. Se o líder for perdido ou desarmar, todas as alas mantêm a posição.

## Enviar um plano para uma frota

Na visão Planejar, o botão **Para a frota** na barra de ferramentas envia um plano para vários veículos, cada um em sua própria rota. Ele precisa de dois ou mais veículos na frota.

![A barra de ferramentas da visão Planejar com as abas Missão, Cerca e Rally, os botões Ler e Gravar, o botão Para a frota com um ícone de grupo, e um botão Voar parcialmente visível](https://docs.uavmatrix.com/img/mavcraft/fleet-to-fleet.webp)

Cada veículo recebe a própria cópia do plano. Você escolhe como as rotas são divididas:

- **Lado a lado** dá a cada veículo o plano inteiro, deslocado lateralmente em relação ao próximo, com um intervalo entre as rotas.
- **Dividir as linhas** divide os pontos de passagem, para que cada veículo voe a sua própria sequência de linhas de levantamento.

Você também pode definir o degrau de altura entre os veículos, o intervalo inicial em segundos e a distância mínima que as rotas devem manter entre si. Antes de enviar qualquer coisa, o MavCraft verifica as rotas umas contra as outras ao longo do tempo e avisa se dois veículos se aproximam mais do que essa distância.

## Adicionar um drone

![O cabeçalho do painel Frota: o título Frota, uma contagem de 2 de 4 selecionados, os links Limpar e Selecionar todos, um botão + Adicionar, e os ícones de minimizar e abrir em janela](https://docs.uavmatrix.com/img/mavcraft/fleet-add.webp)

Clique em **+ Adicionar** no cabeçalho do painel Frota para conectar mais um veículo junto dos que já estão conectados. Digite o Connect ID, a porta UDP, o endereço TCP ou a porta USB dele. O mesmo formulário é aberto por **Adicionar veículo** na gaveta Conexões.

Os veículos que o MavCraft ouve em um link, mas que não estão na frota, aparecem em **Novo veículo detectado**. Somente os veículos que você adiciona recebem comandos. Um veículo que compartilha um ID de sistema com outro veículo pede que você lhe dê um novo ID.

## Minimizar e abrir em janela

O cabeçalho do painel Frota também tem dois botões:

- **Minimizar** move a frota para a navegação.
- **Abrir a frota em janela própria** mostra o painel em uma janela separada. A seleção e as configurações de acompanhamento continuam sincronizadas entre a janela principal e a janela da Frota.

Para os controles de voo em andamento que agem nos veículos selecionados, veja [Controles de voo](https://docs.uavmatrix.com/pt/mavcraft/flight-controls/).

Source: https://docs.uavmatrix.com/pt/mavcraft/fleet/

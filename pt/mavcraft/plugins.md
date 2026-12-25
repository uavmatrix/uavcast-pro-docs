# Plugins

> O que é um plugin do MavCraft GCS e como usar um: instalação pelo registro, os rótulos Oficial, Comunidade, Revisado e Não verificado, o que um plugin adiciona (temas, layouts do HUD, camadas de mapa, checklists, scripts Lua, comandos, visualizações substituídas e drivers de dispositivo), propostas de parâmetros e de missões, o selo Pilota o drone e o acesso de voo, plugins com acesso total, a faixa de segurança, assinatura e início seguro.

Os plugins adicionam medidores, temas, dados de mapa, comandos, drivers de dispositivos e outros recursos ao MavCraft GCS sem alterar o app. Você os instala na página **Plugins**. Os plugins da própria UAVmatrix, como o **Agent MCP** (veja [Controle por agentes (MCP)](https://docs.uavmatrix.com/pt/mavcraft/plugins/agent-control/)), aparecem em **Da UAVmatrix**.

## Tipos de plugin

A página do plugin diz qual é o tipo.

| Tipo | O que é | O que roda |
| --- | --- | --- |
| **Só dados** (pacote) | Temas de cores, layouts do HUD, camadas de mapa, checklists de pré-voo e scripts Lua para o drone. | Nada. O MavCraft usa os próprios dados. |
| **Medidores e páginas** (plugin de interface) | Uma pequena página web: medidores, comandos, uma página que roda em segundo plano, ou uma página que substitui uma visualização integrada. | O código roda em uma sandbox. Ele se comunica com o MavCraft só pelo SDK. Veja [A sandbox](https://docs.uavmatrix.com/pt/mavcraft/plugins/#the-sandbox). |
| **Driver de dispositivo** | Lê um dispositivo, como um sonar ou um sensor de gás, em uma porta que você escolhe, e mostra os valores. | Em uma sandbox dentro do MavCraft, com limites de CPU e memória. Recebe só essa porta. Somente desktop. |
| **Programa com acesso total** | Um programa próprio no seu computador, para o que uma sandbox não consegue fazer, como o software de câmera ou de rádio de um fabricante. | Um programa separado com todos os direitos da sua conta de usuário. Veja [Acesso total a este computador](https://docs.uavmatrix.com/pt/mavcraft/plugins/#full-access-to-this-computer). Somente desktop. |

## Instalar um plugin

1. Abra **Plugins** na barra lateral esquerda. Use os chips para mostrar só os **Pacotes**, os plugins **Revisados**, as **Atualizações** ou os plugins que **Funcionam com este drone**.

2. Escolha um plugin. O painel lista o que ele pode fazer, começando pelo mais arriscado.

3. Clique em **Instalar**. A caixa de diálogo pede que você concorde com cada permissão que o plugin lista.

   - Plugins da comunidade pedem que você marque uma caixa de risco.
   - Um plugin que pode pilotar o drone pede uma marcação própria. Veja [Pilota o drone](https://docs.uavmatrix.com/pt/mavcraft/plugins/#flies-the-drone).
   - Um programa com acesso total pede que você marque **Entendo que este programa pode fazer tudo o que minha conta de usuário pode**, em cada instalação e em cada atualização.

4. Use o que ele adiciona a partir da página dele. Veja [O que ele adiciona](https://docs.uavmatrix.com/pt/mavcraft/plugins/#what-it-adds).

Para gerenciar os plugins instalados, abra **App › Plugins**. Lá você pode ligar ou desligar um plugin, reverter uma atualização, removê-lo, ou desligar todos de uma vez com **Todos os plugins desligados**.

Nada é instalado ou atualizado sozinho. Uma atualização que adiciona uma permissão pede a sua confirmação de novo. As atualizações esperam até que todos os drones estejam desarmados.

## O que ele adiciona

A página de um plugin tem uma lista chamada **O que ele adiciona**. Cada item tem um botão que o usa, assim você não precisa procurar no app. Os botões funcionam enquanto o plugin estiver ligado.

| Item | Botão | O que acontece |
| --- | --- | --- |
| Medidor | **Adicionar à visualização Voar** ou **Mostrar** | Adiciona o medidor à visualização Voar, ou mostra o que já está lá. |
| Tema de cores | **Usar** | Troca o app para o tema. Você também pode escolhê-lo em **App › Aparência › Tema do plugin**. |
| Layout do HUD | **Usar no HUD** | Substitui o seu layout do HUD para esse tipo de veículo. **Repor** no editor de layout do HUD traz o padrão de volta. |
| Camada de mapa | **Mostrar** ou **Ocultar** | Mostra a camada em todos os mapas. Você também encontra as camadas do plugin em **Mapa › Camadas do plugin**. |
| Checklist de pré-voo | **Adicionar ao pré-voo** | Adiciona os itens ao seu checklist de pré-voo. Eles passam a ser seus, então continuam se você remover o plugin. |
| Script Lua | **Instalar no drone** | Copia o script para o controlador de voo (somente ArduPilot). Só com todos os drones desarmados, depois de uma confirmação. |
| Comando | **Executar** | Executa um comando do Ctrl+K. Veja [Comandos](https://docs.uavmatrix.com/pt/mavcraft/plugins/#commands). |
| Substitui uma visualização | **Usar no lugar de Voar** (ou outra visualização) | Veja [Visualizações mostradas por um plugin](https://docs.uavmatrix.com/pt/mavcraft/plugins/#views-shown-by-a-plugin). |
| Valor | (nenhum) | Um valor de um driver de dispositivo. Veja [Drivers de dispositivo](https://docs.uavmatrix.com/pt/mavcraft/plugins/#device-drivers). |

### Temas

Um tema de plugin muda as cores, e também pode mudar fontes, tamanhos e formas em todo o app. Ele só se aplica enquanto o plugin estiver ligado. Em início seguro, quando o plugin está desligado e depois de **Todos os plugins desligados**, o app volta à aparência padrão.

Enquanto um tema de plugin estiver ligado, a [faixa de segurança](https://docs.uavmatrix.com/pt/mavcraft/plugins/#the-safety-strip) aparece na parte de baixo da janela.

### Comandos

Plugins podem adicionar comandos em três lugares:

- o **Ctrl+K**, a paleta de comandos;
- o **menu do botão direito de cada mapa**, com o lugar onde você clicou;
- o **menu de um veículo**, com esse veículo.

Cada comando aparece com o nome do plugin. Um comando não pode fazer nada que o plugin já não possa fazer: cada chamada que ele faz é verificada contra as suas permissões. Se um comando precisa do medidor do plugin e nenhum está visível, o MavCraft pede que você mostre o medidor primeiro.

Alguns plugins rodam uma página sem janela enquanto estão ligados, então os comandos deles funcionam sem um medidor. Essa é a permissão **Executar em segundo plano**.

### Propostas

Um plugin pode sugerir mudanças de parâmetros ou uma missão. Ele nunca as grava. Você recebe um cartão que diz o que o plugin sugere:

1. Pressione **Revisar**. As mudanças vão para **Parâmetros**, ou a missão vai para **Planejar**, como edições não salvas marcadas com o nome do plugin.
2. Confira. Altere ou descarte o que quiser.
3. Só o seu **Gravar** envia algo ao drone.

Pressione **Dispensar** para descartar a sugestão.

### Visualizações mostradas por um plugin

Um plugin com a permissão **Substituir visualizações integradas** pode mostrar a sua própria página no lugar de Voar, Planejar, Configuração, Params ou Ferramentas. Nada muda até você pressionar **Usar no lugar de Voar** (ou a visualização que ele indicar) na página do plugin.

A visualização então mostra uma barra no topo: **Mostrado por** o plugin, e **Usar vista integrada**. Um clique leva você de volta, e o MavCraft lembra a sua escolha para essa visualização. A [faixa de segurança](https://docs.uavmatrix.com/pt/mavcraft/plugins/#the-safety-strip) continua na parte de baixo. Nada é substituído em início seguro ou enquanto o plugin estiver desligado.

### Drivers de dispositivo

Um driver lê um dispositivo em uma porta serial deste computador, em um socket UDP ou em uma conexão TCP. Na página do plugin, em **Porta do dispositivo**:

1. Escolha a porta (e a velocidade, para uma porta serial), ou digite o endereço do dispositivo.
2. Pressione **Iniciar**.

A página mostra se ele está rodando, quantos valores por segundo ele lê, os valores e o último erro. Valores numéricos também aparecem em **Status**, em **Valores de plugins**, no seletor de valores dos medidores (Valores rápidos, mostradores, barras) e nas regras de aviso, com nomes como "Distância (Sensor de linha)".

Um driver não pode usar uma porta serial que um link de drone utiliza. Se falhar, ele tenta de novo três vezes e depois fica parado até você pressionar **Iniciar**. Drivers rodam somente em computadores desktop.

## Rótulos

Todo plugin tem um destes rótulos.

| Rótulo | Significado |
| --- | --- |
| **Oficial** | Criado pela UAVmatrix. |
| **Comunidade** | Feito por outra pessoa e listado no registro por pull request. A UAVmatrix não o testou completamente. O instalador pede que você marque uma caixa de risco. Teste-o antes no simulador. |
| **Revisado** | Um plugin da comunidade cuja versão atual foi lida por um mantenedor. Isso não garante que seja seguro para voar com ele. |
| **Não verificado** | Carregado de uma pasta no seu computador, não do registro. Veja [Plugins não verificados](https://docs.uavmatrix.com/pt/mavcraft/plugins/#unverified-plugins). |

Dois rótulos vermelhos avisam o que um plugin pode fazer:

- **Pilota o drone**: pode enviar comandos de voo. Veja [Pilota o drone](https://docs.uavmatrix.com/pt/mavcraft/plugins/#flies-the-drone).
- **Acesso total a este computador**: roda o próprio programa. Veja [Acesso total a este computador](https://docs.uavmatrix.com/pt/mavcraft/plugins/#full-access-to-this-computer).

## Permissões

A caixa de instalação lista cada permissão antes de você concordar. Uma atualização que adiciona uma permissão pede de novo.

| Permissão | Na caixa de diálogo | O que ela permite ao plugin | Risco |
| --- | --- | --- | --- |
| `telemetry.read` | Ler telemetria | Ler posição, altura, velocidade, bateria e modo dos seus drones, e os valores dos drivers de dispositivo em execução. | Baixo |
| `gadget` | Adicionar medidores | Adicionar medidores à visualização Voar e manter as configurações deles com o seu layout. | Baixo |
| `notify` | Mostrar mensagens | Mostrar pop-ups curtos com o nome dele, até 6 por minuto. | Baixo |
| `storage` | Manter as próprias configurações | Manter um pequeno armazenamento neste computador, até 256 KB. | Baixo |
| `net` | Acessar a internet | Buscar endereços https, somente nos hosts que ele lista. Um pacote usa isso para os tiles do mapa. | Médio |
| `service` | Rodar em segundo plano | Rodar uma página sem janela enquanto o plugin estiver ligado. | Médio |
| `params.propose` | Propor mudanças de parâmetros | Ler os parâmetros do drone e sugerir novos valores. Nada é gravado até você pressionar Gravar. | Médio |
| `mission.propose` | Propor missões | Ler o plano e sugerir uma missão. Nada é enviado até você pressionar Gravar. | Médio |
| `ui.replace` | Substituir visualizações integradas | Mostrar a própria página no lugar de uma visualização integrada, só depois que você ativar isso. | Médio |
| `local.server` | Escutar neste computador | Escutar em 127.0.0.1, só para programas deste computador. O Agent MCP usa isso. | Médio |
| `device.port` | Usar uma porta de dispositivo | Ler e gravar na única porta que você escolher na página dele. Sem drones, arquivos ou internet. Somente drivers. | Alto |
| `vehicle.scripts` | Colocar scripts Lua no drone | Oferecer scripts Lua que você pode instalar no controlador de voo, somente quando você pressiona Instalar com todos os drones desarmados. | Alto |
| `flight.command` | Pilota o drone | Enviar comandos de voo pelo portão de comandos, só para os drones que você permitir. Aparece com o selo vermelho **Pilota o drone**. | Alto |
| `system.full` | Acesso total a este computador | Rodar o próprio programa com os direitos da sua conta de usuário. O MavCraft não consegue limitar o que ele faz. | Total (acima de alto) |

Não existe permissão para mensagens MAVLink brutas, armar fora do portão de comandos, gravar parâmetros sem você, links ou arquivos. A porta de um driver é uma que você escolhe, nunca um link de drone.

## Pilota o drone

Um plugin com a permissão `flight.command` tem um selo vermelho **Pilota o drone** na listagem, na caixa de instalação e na lista de plugins. A caixa de instalação pede uma marcação extra.

- **Só pelo portão de comandos.** O plugin envia pedidos tipados, como decolar, ir até um ponto, orbitar, retornar ou pousar. O MavCraft verifica cada um contra o tipo do drone, o estado dele e os seus limites, e o supervisor acompanha a tarefa. O plugin nunca envia comandos diretamente ao drone.
- **Nada voa até você permitir.** Instalar não concede nada. Na página do plugin, em **Acesso de voo**, escolha para cada drone: **Não (só ver)**, **Perguntar em cada tarefa** (cada tarefa espera que você aprove na barra superior) ou **Sem perguntar**. Escolha **Esta sessão** ou **Sempre**.
- **Pare a qualquer momento.** **Revogar** (por drone, ou **Revogar tudo**) interrompe as tarefas do plugin na hora; os drones ficam parados. **Parar** na barra superior ou na faixa de segurança faz o mesmo. Desligar o plugin, removê-lo, atualizá-lo e **Todos os plugins desligados** também param as tarefas dele.
- **Você sempre assume o controle.** Se você mudar o modo, mover as alavancas ou pressionar Enter, a tarefa solta esse drone imediatamente.
- **Somente simuladores.** Nesta versão, todo drone real é recusado, qualquer que seja a permissão. Um plugin não verificado só pode voar simuladores.

Os limites que um plugin deve respeitar, como a maior altitude e a maior distância, são os que ficam em **App › Plugins › Limites para plugins que voam**. Eles valem para todos os plugins que voam, inclusive o Agent MCP. Cada pedido, recusa e comando é gravado em `plugin-flight-audit.jsonl` na pasta de logs.

Para o Agent MCP, veja [Controle por agentes (MCP)](https://docs.uavmatrix.com/pt/mavcraft/plugins/agent-control/).

## Acesso total a este computador

Um plugin com acesso total roda o próprio programa no seu computador, com os direitos da sua conta de usuário. Ele pode ler, alterar e enviar os seus arquivos, usar a rede e os dispositivos, e fazer tudo o que você pode fazer. O MavCraft não consegue colocá-lo em uma sandbox. Por isso:

- ele tem o maior rótulo vermelho, **Acesso total a este computador**, no cartão, na página e em **App › Plugins**;
- a caixa de instalação pede que você marque **Entendo que este programa pode fazer tudo o que minha conta de usuário pode**, em cada instalação e em cada atualização;
- no registro, ele precisa ser de **código aberto**, o programa é **compilado a partir do código-fonte pelo registro**, e **cada versão é revisada** por um mantenedor. O MavCraft recusa instalar um que não tenha sido revisado;
- o MavCraft verifica se o programa é o que o registro assinou antes de cada início. Se ele foi alterado, não inicia.

Os comandos de voo dele ainda passam só pelo portão de comandos, para os drones que você permitir.

Na página do plugin, em **Programa**, você vê se ele roda, quantas vezes reiniciou depois de uma falha e o seu log. **Parar** o mantém parado até você pressionar **Iniciar**. Se ele falhar três vezes seguidas, fica parado até você pressionar **Iniciar**.

Ele nunca roda em início seguro. **Todos os plugins desligados**, desligar o plugin, removê-lo, atualizá-lo ou revertê-lo, um bloqueio do registro e fechar o MavCraft param o programa e tudo o que ele iniciou. Plugins com acesso total rodam somente em computadores desktop.

Instale um desses somente quando confiar no autor e precisar do que ele faz.

## A faixa de segurança

Enquanto um tema de plugin estiver ligado, uma visualização for mostrada por um plugin ou um plugin estiver pilotando, o MavCraft mantém uma faixa fina na parte de baixo da janela. Nenhum plugin consegue cobri-la ou alterar o estilo dela. Ela mostra:

- quantos drones estão armados;
- o alarme crítico ou failsafe mais recente;
- qual plugin está pilotando, com **Parar**;
- **Usar vista integrada** quando um plugin mostra uma visualização;
- **Todos os plugins desligados**, que pede confirmação na própria faixa.

## Assinatura e verificações

Plugins do registro são verificados antes de serem instalados.

- **Lista assinada.** O registro publica a sua lista de plugins (`index.json`) com uma assinatura Ed25519. O MavCraft traz as chaves públicas do registro. Uma lista que nenhuma dessas chaves verifica é recusada, inclusive uma cópia guardada em cache.
- **Verificação do pacote.** Um pacote baixado precisa ter o tamanho e o hash SHA-256 que a lista assinada informa. Se não tiver, o MavCraft não o descompacta.
- **Verificação dos arquivos.** A lista assinada também traz o SHA-256 de cada arquivo do pacote. Depois de descompactar, nada pode estar faltando, alterado ou sobrando. Um plugin com acesso total não pode ser instalado sem essa lista.
- **Verificação do manifesto.** O `plugin.toml` do pacote precisa coincidir exatamente com a entrada assinada, inclusive as permissões, os hosts que ele pode acessar e os medidores.
- **Descompactação segura.** Os arquivos são descompactados em uma pasta nova. Caminhos que cairiam fora dessa pasta, e links, são recusados.
- **Lista de bloqueio.** O registro pode bloquear um plugin. Então o MavCraft o desliga: um plugin que pode pilotar é parado na hora, e os outros no próximo desarme. Um plugin bloqueado não pode ser ligado de novo.

Plugins carregados de uma pasta não são assinados pelo registro, então são sempre **Não verificados**.

## Plugins não verificados

Um plugin carregado de uma pasta do seu computador só roda com um simulador, a demonstração ou a reprodução de um log. Para deixá-lo rodar com drones reais, ligue **Plugins não verificados em drones reais** em **App › Plugins**. Desligue de novo quando não precisar mais.

Duas coisas nunca mudam com essa chave:

- um plugin não verificado só pode voar simuladores;
- o programa de um plugin não verificado com acesso total só inicia quando você liga **Executar plugins com acesso total não verificados** em **App › Plugins**, e nunca com um drone real conectado. Essa chave serve para desenvolvedores de plugins.

## A sandbox

O código dos plugins não roda na janela principal do MavCraft.

- A página de um plugin de interface é mostrada em um quadro com sandbox. Ele não tem cookies, armazenamento local, acesso aos internos do app nem acesso à janela do MavCraft.
- Ele só pode carregar os próprios arquivos. Não pode abrir conexões de rede nem quadros por conta própria.
- Toda chamada ao MavCraft passa por um intermediário, que a verifica contra as permissões que você aceitou. Um plugin desligado não recebe nada.
- O acesso à rede passa só pelo MavCraft, só para os hosts listados pelo plugin, e somente por https.
- Um driver de dispositivo roda em um interpretador dentro do MavCraft, com limites de CPU e memória. Ele recebe só a sua porta.

## Início seguro

Para rodar o MavCraft com todos os plugins desligados, inicie-o com a opção `--no-plugins`. Você também pode pressionar **App › Plugins › Todos os plugins desligados** enquanto o MavCraft estiver aberto. Nada roda até você religar os plugins: nem medidores, temas, visualizações substituídas, drivers, programas ou tarefas de voo. A página Plugins mostra um aviso quando o MavCraft foi iniciado no modo seguro.

## Boas práticas

- Instale só o que você precisa, e leia as permissões antes de concordar.
- Prefira um pacote ou um plugin revisado quando houver escolha.
- Teste um plugin da comunidade ou não verificado primeiro no simulador ou na demonstração.
- Mantenha **Plugins não verificados em drones reais** e **Executar plugins com acesso total não verificados** desligados, a menos que tenha um motivo para ligá-los.
- Informe um plugin prejudicial ao [registro de plugins](https://github.com/uavmatrix/mavcraft-plugins/issues/new?template=report_plugin.yml).

## Plugins de exemplo

O [registro de plugins](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples) tem um exemplo de cada tipo. Carregue um com **Plugins › Carregar de uma pasta…** para ver o que ele faz.

| Exemplo | Mostra |
| --- | --- |
| Rain watch | Um medidor com uma previsão de chuva e um aviso. Veja [Rain watch](https://docs.uavmatrix.com/pt/mavcraft/plugins/rain-watch/). |
| Field pack | Um tema, um layout do HUD, camadas de mapa, um checklist e um script Lua. |
| Quick commands | Comandos no Ctrl+K e nos menus do mapa e do veículo, com propostas de parâmetros e de missão. |
| Simple cockpit | Um painel com números grandes que você pode usar no lugar da visualização Voar. |
| Orbit here | Um plugin que voa: faz um simulador orbitar em torno do ponto onde ele está. |
| Line sensor | Um driver de dispositivo para um sensor serial de distância. |
| Hello (full access) | Um programa com acesso total que mostra um pop-up quando um drone sobe acima de 10 m. |

## Páginas desta seção

- [Controle por agentes (MCP)](https://docs.uavmatrix.com/pt/mavcraft/plugins/agent-control/): o plugin Agent MCP, que permite que agentes de IA pilotem simuladores.
- [Rain watch](https://docs.uavmatrix.com/pt/mavcraft/plugins/rain-watch/): o plugin oficial de exemplo.
- [Criar um plugin](https://docs.uavmatrix.com/pt/mavcraft/plugins/developers/): como escrever um plugin de cada tipo, testá-lo e listá-lo no registro.

Source: https://docs.uavmatrix.com/pt/mavcraft/plugins/

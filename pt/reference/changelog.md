# Registro de alterações

> O que mudou em cada versão v6 do UAVcast-Pro, desde a reescrita em Rust na v6.0.0 até gravação, revisão de voo, áudio, RTK via NTRIP e Fleet Manager.

Todas as versões v6 do UAVcast-Pro, da mais recente para a mais antiga. Atualize em **Aplicação → Atualizar Aplicação** ou execute o instalador novamente.

## v6.6.7 (30 dez 2026)

**Novidades**

- **Câmeras de rede (IP)**: uma câmara IP ou gimbal que envia RTSP, na porta Ethernet do drone ou atrás de um switch, pode agora ser adicionada como qualquer outra câmara. Em **Câmera → Configurações da câmera**, os dois slots de câmara oferecem **Câmera de rede (RTSP)…**. O diálogo preenche o endereço das câmaras SIYI, ViewPro, Hikvision, Dahua, Axis e outras, e **Testar conexão** mostra o que a câmara envia, ou o que está errado e o que verificar. Uma câmara de rede usa a lista de estações de terra, a ligação direta, a pré-visualização ao vivo, a gravação, o fluxo duplo e a troca RC (entre duas câmaras com um interruptor no rádio), e funciona junto com uma câmara USB ou CSI. O vídeo H.264 e H.265 é repassado como está, sem codificação no drone. As definições de imagem que não se aplicam ficam ocultas, e **Codificar de novo no drone** devolve-as. O drone espera pela câmara ao arrancar e volta a ligar-se sozinho, e a página Câmera mostra o estado de cada câmara de rede e o motivo de não estar a enviar. A palavra-passe da câmara fica no drone e nunca mais é mostrada. O som de uma câmara de rede ainda não é repassado. Veja [Câmeras de rede (IP)](https://docs.uavmatrix.com/pt/uavcast-pro/camera/network-camera/).

**Melhorias**

- **Gestão de frota**: a página foi refeita em torno de uma única tarefa, ligar o drone ao Fleet Manager. O código mantém-se depois de recarregar a página, mostra quando expirou e abre o Fleet Manager com o código já preenchido. **Conectado** passa a significar que o Fleet Manager ouve mesmo o drone, e não apenas que o drone está emparelhado. Veja [Pareamento com Fleet Management](https://docs.uavmatrix.com/pt/uavcast-pro/fleet-pairing/).

**Correções**

- Depois de uma falha de internet, o drone podia deixar de enviar dados ao Fleet Manager até ser reiniciado. Agora volta a enviar sozinho quando a internet regressa.

## v6.6.6 (25 dez 2026)

**Novidades**

- **36 idiomas**: o UAVcast-Pro está agora disponível em 36 idiomas em vez de 10. Os novos são alemão, árabe, búlgaro, checo, coreano, croata, dinamarquês, eslovaco, filipino, finlandês, francês, grego, hebraico, hindi, húngaro, indonésio, japonês, lituano, malaio, norueguês, romeno, sérvio, sueco, tailandês, ucraniano e vietnamita. Os textos que ainda estavam em inglês nos outros idiomas, como os da página Gestão de frota, também foram traduzidos. As datas e os números seguem o idioma escolhido, e o árabe e o hebraico são apresentados da direita para a esquerda. Algumas mensagens enviadas pelo próprio drone, por exemplo o motivo de a ligação ao controlador de voo ter falhado, continuam em inglês.
- **Novo menu de idiomas**: a página de início de sessão, o menu do utilizador e a página Aplicação usam agora o mesmo menu, com uma bandeira ao lado de cada idioma e um campo de pesquisa. O idioma que já tinha escolhido é mantido.

**Melhorias**

- Os textos longos já não empurram botões e campos para fora da vista nas páginas da câmara, do controlador de voo, de NTRIP, da gestão de frota, das estações de terra e do mapa de voo. No telemóvel já se consegue chegar às ferramentas do mapa de voo que ficavam fora do ecrã.
- A página Aplicação só oferece uma atualização quando é mais recente do que a versão instalada. A um drone com uma versão beta já não é oferecida uma versão estável mais antiga como atualização.

**Correções**

- **Um microfone perdido só silencia a sua própria câmara**: no fluxo duplo, desligar uma câmara tirava o som das duas e interrompia a imagem da outra, e o som ficava desligado até ao reinício seguinte. Agora a outra câmara mantém a imagem e o som, e o microfone perdido volta sozinho quando é ligado de novo. A página Câmera mostra o erro de áudio apenas na câmara que perdeu o microfone.
- Quando o drone não conseguia contactar o servidor de atualizações, a página Aplicação dizia que tinha a versão mais recente. Agora diz **Não é possível verificar atualizações**, com um botão **Tentar novamente**.

## v6.6.5 (22 dez 2026)

**Novidades**

- **Som AAC**: a secção Audio da página Câmera tem uma nova definição **Formato**, **Opus** (predefinido) ou **AAC**, para a câmara 1 e a câmara 2. Escolha AAC quando um servidor de streaming ou um leitor não suportar Opus. Um servidor RTMP pode então receber a imagem e o som RTSP do drone sem os codificar de novo. O AAC também é usado nas gravações e no som enviado às estações de terra, e adiciona um pouco mais de atraso do que o Opus. A pré-visualização em direto tem som nos dois formatos. O MavCraft tem de estar atualizado para reproduzir AAC. Veja [Escolher Opus ou AAC](https://docs.uavmatrix.com/pt/uavcast-pro/camera/audio/#aac).

## v6.6.4 (18 dez 2026)

**Novidades**

- **Som da câmara pela ligação direta**: quando o áudio de uma câmara está ligado e **Direct link** também, o MavCraft passa a receber o som, mesmo com **Send audio to ground stations** desligado. O MavCraft reproduz o som quando o ativa para esse vídeo. Só as estações de terra aprovadas para vídeo recebem o som.
- **Áudio para a câmara 2**: no fluxo duplo, a secção Audio tem agora **Audio with camera 1** e **Audio with camera 2**. A câmara 2 pode usar o seu próprio microfone, qualquer outro dispositivo de captura, o tom de teste ou **Same audio as camera 1**. O som ouve-se na pré-visualização da câmara 2 e vai para cada estação de terra na porta de vídeo da câmara 2 + 2 (5603 por omissão). Cada pré-visualização mostra o seu próprio nível de áudio.
- **Inversão e rotação para as duas câmaras** no modo comutador (duas câmaras, envia-se uma de cada vez): a página Camera mostra as definições das duas câmaras, com uma etiqueta **LIVE** na que está a ser enviada, por isso a câmara 2 pode ser invertida sem mudar primeiro para ela.
- **Todas as páginas no seu idioma**: cerca de 530 textos por idioma continuavam em inglês (câmara, painel, controlador de voo, estações de terra, VPN, página Application e início de sessão). Agora estão traduzidos para os dez idiomas, tal como os nomes, descrições e diálogos de confirmação dos modos de voo no mapa de voo. Depois de uma atualização, o navegador carrega logo as novas traduções.

**Melhorias**

- **As atualizações já não congelam a página**: o ecrã de atualização ficava parado em "Stopping UAVcast services..." (14%) até ao fim da instalação, e uma instalação falhada deixava em baixo a página web e a ligação ao controlador de voo. Agora tudo continua a funcionar enquanto a atualização é instalada, e no fim cada serviço reinicia uma vez na nova versão, por isso a telemetria e o vídeo param só alguns segundos. O progresso acompanha se a página perdeu uma parte.
- **Sem câmara ligada**: o serviço da câmara agora espera por uma câmara em vez de reiniciar a cada 10 segundos, por isso a página Camera e o painel já não alternam entre **LIVE** e parado. A página Camera indica **Waiting for a camera**, o painel mostra **No camera found** e a transmissão começa sozinha quando se liga uma câmara.
- **Painel**: deixa de aparecer um falso **Link stopped** com **1 problem** nos primeiros segundos após abrir com o controlador de voo ligado. O tempo ligado aparece no seu idioma, como "1 h 44 min" em vez de "0 days 1 hours 44 minutes". O nome do CPU já não repete o fabricante ("Intel Intel(R) …").
- **Modos de voo**: o ArduPlane mostra agora **Manual** e **Training**, o ArduSub mostra **Manual**, e os decacópteros têm lista de modos.
- **Redes**: quando **Interfaces for streaming** está vazia, a página explica porquê: o NetworkManager não controla nenhuma interface nesta placa, por isso o vídeo e a telemetria usam a rota predefinida do sistema.
- Os **Action Logs** da página Flight Controller já não se enchem de mensagens do ficheiro de missão sempre que o mapa de voo abre.
- O instalador já não para no primeiro passo em sistemas sem o comando `ping`.

**Correções**

- O ArduPilot mostrava "No ap_message for mavlink id (252)" em cada ligação, e a mensagem chegava a todas as estações de terra. O UAVcast-Pro já não pede fluxos que o ArduPilot não tem.
- **RTL** num submarino era sempre rejeitado; agora muda para o modo Surface. **Loiter Unl** num rover era sempre rejeitado; agora muda para o modo Loiter.
- HDOP e VDOP apareciam 100 vezes maiores (por exemplo 121.00 em vez de 1.21), e o cartão do mapa indicava o HDOP em metros.
- A altitude e a razão de subida no chão podiam mostrar "-0.0".
- Em aviões, a caixa da velocidade no HUD não estava na linha central e "GS" era desenhado por cima da escala.
- A verificação da ligação ao controlador de voo mostrava o nome da porta duas vezes, por exemplo "Hardware UART (ttyS0) (ttyS0)".
- A ligação para os **dispositivos suportados** na página Modem não fazia nada, e os campos PPP estavam apertados.

## v6.6.3 (17 dez 2026)

**Melhorias**

- **O fluxo duplo continua quando uma câmara falha**: com duas câmaras USB, desligar uma (ou um conector solto em voo) parava as duas, e a primeira só voltava depois de retirar a segunda à mão. Agora só para a câmara perdida. A outra continua a enviar vídeo para todas as estações de terra e para a sua pré-visualização, e o áudio não é interrompido. A câmara perdida volta sozinha quando é ligada de novo, também se voltar como outro dispositivo `/dev/video`. Uma câmara que falta ou não abre no arranque já não impede a outra de arrancar.
- **Lista de câmaras sempre atualizada**: a lista de câmaras da página Camera atualiza-se ao abrir um menu de câmara e a cada 15 segundos, por isso uma câmara ligada mais tarde aparece em **Add camera**.
- **Inverter para câmaras USB**: **Horizontal Flip** e **Vertical Flip** estão agora na página Camera (e nas definições do fluxo duplo) também para câmaras USB, não só para câmaras Raspberry Pi. Se a imagem aparecer espelhada e o texto se ler ao contrário, ative **Horizontal Flip**.
- **Rotação mais clara**: os botões de **Rotation** indicam agora como a câmara está montada, vista de trás: **Upright**, **Turned right**, **Upside down** ou **Turned left**, com um pequeno desenho. O vídeo é posto de novo direito.

**Correções**

- Com o processamento de vídeo por hardware (GPU), a rotação perdia-se quando também havia uma inversão, por isso 180° mais **Horizontal Flip** dava só a inversão. Agora aplicam-se as duas, tal como no processamento por software.

## v6.6.2 (14 dez 2026)

**Correções**

- **Pré-visualização no Raspberry Pi**: a pré-visualização da página Camera no Raspberry Pi e noutras placas arm64 mostrava "could not load reader.js" e não reproduzia nada. Volta a funcionar, e a pré-visualização agora tenta de novo sozinha se o leitor não carregar à primeira, também numa janela que tinha o erro antigo em cache.
- **Vídeo fluido de câmaras USB com Frame rate em Auto**: o Auto podia escolher um modo sem compressão que a câmara só oferece a 5 fps (comum a 1080p por USB 2.0), por isso o vídeo dava saltos e congelava vários segundos após qualquer pacote perdido. Agora o Auto usa MJPEG no mesmo tamanho, à melhor taxa até 30 fps, e envia um fotograma-chave a cada segundo para a imagem recuperar depressa.
- **Diagnóstico ao vivo** na página Camera mostra a taxa de bits real e o estado de envio de cada estação de terra. Antes, as estações podiam mostrar cerca de 1 kbit/s e **Not sending** enquanto o vídeo estava a ser enviado.

## v6.6.1 (13 dez 2026)

**Novidades**

- **Atualizações assinadas**: cada atualização do UAVcast-Pro é agora assinada pela UAVmatrix, e o drone verifica a assinatura antes de remover ou extrair qualquer coisa. Uma atualização que não passe na verificação, ou que tenha sido feita para outro canal, tipo de placa ou versão, é recusada, e o drone continua na versão que tem. O comando de instalação também verifica a assinatura.

**Melhorias**

- Quando uma atualização falha, a página Application agora diz porquê: o download falhou, o pacote não passou na verificação da assinatura ou a instalação parou a meio.

## v6.6.0 (11 dez 2026)

**Novidades**

- **Direct link**: voe com o MavCraft por 4G/5G de qualquer lugar, sem VPN para configurar. Ative em **Estações de Controle Terrestre → Direct link**, cole o **Connect ID** do drone no MavCraft e depois aprove a estação de solo digitando o código de seis dígitos que ela mostra. A conexão é criptografada de ponta a ponta (com troca de chaves pós-quântica) e segue peer to peer; o servidor UAVmatrix apenas apresenta as duas pontas e retransmite o tráfego quando um caminho direto é bloqueado. Ativar exige uma conta de administrador, e o link fica desligado em um drone que não tenha uma.
- **Estações de Controle Terrestre** redesenhadas: **Destinos IP** em uma única tabela, com um interruptor liga/desliga em cada linha, e um painel lateral para adicionar ou editar um destino, com predefinições para Mission Planner, QGroundControl e MavCraft. **Qual eu preciso?** abre um diagrama animado que explica Destinos IP e Direct link.
- **Painel** redesenhado como um caminho de link ao vivo: controladora de voo e câmera, este dispositivo, cada rede (celular, Ethernet, Wi-Fi, VPN), depois estações de solo e RTK, com o status de cada um e o que flui entre eles. Abaixo ficam o tráfego de rede por interface, a memória e o armazenamento.
- **Interfaces para transmissão** na página Redes: escolha a ordem de Ethernet, Wi-Fi e celular, desligue uma interface e use **Failover automático** para pular uma interface sem internet. Sem uma ordem salva, Ethernet e modem agora vêm antes do Wi-Fi, então a transmissão não fica mais no Wi-Fi de casa quando um modem é conectado.
- **VPN** tem sua própria página em **Redes → VPN**, com configuração em 3 passos para ZeroTier ou Tailscale e o endereço VPN do drone com botão de copiar.
- Página **Câmera** redesenhada: todas as configurações em uma lista, com a visualização ao vivo, o estado da transmissão e o destino do vídeo fixados à direita.
- **Codificação de vídeo por hardware**: a câmera codifica H.264 na GPU ou no codificador de vídeo da placa, quando há um (VA-API Intel/AMD, NVIDIA, Jetson, Rockchip, câmeras USB do Raspberry Pi 4 e outros codificadores V4L2), o que usa bem menos CPU. O UAVcast-Pro verifica se o codificador acompanha a taxa de quadros e volta para software caso contrário. Escolha com a nova configuração **Codificador**; a página Câmera mostra qual está em uso e o motivo.
- **Diagnóstico ao vivo** na página Câmera: CPU da câmera, taxa de quadros e bitrate em relação às configurações, o que a câmera envia, quadros descartados, o codificador em uso e o estado de envio de cada estação de solo.
- Player de **Visualização ao vivo** com menor atraso: mostra o atraso atual e se recupera sozinho quando fica para trás.
- **Nome da placa**: dê um nome a cada drone em **Aplicação → Nome da placa**. O nome aparece na barra superior e na aba do navegador e é enviado ao Fleet Manager e ao MavCraft.
- Página **Aplicação** redesenhada, com mensagens de licença claras: cada problema (chave desconhecida, todos os drones em uso, expirada, sem internet) diz o que aconteceu e mostra o botão que resolve. **Alterar chave** parte da chave atual completa (somente administradores).
- Nova **página de login**: Tab vai do nome de usuário direto para a senha, **Alt+F8** mostra ou oculta a senha, e uma instalação nova pede para criar a conta de administrador.
- **Mapa de Voo**: cada veículo tem um ícone para o seu chassi (quad, hexa, octo, heli, avião, VTOL, rover, barco, submarino e outros), e um veículo que perde o link fica acinzentado na última posição e marcado como **Sem Conexão**.

**Melhorias**

- A **câmera inicia sozinha** após uma reinicialização ou atualização. **Parar** fica lembrado até você pressionar **Iniciar**, e as mudanças de configuração da câmera são aplicadas sem reinício manual.
- Uma estação de solo lenta não pode mais segurar o vídeo das outras nem a visualização ao vivo.
- **Câmeras USB**: modos que a câmera oferece apenas como MJPEG agora funcionam, e 5, 10 e 15 fps podem ser escolhidos.
- **Controladoras de voo em cabos USB-to-serial** (FTDI, CP210x, CH340, PL2303) funcionam com mais confiabilidade: o instalador impede que o gerenciador de modem e os drivers braille as tomem, e define uma latência FTDI menor. Em computadores x86, **Serial automático** tenta primeiro os cabos USB-to-serial, e portas seriais vazias não são mais oferecidas.
- O UAVcast-Pro agora roda **inteiramente em Rust** no drone (sem Node.js, Redis ou Python), e o download ficou cerca de 25 MB menor.
- Novo visual do instalador no terminal: uma lista de etapas com progresso, um resumo com o endereço web no final e um cartão de erro claro se algo falhar.
- Voltar para uma versão anterior, na página Aplicação ou com o instalador, volta a funcionar.
- Os botões **Copiar** funcionam quando o UAVcast-Pro é aberto por `http://` simples. Se o navegador ainda bloquear a cópia, o texto é selecionado para você.
- A configuração **Idioma** não fica mais em branco em uma instalação nova quando o idioma do navegador não é um dos dez suportados.
- O arquivo de diagnóstico nos downloads de logs inclui mais detalhes de sistema, USB, dispositivos de vídeo e SSH para suporte.
- Páginas redesenhadas exibem a etiqueta **Novo** na barra lateral até você abri-las.
- O tour guiado foi removido.

## v6.5.3 (4 dez 2026)

**Novidades**

- Chave **Transmissão RTSP** na página Câmera, com nome de usuário e senha opcionais. Outros dispositivos só podem obter o vídeo por RTSP (porta 8554) enquanto a chave estiver ativada e, com um nome de usuário definido, precisam fazer login. A visualização ao vivo no navegador não é afetada. **O RTSP fica desativado após a atualização**: se um PC de gravação, um player de vídeo ou uma estação de controle terrestre obtém o vídeo por RTSP, ative **Transmissão RTSP**.
- **Alarme de failsafe no Fleet Manager**: quando a controladora de voo aciona um failsafe, o drone informa isso e o Fleet Manager mostra **Failsafe active** com o motivo, por exemplo *Radio Failsafe*. O alarme some quando a controladora de voo encerra o failsafe.
- **Velocidade do ar para aviões e VTOLs**: a visão de cockpit e o player de revisão de voo mostram primeiro a velocidade do ar, com a velocidade em relação ao solo abaixo. Sem um fix GPS 3D, a velocidade em relação ao solo é marcada como não confiável.

**Melhorias**

- Estações de controle terrestre **Somente leitura** não podem mais alterar nada no veículo: escritas de parâmetros, envios de missões, comandos e RC override vindos delas são bloqueados. Antes, Somente leitura não bloqueava escritas de parâmetros.
- O instalador agora funciona em **qualquer placa arm64** (Jetson, Orange Pi, Banana Pi e outras), não só em um Raspberry Pi. Os pacotes de câmera do Raspberry Pi e a configuração da porta serial só são aplicados em um Pi.
- Uma **Porta do Servidor** personalizada na página Aplicação é mantida quando você atualiza (versões anteriores a redefiniam para 80). Só são aceitos números de porta inteiros de 80 a 65535.
- **Desinstalar** voltou a funcionar. Pede confirmação e mantém suas gravações de voo, a menos que você adicione `--delete-recordings`.
- **RTK**: mensagens de correção grandes (como MSM7 com muitos satélites) agora são passadas ao GPS em vez de descartadas.
- Quando sua sessão expira, o UAVcast-Pro agora informa que **a sua sessão terminou**, abre a página de login e depois volta para a página em que você estava. Antes apareciam erros sem relação, como *Permissões insuficientes*.
- Uma porta de vídeo da câmera 2 definida manualmente é mantida quando o Fleet Manager atualiza os destinos das estações de controle terrestre.
- Links para a documentação corrigidos.

## v6.5.2 (21 nov 2026)

- Corrigido: ativar a câmera podia exibir **"Permissões insuficientes"**.
- Corrigido: a câmera parava quando a **visualização ao vivo** era desativada com a gravação ligada. O vídeo para a estação de controle terrestre agora continua em execução, e a visualização e a gravação voltam sozinhas quando o servidor de vídeo estiver disponível novamente.
- Corrigido: o serviço da câmera podia travar após um reinício automático do vídeo, até que o serviço fosse reiniciado.

## v6.5.1 (16 nov 2026)

**Novidades**

- **Gravação da câmera**: grave a câmera 1 e a câmera 2 com um clique no mapa de voo, ou automaticamente enquanto o drone estiver armado. A gravação usa o fluxo que já está codificado, por isso não consome CPU extra e nunca interrompe o vídeo ao vivo para a estação de controle terrestre.
- **Gerenciamento de armazenamento**: grave no disco interno ou em um pendrive ou SSD USB, mantenha uma reserva de espaço livre e remova automaticamente as gravações mais antigas antes que o disco fique cheio (ou pare a gravação).
- **Página Câmera → Gravações**: cada voo com seu vídeo e sua telemetria, miniaturas, um selo de ao vivo durante a gravação, downloads em MP4 e exclusão (somente do vídeo, ou do vídeo e da telemetria).
- **Player de revisão de voo**: o vídeo de um voo junto com o trajeto no mapa, a visão de cabine e os dados de voo em uma única linha do tempo, com marcadores de armar/desarmar e de modo de voo, velocidades de 0,5× a 4× e layouts de duas câmeras.
- Configuração **Gravar telemetria**: enquanto armado (padrão), sempre que conectado ou desligado.
- Botão **ARMAR / DESARMAR** no mapa de voo, sempre com confirmação. As próprias verificações de segurança do controlador de voo continuam decidindo.
- Lista de **Mensagens** no mapa de voo: todas as mensagens do controlador de voo, com os problemas atuais de pré-armamento exibidos separadamente. Mensagens que chegam em rajadas não são mais perdidas.
- **APN automático**: deixe o APN vazio e o UAVcast-Pro encontra o correto para o seu SIM e o memoriza.

**Melhorias**

- **Limpar missão** agora exclui a missão do controlador de voo e aguarda a confirmação; antes, apenas a ocultava no mapa.
- A altitude **AGL** agora mostra a altura acima do ponto de decolagem (antes mostrava a altura acima do nível do mar).
- Visão de cabine redesenhada para que nenhum texto se sobreponha em qualquer tamanho de painel; o painel lateral tem uma alça visível para redimensionamento.
- Janela da câmera redesenhada: mantém o formato original da câmera (sem barras pretas), com controles que aparecem ao passar o mouse.
- Menor latência de vídeo no Raspberry Pi 5: cerca de metade da CPU, sem buffer de quadros e taxa de quadros completa em câmeras CSI.
- A visualização ao vivo se recupera sozinha se o servidor de vídeo reiniciar.
- **Usuários somente leitura** podem ver tudo, mas não podem mais controlar o drone ou as gravações.
- Conexão automática do modem corrigida no Ubuntu e em outros sistemas com netplan; um modem conectado agora se conecta automaticamente por padrão.
- Conexões de modem mais robustas, inclusive as de modems que se conectaram sem obter um endereço de internet.
- A página do modem mostra suas informações assim que é aberta.
- A versão instalada agora aparece na barra lateral.

## v6.5.0 (9 nov 2026)

- Novo **áudio da câmera**: som de um microfone USB ou do microfone embutido de uma câmera USB, codificado em Opus. O microfone da câmera é escolhido automaticamente quando ela tem um.
- O áudio é transportado na **visualização ao vivo** (ative o som do player para ouvir) e pode ser enviado para cada estação de controle terrestre como um fluxo RTP/Opus separado, na **Porta de Vídeo + 2**, para receptores GStreamer ou VLC.
- Novo **indicador de áudio** na página Câmera: medidor de nível ao vivo, o dispositivo ativo e um motivo em linguagem simples caso o áudio não tenha podido iniciar. Um microfone com falha nunca interrompe o vídeo.
- Selecionar uma câmera que não consegue entregar a resolução configurada não interrompe mais o vídeo: o fluxo usa o maior tamanho suportado, e o registro informa qual resolução escolher.
- Um erro fatal de vídeo agora reinicia o pipeline automaticamente.
- **Recuperação mais rápida do NTRIP/RTK**: após uma breve queda de internet, as correções são retomadas em segundos, em vez de até cerca de 18 minutos. Uma conexão silenciosa com o caster é detectada em até 15 s e reconectada.
- **A opção de telemetria agora controla totalmente o acesso**: o roteador de telemetria não aceita mais conexões TCP na porta 5760, então uma estação de controle terrestre com telemetria desativada não recebe dados. Se você se conectou por TCP 5760, adicione seu PC como estação de controle terrestre e conecte-se por UDP.
- Desativar **Ativar Endpoint** em uma estação de controle terrestre agora também interrompe o vídeo e o áudio dela, não apenas a telemetria.
- As camadas claro e escuro do mapa de voo não exibem mais "chave de API necessária".
- Rótulos de altitude renomeados para termos aeronáuticos: **REL → AGL** e **MSL → AMSL**.
- Ações de serviço (alternar a visualização ao vivo, iniciar e parar a câmera) que falhavam em instalações de desenvolvimento foram corrigidas.

## v6.4.3 (2 out 2026)

- **Conexão com o controlador de voo reconstruída para mais confiabilidade**: o link se reconecta sozinho após uma reinicialização do controlador de voo, uma falha na USB ou uma energização tardia.
- Nova **detecção automática de porta e taxa de transmissão** (o padrão, também após a atualização): o UAVcast-Pro encontra o controlador de voo, memoriza o que funcionou e o acompanha se o nome do dispositivo mudar.
- Novo botão **Detectar automaticamente** e **Verificação de conexão** ao vivo na página Controlador de Voo, mostrando passo a passo se o dispositivo é encontrado, se os dados estão chegando e se a telemetria chega a cada estação de controle terrestre, com uma correção em linguagem simples para o primeiro problema encontrado.
- Telemetria e vídeo **iniciam ao ligar, sem esperar pela internet**, e começam a transmitir assim que a conexão estiver ativa, não importa quanto tempo o modem leve.
- Cartão de status do painel redesenhado, com um resumo geral de saúde, tipo de fixação de GPS, bateria, sinal celular, tráfego das estações de controle terrestre e um alerta de subtensão da fonte de alimentação.
- Os **downloads de registros** agora incluem um snapshot `diagnostics.txt` (configurações, portas seriais, eventos de energia e USB).
- Seleção do tipo de controlador removida (somente ArduPilot); as configurações de conexão são aplicadas instantaneamente, sem reinicialização.

## v6.4.2 (26 jul 2026)

- Instalações mais confiáveis em placas de baixo consumo (Pi Zero 2 W), com uma estimativa de tempo realista.
- Registro completo e persistente em todos os serviços, incluído no arquivo de registros para download, e registro de conexão com o controlador de voo mais claro.
- Corrigido: um endereço IP de destino ausente ou inválido podia quebrar a conexão com o controlador de voo. Esses endereços agora são rejeitados na interface e ignorados pelo roteador de telemetria.

## v6.4.1 (9 jul 2026)

- Nova **transmissão de duas câmeras**: transmita duas câmeras ao mesmo tempo, cada uma com sua própria resolução, FPS e taxa de bits.
- Novo **indicador de carga da CPU** na página Câmera, que avisa quando a codificação H.264 por software se aproxima do limite.
- O **mapa de voo** mostra uma janela de vídeo por fluxo ativo, que você pode ocultar como abas na parte inferior do mapa.
- O instalador resolve os pacotes de câmera renomeados (`rpicam-apps` → `rpicam-apps-core`) e os plugins do GStreamer, corrigindo instalações em versões mais recentes do Raspberry Pi OS e do Debian.
- A transmissão CSI usa como alternativa um pipeline GStreamer x264 quando o rpicam-apps não tem suporte a H.264 (Raspberry Pi OS Lite / Debian trixie no Pi 5).
- Transmissão de várias câmeras e transmissão dupla iniciam de forma confiável em todos os SOs suportados, com recuperação automática se o fluxo travar.
- Resoluções não suportadas não impedem mais a câmera de iniciar (inclusive com **Igualar Resolução da Câmera 1**): a captura usa uma alternativa e a saída é redimensionada.

## v6.4.0 (20 mai 2026)

- Nova página **Fluxos de Dados**: painéis de telemetria personalizados com gráficos, indicadores, linhas compactas e mosaicos numéricos vinculados a qualquer valor MAVLink ou sinal `NAMED_VALUE_FLOAT`. Vários painéis, layout com arrastar e redimensionar, e histórico mantido entre recarregamentos da página.
- Novos **Injetores de telemetria** (Controlador de Voo → Injetores): enviam dados de sensores externos para o fluxo MAVLink por HTTP, UDP ou serial, como `NAMED_VALUE_FLOAT` / `NAMED_VALUE_INT`. Os listeners iniciam na inicialização, sem a interface web aberta.
- Nova aba **NTRIP / RTK**: conecta a um caster NTRIP, navega pelos seus mountpoints e transmite correções RTCM para o controlador de voo, inclusive casters TLS.
- Obrigado a Bobby Russell pela solicitação de recurso e pelo feedback dos seus voos de balão de alta altitude, que inspiraram os Fluxos de Dados e os injetores.

## v6.3.2 (13 abr 2026)

- Atualizações de dependências por segurança e desempenho (Vite, Axios, bibliotecas do backend e do frontend, crates do Rust).

## v6.3.1 (20 mar 2026)

- Corrigido o instalador no Raspberry Pi Compute Module.
- Mais opções de taxa de transmissão para a telemetria serial.
- Melhor tratamento de erros e feedback.
- Atualizações de dependências.

## v6.3.0 (19 fev 2026)

- Novo **Fleet Management**: conecte dispositivos UAVcast-Pro ao Fleet Manager para monitorar e gerenciar toda a frota a partir de um único lugar.
- Visual consistente entre o UAVcast-Pro, o Fleet Manager e a loja.
- Visualização ao vivo de pipelines personalizados com fluxos RTSP na página Câmera.

## v6.2.3 (12 jan 2026)

- Várias câmeras CSI aparecem cada uma como um dispositivo separado (por exemplo "Raspberry Pi Camera 0 - imx219" e "Raspberry Pi Camera 1 - imx708").
- As resoluções e o FPS máximo das câmeras CSI são detectados a partir do sensor conectado.

## v6.2.2 (5 jan 2026)

- Categorias na barra lateral.
- Corrigida a restauração do aplicativo a partir de um backup do banco de dados.
- Ícones do mapa de voo aprimorados.
- Link para o registro de alterações no cartão de atualização.
- Corrigido o salvamento de gravações na pasta errada.
- O instalador adiciona `rpicam-apps` no Ubuntu e no Debian em Raspberry Pi para câmeras CSI, e aumenta a memória CMA (128 MB → 512 MB) em `config.txt` para configurações com várias câmeras.
- Corrigida a troca manual de câmera após desativar a troca por canal RC.
- Corrigido o carregamento de dados MAVLink nas abas Rádio e Inspetor sem recarregar a página.

## v6.2.1 (29 dez 2025)

- Idioma chinês (tradicional).
- Validação de licença aprimorada; alguns usuários não conseguiam desregistrar dispositivos antigos.

## v6.2.0 (20 dez 2025)

- **Suporte a arm64 e amd64**: o UAVcast-Pro não está mais limitado a Raspberry Pi e roda em NVIDIA Jetson, computadores x86/x64 e outros dispositivos arm64/amd64.

## v6.1.0 (7 dez 2025)

- **Suporte a duas câmeras** com troca instantânea pela interface ou por um canal RC (canais 1–18).

## v6.0.5

- Corrigido: a porta de telemetria não era salva quando era diferente de 14550.
- Corrigidos conflitos de nome de endpoint com vários destinos no mesmo IP e portas diferentes.

## v6.0.4

- Suporte a todos os tipos de veículo ArduPilot, inclusive VTOL.
- Tratamento de conexão MAVLink mais estável.

## v6.0.3

- Nova página **Análise de Voo** com dados MAVLink em gráficos.
- Gravação de MAVLink em arquivo para análise.
- Permissões mais restritas para usuários somente leitura.

## v6.0.2

- O ID de sistema MAVLink e a versão do MAVLink são detectados a partir do controlador de voo.

## v6.0.1

- Instalador mais confiável em dispositivos com poucos recursos, como o Raspberry Pi Zero 2 W.
- Configuração da UART aprimorada no Pi Zero 2 W.

## v6.0.0

- Versão principal: o backend foi reescrito em Rust para melhor desempenho e menor uso de recursos, e o pacote ficou cerca de 70% menor.
- Novas páginas **Mapa de Voo**, **Planejador de Missões**, **Inspetor MAVLink** e **Rádio**.
- Nova configuração de **prioridade de rede** para escolher entre Wi-Fi e modem.
- Novo **Gerenciamento de Usuários** com funções.
- Novo tratamento de câmera e visualização ao vivo baseado no MediaMTX.
- A v6 usa um novo banco de dados: configurações das versões v4 e v5 não podem ser importadas.

Source: https://docs.uavmatrix.com/pt/reference/changelog/

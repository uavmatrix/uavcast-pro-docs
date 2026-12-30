# Câmeras de rede (IP)

> Adicione ao UAVcast-Pro uma câmera IP RTSP ou um gimbal como SIYI, ViewPro, Hikvision, Dahua ou Axis e envie o vídeo H.264 ou H.265 às estações de controle terrestre sem recodificar.

Uma câmera de rede é uma câmera IP ou um gimbal que envia o vídeo pela Ethernet com RTSP: gimbals SIYI e ViewPro, câmeras térmicas e câmeras de segurança da Hikvision, Dahua, Axis e outras. O UAVcast-Pro pega esse vídeo e o envia como qualquer outra câmera: para a sua lista de estações de controle terrestre, pelo link direto, para a pré-visualização ao vivo e para o gravador. Ela funciona sozinha, com [troca por canal RC e transmissão dupla](https://docs.uavmatrix.com/pt/uavcast-pro/camera/multi-camera/), e ao lado de uma câmera USB ou CSI.

O vídeo H.264 e H.265 é repassado como está. O drone não o decodifica nem o codifica, então ele adiciona quase nenhum atraso e quase nenhuma carga de CPU.

As câmaras de rede precisam de uma versão do UAVcast-Pro v6.6.7 ou mais recente.

## Conectar a câmera

Conecte a câmera à porta Ethernet do drone, ou a um switch ao qual o drone também esteja conectado. O drone e a câmera precisam ter endereços IP na mesma sub-rede. Uma câmera que vem com endereço IP fixo, como um gimbal SIYI em `192.168.144.25`, exige que a porta Ethernet do drone tenha um endereço nessa faixa, por exemplo `192.168.144.20`.

Em uma placa com NetworkManager (Raspberry Pi OS e a maioria dos outros sistemas), configure uma vez por SSH:

```bash
nmcli -t -f NAME,DEVICE connection show
sudo nmcli connection modify "Wired connection 1" ipv4.method manual ipv4.addresses 192.168.144.20/24 ipv4.gateway ""
sudo nmcli connection up "Wired connection 1"
```

O primeiro comando lista os nomes das conexões. Nos outros dois, use o nome que corresponde a `eth0` ou `end0`.

> **Somente para uma porta Ethernet usada pela câmera**
>
> Esses comandos dão à porta Ethernet um endereço fixo, sem gateway. Se hoje você alcança o drone ou a internet por essa porta, perde essa conexão. Com um modem 4G ou Wi-Fi para a internet, nada mais muda.

Verifique se o drone alcança a câmera com `ping 192.168.144.25`.

## Adicionar a câmera

1. Acesse **Câmera → Configurações da câmera**.
2. Clique no slot **CAM 1**, ou em **Adicionar Câmera** para uma segunda câmera, e escolha **Câmera de rede (RTSP)…**.
3. Escolha a sua câmera em **Modelo da câmera**. Isso preenche **Endereço da câmera**. Para uma câmera IP, substitua `CAMERA-IP` pelo endereço IP da câmera. Se a sua câmera não estiver na lista, digite o endereço RTSP do manual.
4. Se a câmera pedir login, informe **Nome de usuário** e **Senha**.
5. Selecione **Testar conexão**. Após alguns segundos, você verá **A câmera responde** com o formato, o tamanho e o FPS, ou o que está errado e o que verificar.
6. Selecione **Adicionar câmera**.

![Diálogo de câmera de rede com o endereço da câmera, o nome de usuário, uma senha salva e um teste de conexão aprovado mostrando H.264, 1280×720 e 30 fps](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-dialog.webp)

*Um teste aprovado mostra o que a câmera envia. O vídeo H.264 desta câmera é repassado como está.*

O fluxo começa sozinho. Cada câmera de rede tem a sua própria linha abaixo dos slots de câmera, com o endereço, o estado e o que ela envia. **Editar** abre as configurações de novo.

![Duas câmeras de rede, Gimbal e Thermal, ambas Ao vivo, com endereço, formato, tamanho e FPS](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-status.webp)

*Duas câmeras de rede em transmissão dupla. O ponto verde e Ao vivo mostram que a câmera está enviando.*

### Endereços das câmeras

**Modelo da câmera** conhece estes endereços. Muitas câmeras têm um fluxo principal em tamanho completo e um fluxo secundário menor. Pelo 4G, o fluxo secundário costuma ser a melhor escolha.

| Câmera | Endereço |
| --- | --- |
| SIYI A8 mini, ZR10 e outras | `rtsp://192.168.144.25:8554/main.264` |
| SIYI ZT6 | `rtsp://192.168.144.25:8554/video1` (térmica), `/video2` (luz do dia) |
| ViewPro (série T) | `rtsp://192.168.2.119:554` |
| ViewPro Z10N | `rtsp://192.168.1.160:554` |
| ViewPro Z5S, Z40K | `rtsp://192.168.1.100/stream0` |
| ViewPro Z-Fusion Pro | `rtsp://192.168.1.100:554/majorAV` |
| Hikvision | `rtsp://CAMERA-IP:554/Streaming/channels/101` (fluxo secundário: `102`) |
| Dahua, Amcrest | `rtsp://CAMERA-IP:554/cam/realmonitor?channel=1&subtype=0` (fluxo secundário: `subtype=1`) |
| Axis | `rtsp://CAMERA-IP:554/axis-media/media.amp` |
| Reolink | `rtsp://CAMERA-IP:554/Preview_01_main` (fluxo secundário: `Preview_01_sub`) |
| Uniview | `rtsp://CAMERA-IP:554/media/video1` |
| TP-Link Tapo | `rtsp://CAMERA-IP:554/stream1` |
| Bosch | `rtsp://CAMERA-IP:554/?inst=1` |
| Vivotek | `rtsp://CAMERA-IP:554/live.sdp` |
| Foscam | `rtsp://CAMERA-IP:554/videoMain` |

São os endereços padrão dos fabricantes. Uma câmera com ajustes alterados ou outro firmware pode usar outro: o manual da câmera ou a página de configurações dela informa.

## Repassar ou codificar de novo

Em **Vídeo**, você escolhe o que o drone faz com o vídeo da câmera:

| Opção | O que acontece | Use quando |
| --- | --- | --- |
| **Repassar como está** (padrão) | O vídeo vai para as estações de controle terrestre exatamente como a câmera o envia. Menor atraso e carga de CPU quase nula. | Quase sempre. Defina o tamanho, o FPS e a taxa de bits na própria câmera. |
| **Codificar de novo no drone** | O drone decodifica o vídeo e o codifica em H.264 com a **Resolução**, o valor de **Selecionar FPS** e a **Taxa de bits** que você escolher na página Câmera. Você também pode espelhar ou girar a imagem. Usa CPU e adiciona um pouco de atraso. | A taxa de bits da câmera está alta demais para o seu link e você não pode reduzi-la na câmera, ou a estação de controle terrestre não consegue reproduzir H.265. |

Enquanto uma câmara é repassada como está, as definições de **Resolução**, **Selecionar FPS**, **Taxa de bits**, inversão e rotação ficam ocultas na página Câmera, porque o drone não altera a imagem. Voltam a aparecer quando se escolhe **Codificar de novo no drone**.

O vídeo é sempre codificado de novo em dois casos:

- A câmera envia MJPEG. O drone então o codifica em H.264. Se a câmera puder enviar H.264 ou H.265, escolha isso na câmera para economizar CPU.
- Duas câmeras com [troca por canal RC](https://docs.uavmatrix.com/pt/uavcast-pro/camera/multi-camera/). A troca precisa de uma imagem comum. Na transmissão dupla, cada câmera é repassada como está.

### Câmeras H.265

O H.265 é repassado como H.265, então o receptor precisa esperar por ele:

- **MavCraft GCS** reproduz H.264 e H.265 na mesma porta. Nada a mudar.
- **QGroundControl**: defina **Source** como **UDP h.265 Video Stream** em vez de **UDP h.264 Video Stream**. Veja [QGroundControl](https://docs.uavmatrix.com/pt/uavcast-pro/ground-stations/qgroundcontrol/).
- **Mission Planner**: clique com o botão direito no HUD, escolha **Video → Set GStreamer Source** e cole este pipeline. Veja [Mission Planner](https://docs.uavmatrix.com/pt/uavcast-pro/ground-stations/mission-planner/).

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H265, payload=96" ! rtpjitterbuffer ! rtph265depay ! avdec_h265 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Alguns navegadores não conseguem reproduzir H.265. A pré-visualização ao vivo fica preta e a página Câmera avisa. As estações de controle terrestre ainda recebem o vídeo. As gravações de uma câmera H.265 são arquivos H.265: reproduza-as no VLC se o seu navegador não conseguir.

## Mais configurações

| Configuração | Padrão | Valores | Observações |
| --- | --- | --- | --- |
| **Nome** | Vazio | Texto livre | Mostrado no slot da câmera e na pré-visualização, por exemplo *Gimbal*. |
| **Conexão** | **Automática (UDP, depois TCP)** | Automática, **UDP (menor atraso)**, **TCP (sem pacotes perdidos)** | Como o drone recebe o vídeo da câmera. Escolha TCP quando a imagem falha entre a câmera e o drone. |
| **Buffer** | **Nenhum (menor atraso)** | Nenhum, 100 ms, 300 ms, 1000 ms | Suaviza uma câmera que trava. Ele adiciona esse mesmo atraso. |

## Quando a câmera não responde

O drone espera por uma câmera de rede em vez de parar. Na inicialização, ele inicia o fluxo assim que a câmera responde, e quando uma câmera cai em voo, ele reconecta sozinho. Na transmissão dupla e com a troca por canal RC, a outra câmera continua transmitindo nesse meio tempo. A linha da câmera mostra o motivo:

| Mensagem | O que verificar |
| --- | --- |
| **Sem resposta de** o endereço da câmera | O cabo, a alimentação da câmera e se o drone tem um endereço na mesma faixa da câmera. Veja [Conectar a câmera](https://docs.uavmatrix.com/pt/uavcast-pro/camera/network-camera/#connect-the-camera). |
| **A câmera recusou o login** | O nome de usuário e a senha. |
| **A câmera responde, mas não tem vídeo neste endereço** | A parte do endereço depois do endereço IP. Ela muda conforme o modelo da câmera. |
| **A câmera respondeu, mas nenhum vídeo chegou a tempo** | Tente de novo. Se continuar acontecendo, defina **Conexão** como TCP. |
| **A câmera envia um formato de vídeo que não pode ser usado** | Defina a câmera como H.264 ou H.265 nas configurações dela. |
| **A câmera parou de enviar** | O cabo e a alimentação da câmera. |

## A senha

A senha da câmera fica guardada somente no drone. Ela nunca é enviada de volta ao navegador nem gravada nos registros, então não pode ser lida depois pela interface web. Para trocá-la, abra **Editar** e digite a nova. Um campo vazio mantém a senha salva, e **Remover senha** a apaga.

## Limites

- O som de uma câmera de rede não é repassado. Para som, adicione um microfone no drone: veja [Áudio](https://docs.uavmatrix.com/pt/uavcast-pro/camera/audio/).
- As câmeras não são encontradas automaticamente. Você digita o endereço ou escolhe o modelo da câmera.
- Somente câmeras RTSP. Para uma câmera que envia outra coisa, use um [pipeline personalizado](https://docs.uavmatrix.com/pt/uavcast-pro/camera/custom-pipeline/).

## Relacionados

- [Configurações da câmera](https://docs.uavmatrix.com/pt/uavcast-pro/camera/)
- [Duas câmeras: troca por canal RC e transmissão dupla](https://docs.uavmatrix.com/pt/uavcast-pro/camera/multi-camera/)
- [Gravações e revisão de voo](https://docs.uavmatrix.com/pt/uavcast-pro/camera/recordings/)
- [Sem vídeo no QGroundControl ou no Mission Planner](https://docs.uavmatrix.com/pt/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/pt/uavcast-pro/camera/network-camera/

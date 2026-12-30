# Estações de controle terrestre

> Adicione destinos de estação de controle terrestre no UAVcast-Pro para transmitir telemetria MAVLink (UDP 14550) e vídeo H.264 (UDP 5600) para o Mission Planner, o QGroundControl ou vários PCs.

Um destino indica ao UAVcast-Pro para onde enviar a telemetria e o vídeo. Cada um é um endereço IP mais uma porta de telemetria e uma porta de vídeo. O UAVcast-Pro envia para todos os destinos ativados ao mesmo tempo, por UDP, de modo que o Mission Planner em um notebook e o QGroundControl em um tablet podem receber o drone ao mesmo tempo. Abra **Estações de Controle Terrestre** na barra lateral.

![Página Estações de Controle Terrestre com dois cartões de destino e o botão Adicionar Destino](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Dois cartões de destino: um desativado e vazio, e um destino ativado com telemetria e vídeo ligados.*

## Adicionar um destino

1. Selecione **Adicionar Destino**. Um novo cartão aparece. (Uma instalação nova já tem um cartão vazio.)
2. Digite um **Nome**, por exemplo `Pilot laptop`.
3. Digite o endereço IPv4 do computador da estação de controle terrestre em **IP ou Host de Destino** e pressione Enter. Uma marca verde indica que foi salvo.
4. Confira a **Porta de Telemetria** (padrão `14550`) e a **Porta de Vídeo** (padrão `5600`). Use as portas em que a sua estação de controle terrestre escuta.
5. Ative **Ativar Telemetria** e, se quiser vídeo, **Ativar Vídeo**.

Cada campo é salvo ao pressionar Enter ou ao sair dele. Não há botão Salvar. O roteamento da telemetria aplica a mudança em alguns segundos.

> **Use um endereço IPv4, não um nome de host**
>
> Apesar do rótulo **IP ou Host de Destino**, o UAVcast-Pro aceita apenas um endereço IPv4, como `192.168.1.20`, ou um endereço VPN, como `10.147.17.5`. Nomes de host são rejeitados com *Insira um endereço IPv4 válido, por exemplo 192.168.1.10.*

## Qual endereço IP usar

| Onde está a estação de controle terrestre | Use |
| --- | --- |
| Mesma rede Wi-Fi ou Ethernet do drone | O endereço LAN da estação de controle terrestre, por exemplo `192.168.1.20`. |
| Em qualquer lugar, por 4G/LTE | O endereço **VPN** da estação de controle terrestre (sua própria rede ZeroTier ou Tailscale). Veja [VPN](https://docs.uavmatrix.com/pt/uavcast-pro/connectivity/vpn/). |
| Vários computadores | Um destino por computador. |

## Configurações do destino

| Configuração | Padrão | Valores | Observações |
| --- | --- | --- | --- |
| **Ativar Endpoint** | Ativado | Ativado, desativado | Chave geral. Desativada, interrompe telemetria, vídeo e áudio para este destino, mas mantém as configurações. |
| **Nome** | vazio | até 49 caracteres | Exibido no cartão e no painel. |
| **IP ou Host de Destino** | vazio | Endereço IPv4 | Obrigatório antes de ativar telemetria ou vídeo. |
| **Porta de Telemetria** | `14550` | 1–65535 | Porta UDP em que a estação de controle terrestre escuta o MAVLink. |
| **Porta de Vídeo** | `5600` | 1–65535 | Porta UDP para o vídeo H.264 RTP (câmera 1). |
| **Porta de Vídeo (Câmera 2)** | vazio = Porta de Vídeo + 1 | 1–65535 | Só é exibida quando a [transmissão dupla](https://docs.uavmatrix.com/pt/uavcast-pro/camera/multi-camera/) está ativada. |
| **Ativar Vídeo** | Desativado | Ativado, desativado | Envia a transmissão da câmera para este destino. |
| **Ativar Telemetria** | Desativado | Ativado, desativado | Envia MAVLink para este destino e aceita comandos vindos dele. |
| **Somente leitura** | Desativado | Ativado, desativado | Requer **Ativar Telemetria**. A estação de controle terrestre recebe a telemetria, mas não pode alterar nada no veículo: comandos, armamento, mudanças de modo, gravações de parâmetros, gravações de missão, RC override e controle manual vindos dela são bloqueados. Isso vale a partir do UAVcast-Pro 6.5.3; em versões anteriores, **Somente leitura** não bloqueia gravações de parâmetros. |

O áudio, quando você ativa **Enviar áudio para as estações de solo** na página Câmera, vai para todos os destinos que recebem vídeo, na **Porta de Vídeo + 2** (por exemplo `5602`). Veja [Áudio](https://docs.uavmatrix.com/pt/uavcast-pro/camera/audio/).

Assim, cada destino ocupa três portas do lado do vídeo: **Porta de Vídeo**, + 1 (câmera 2) e + 2 (áudio). Se dois destinos apontam para o mesmo computador, separe as portas de vídeo em 3, por exemplo `5600` e `5603`. Veja [Duas estações em um mesmo computador](https://docs.uavmatrix.com/pt/guides/multiple-ground-stations/#3-two-stations-on-one-computer).

## Configurar o lado receptor

Escolha o programa que você usa em solo. Cada página traz as configurações exatas, o passo do firewall e as soluções para os erros mais comuns.

| Estação de controle terrestre | Telemetria | Vídeo | Página |
| --- | --- | --- | --- |
| Mission Planner (Windows) | UDP 14550 | Fonte GStreamer na porta 5600 | [Mission Planner](https://docs.uavmatrix.com/pt/uavcast-pro/ground-stations/mission-planner/) |
| QGroundControl (Windows, macOS, Linux) | UDP 14550, conecta sozinho | UDP h.264 na porta 5600 | [QGroundControl](https://docs.uavmatrix.com/pt/uavcast-pro/ground-stations/qgroundcontrol/) |
| Tablet ou celular Android | QGroundControl, UDP 14550 | UDP h.264 na porta 5600 | [Android](https://docs.uavmatrix.com/pt/uavcast-pro/ground-stations/android/) |
| GStreamer no Windows | – | `gst-launch-1.0` na porta 5600 | [GStreamer no Windows](https://docs.uavmatrix.com/pt/uavcast-pro/ground-stations/gstreamer-windows/) |
| GStreamer no Linux | – | `gst-launch-1.0` na porta 5600 | [GStreamer no Linux](https://docs.uavmatrix.com/pt/uavcast-pro/ground-stations/gstreamer-linux/) |
| GStreamer no macOS | – | `gst-launch-1.0` na porta 5600 | [GStreamer no macOS](https://docs.uavmatrix.com/pt/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC, ou puxando RTSP do drone | – | Arquivo SDP, ou RTSP na porta 8554 | [VLC e RTSP](https://docs.uavmatrix.com/pt/uavcast-pro/ground-stations/vlc-and-rtsp/) |

### O que o drone envia

| Fluxo | Formato | Porta na estação de controle terrestre |
| --- | --- | --- |
| Telemetria | MAVLink sobre UDP | **Porta de Telemetria** (padrão `14550`) |
| Vídeo da câmera 1 | H.264 em RTP, tipo de payload 96, sobre UDP | **Porta de Vídeo** (padrão `5600`) |
| Vídeo da câmera 2 (transmissão dupla) | H.264 em RTP, tipo de payload 96, sobre UDP | **Porta de Vídeo (Câmera 2)** (padrão Porta de Vídeo + 1, `5601`) |
| Áudio (opcional) | Opus em RTP, tipo de payload 97, 48 kHz, sobre UDP | Porta de Vídeo + 2 (`5602`) |

O drone envia cada fluxo para o destino. Nada precisa se conectar ao drone, mas o firewall da estação de controle terrestre deve permitir a entrada dos pacotes UDP.

## Várias estações de controle terrestre

Adicione um destino por computador. Se duas estações de controle terrestre rodarem no **mesmo** computador (por exemplo, QGroundControl e uma ferramenta de registro), dê a cada uma uma porta de telemetria diferente, como `14550` e `14551`, e configure cada aplicativo com a sua porta.

Use **Somente leitura** para observadores, operadores de carga útil ou uma segunda tela: eles veem tudo, mas não podem comandar o veículo.

## Aprovar um link direto do Fleet Manager

Quando o drone está pareado com o Fleet Manager, você pode permitir que uma estação de controle terrestre MavCraft alcance o drone pelo link direto dele. Um pedido em espera aparece nesta página em **Direct link**: selecione **Allow** e confirme o código de 6 dígitos para aprovar. Veja [Conectar uma estação de controle terrestre ao Fleet Manager](https://docs.uavmatrix.com/pt/fleet-manager/connect-gcs/).

## Verificar se os dados estão fluindo

- A linha **Estação de controle terrestre** do [Painel](https://docs.uavmatrix.com/pt/uavcast-pro/dashboard/) mostra *Sending · 16 packets/s* ou *Sending to 2 · … packets/s*.
- **Controlador de Voo → Conexão → Verificação de conexão** lista cada destino com a taxa de pacotes.
- *1 set up · waiting for flight controller* significa que o destino está correto, mas ainda não chega telemetria do controlador de voo.

Usuários somente leitura veem esta página, mas não podem alterá-la.

## Solução de problemas

- [Sem telemetria na estação de controle terrestre](https://docs.uavmatrix.com/pt/troubleshooting/no-telemetry-in-gcs/)
- [Sem vídeo no QGroundControl ou no Mission Planner](https://docs.uavmatrix.com/pt/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/pt/uavcast-pro/ground-stations/

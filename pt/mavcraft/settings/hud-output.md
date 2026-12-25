# Saída do HUD

> Use a Saída do HUD no MavCraft GCS para compartilhar o vídeo com o HUD por RTSP ou RTP/UDP, ou gravá-lo. Exemplos prontos para copiar e colar para OBS, VLC, ffplay e QGroundControl.

A **Saída do HUD** envia o vídeo com o HUD para outros programas deste computador ou da sua rede, e pode gravá-lo. Para transmitir para o YouTube ou outro serviço na internet, use [Transmitir ao vivo](https://docs.uavmatrix.com/pt/mavcraft/settings/go-live/).

Abra a aba **Vídeo** na borda direita e abra a seção **Saída do HUD**.

## Iniciar a saída

![A seção Saída do HUD: Enviar Vídeo + HUD, Servidor RTSP ligado, porta 8554, Quem pode assistir Este computador, o link rtsp://127.0.0.1:8554/hud com um botão de copiar, RTP/UDP desligado, Gravar desligado, tamanho, taxa de quadros, taxa de bits, estilo do HUD e o botão Iniciar saída do HUD](https://docs.uavmatrix.com/pt/img/mavcraft/settings/video-hud-out.webp)

1. Escolha o que **Enviar**: **Vídeo + HUD**, **Só HUD** ou **Só vídeo**.

2. Ative uma ou mais formas de saída:

   - **Servidor RTSP:** outros programas abrem um link. É a opção mais fácil.
   - **RTP/UDP:** o MavCraft envia o vídeo para um endereço e uma porta.
   - **Gravar:** salva um arquivo na sua pasta Vídeos.

3. Clique em **Iniciar saída do HUD**.

4. Copie o link com o botão ao lado e cole no outro programa.

> **Quem pode assistir**
>
> **Este computador** mantém o link privado para programas deste computador. **Outros computadores** também mostra links com os endereços de rede deste computador. A transmissão não tem senha, então qualquer pessoa que consiga acessar este computador pode assistir.

## Abra em outro programa

**OBS Studio**

1. Em **Fontes**, clique em **+** e escolha **Fonte de mídia**.
2. Desmarque **Arquivo local**.
3. Cole o link em **Entrada**.

```text
rtsp://127.0.0.1:8554/hud
```

**VLC**

Escolha **Mídia › Abrir fluxo de rede** e cole o link, ou inicie o VLC pelo terminal com um pequeno atraso:

```bash
vlc --network-caching=200 rtsp://127.0.0.1:8554/hud
```

**ffplay**

```bash
ffplay -fflags nobuffer -flags low_delay -rtsp_transport tcp rtsp://127.0.0.1:8554/hud
```

**QGroundControl**

Ative **RTP/UDP** no MavCraft e defina **Enviar para** com o endereço do outro computador e a porta 5600, por exemplo `192.168.1.30:5600`. No QGroundControl, abra **Application Settings › Video**, defina **Source** como **UDP h.264 Video Stream** e use a porta 5600.

Em outro computador, troque `127.0.0.1` pelo endereço que o MavCraft mostra depois que você inicia a saída com **Outros computadores** selecionado.

## Detalhes do RTP/UDP

A transmissão é H.264 sobre RTP, com tipo de payload 96. O VLC não consegue abri-la só com o endereço. Clique em **Copiar SDP para VLC** enquanto o MavCraft estiver enviando, salve o texto como `hud.sdp` e abra esse arquivo no VLC.

Exemplo com GStreamer para o lado que recebe:

```bash
gst-launch-1.0 udpsrc port=5700 caps="application/x-rtp,media=video,encoding-name=H264,payload=96" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

## Bom saber

- **Só vídeo** repassa a transmissão da câmera sem codificá-la de novo. Ela precisa de uma transmissão RTSP ou RTP/UDP na visualização principal.
- A saída do HUD e a [Transmitir ao vivo](https://docs.uavmatrix.com/pt/mavcraft/settings/go-live/) podem funcionar ao mesmo tempo.
- Um selo **OUT** no vídeo principal mostra que a saída está ligada.
- As gravações usam o formato e o limite de tamanho descritos em [Vídeo › Armazenamento local de vídeo](https://docs.uavmatrix.com/pt/mavcraft/settings/video/#storage).

Source: https://docs.uavmatrix.com/pt/mavcraft/settings/hud-output/

# Vídeo

> Configure o vídeo do drone no MavCraft GCS: encontre uma câmera ou digite um endereço RTSP, UDP ou MJPEG, coloque o HUD sobre o vídeo, escolha o decodificador e grave no disco.

A aba **Vídeo** na borda direita define de onde vem o vídeo e como ele é exibido e gravado. Para enviar o vídeo para outras pessoas, veja [Transmitir ao vivo](https://docs.uavmatrix.com/pt/mavcraft/settings/go-live/) e [Saída do HUD](https://docs.uavmatrix.com/pt/mavcraft/settings/hud-output/).

## Fonte

![A seção Fonte: um campo de endereço com udp://0.0.0.0:5600, um botão Mostrar e um botão Parar, e Estado: Vídeo desligado](https://docs.uavmatrix.com/pt/img/mavcraft/settings/video-source.webp)

Digite ou cole o endereço da sua transmissão e clique em **Mostrar**. **Estado** mostra o que está acontecendo.

Se você não souber o endereço, use **Buscar fontes de vídeo** na próxima seção.

```text
udp://0.0.0.0:5600                        H.264 ou H.265 por RTP, enviado para a porta 5600 deste computador
udp://239.255.0.1:5600                    o mesmo, de um grupo multicast
rtsp://192.168.1.20:8554/main             uma câmera ou servidor RTSP
rtsp://user:password@192.168.1.20/stream  uma câmera RTSP com login
http://192.168.1.20:8080/video            MJPEG em uma página da web
```

Um drone com UAVcast-Pro em um [link direto](https://docs.uavmatrix.com/pt/mavcraft/connections/#connect-to-a-uavcast-drone-4g5g) não precisa de endereço. O vídeo dele começa sozinho.

## Fontes

![A seção Fontes: Nenhum vídeo encontrado ainda, um botão Buscar fontes de vídeo, um botão Dispositivos de captura USB, e Iniciar vídeo automaticamente ligado](https://docs.uavmatrix.com/pt/img/mavcraft/settings/video-sources.webp)

- **Buscar fontes de vídeo** procura transmissões na rede e as lista. Clique em uma delas para mostrá-la, ou adicione-a como outra transmissão.
- **Dispositivos de captura USB** lista webcams e placas de captura HDMI deste computador, por exemplo um receptor de óculos analógicos ou digitais.
- **Iniciar vídeo automaticamente** mostra a primeira transmissão que encontrar: na UDP 5600 a 5602, por RTSP no veículo, ou anunciada pela câmera do veículo.

## Exibição

![A seção Exibição: Sobreposição do HUD Completo, Seguir o veículo ativo ligado, Máximo de transmissões ao mesmo tempo 6, Visualização principal Mapa, Proporção de tela Auto e o volume do som do vídeo](https://docs.uavmatrix.com/pt/img/mavcraft/settings/video-display.webp)

- **Sobreposição do HUD:** os instrumentos sobre o vídeo. Escolha **Completo**, **Mínimo** ou **Desligado**.
- **Seguir o veículo ativo:** quando você troca para outro veículo, o vídeo passa para a câmera dele.
- **Máximo de transmissões ao mesmo tempo:** quantos cartões de vídeo podem tocar juntos. Diminua este valor em um computador lento.
- **Visualização principal:** se o mapa ou o vídeo ocupa a janela. Clique duas vezes na visualização pequena para trocá-las.
- **Proporção de tela:** deixe em **Auto**, a não ser que a imagem pareça esticada.
- **Volume do som do vídeo:** ligue o som de um vídeo com o botão de alto-falante desse vídeo.

## Decodificação

![A seção Decodificação: Decodificador de vídeo Automático, e Modo de baixa latência ligado](https://docs.uavmatrix.com/pt/img/mavcraft/settings/video-decoding.webp)

- **Decodificador de vídeo:** **Automático** usa a placa de vídeo quando possível, e o software caso contrário. Escolha outro apenas se a imagem estiver quebrada ou travar.
- **Modo de baixa latência:** pula os quadros atrasados para ter o menor atraso. Desligue-o para uma imagem mais suave, com um pouco mais de atraso, por exemplo quando você só assiste ou grava.

## Armazenamento local de vídeo

![A seção Armazenamento local de vídeo: Formato do arquivo de gravação MP4, Excluir gravações salvas automaticamente desligado, e Uso máximo de armazenamento 20 GB](https://docs.uavmatrix.com/pt/img/mavcraft/settings/video-storage.webp)

- **Formato do arquivo de gravação:** MP4 toca em qualquer lugar e pode ser reproduzido junto com os logs de voo. MKV mantém o que foi gravado se o app ou o computador parar no meio. Transmissões H.265 são sempre salvas como MKV.
- **Excluir gravações salvas automaticamente:** quando isso está ligado, uma nova gravação apaga as mais antigas assim que a pasta fica maior que o **Uso máximo de armazenamento**.

Inicie uma gravação pelo menu que aparece ao clicar com o botão direito no vídeo.

O vídeo fica desligado até você iniciá-lo. A [demonstração](https://docs.uavmatrix.com/pt/mavcraft/connections/#demo) mostra uma câmera simulada.

Source: https://docs.uavmatrix.com/pt/mavcraft/settings/video/

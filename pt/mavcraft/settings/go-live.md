# Transmitir ao vivo

> Onde encontrar a sua chave de transmissão do YouTube, onde colá-la no MavCraft GCS e como transmitir ao vivo com o HUD sobre o vídeo. Também Twitch, Facebook, qualquer servidor RTMP e SRT.

**Transmitir ao vivo** envia o vídeo do drone, com o HUD desenhado por cima, direto do MavCraft para o YouTube, Twitch, Facebook, o seu próprio servidor ou um receptor de transmissão. Você não precisa do OBS nem de outro programa.

Abra a aba **Vídeo** na borda direita e abra a seção **Transmitir ao vivo**.

## Transmitir para o YouTube

Você precisa de uma coisa do YouTube: a sua **chave de transmissão**. Ela informa ao YouTube a qual canal o vídeo pertence.

### 1. Copie a chave de transmissão

*Ilustração do YouTube Studio: 1 o botão Create no canto superior direito com Go live no menu, 2 Stream no menu à esquerda, 3 o campo Stream key com um botão Copy ao lado.*

*Ilustração Onde fica a chave de transmissão no YouTube Studio.*

1. No MavCraft, clique em **Abrir o YouTube Studio** na seção Transmitir ao vivo e entre no seu canal.
2. Clique em **Criar** no canto superior direito e depois em **Transmitir ao vivo**.
3. Clique em **Stream** no menu à esquerda. Na primeira vez, clique em **Create stream** e dê um título.
4. Ao lado de **Chave de transmissão**, clique em **Copiar**.

Você não precisa do URL de transmissão dessa página. O MavCraft já conhece o endereço do YouTube e envia o vídeo criptografado.

> **Primeira vez neste canal?**
>
> O YouTube pode levar **até 24 horas** para liberar a transmissão ao vivo, e o canal precisa ser verificado. Faça isso um dia antes de precisar. Veja [Primeiros passos com transmissões ao vivo](https://support.google.com/youtube/answer/2474026) na Central de Ajuda do YouTube.

### 2. Cole no MavCraft e transmita ao vivo

![A seção Transmitir ao vivo com cinco marcas numeradas: Transmitir para definido como YouTube, o campo Chave de transmissão preenchido com pontos, Enviar definido como Vídeo + HUD, a taxa de bits, e o botão laranja Transmitir ao vivo](https://docs.uavmatrix.com/pt/img/mavcraft/settings/golive-youtube.webp)

1. Defina **Transmitir para** como **YouTube**.
2. Cole a chave em **Chave de transmissão** e pressione **Enter**. Ela fica salva no chaveiro deste computador, então você faz isso só uma vez.
3. Escolha o que **Enviar**. **Vídeo + HUD** é a opção mais usada.
4. Em um primeiro teste, mantenha o tamanho e a taxa de bits como estão. Veja [Qualidade da imagem](https://docs.uavmatrix.com/pt/mavcraft/settings/go-live/#quality).
5. Clique em **Transmitir ao vivo**.

### 3. Confirme que você está no ar

![A parte de baixo da seção Transmitir ao vivo durante a transmissão: um botão Parar transmissão e uma linha com um ponto vermelho, Ao vivo, 1280×720, 30 fps, 4.1 Mbit/s, codificador GPU, som ligado](https://docs.uavmatrix.com/pt/img/mavcraft/settings/golive-live.webp)

A linha abaixo do botão mostra **Ao vivo** quando o YouTube aceitou o vídeo. Isso leva alguns segundos.

Um chip vermelho **AO VIVO** com o tempo no ar fica na barra superior em todas as páginas, para você nunca esquecer que a transmissão está ligada. Clique nele para voltar a estas configurações.

![O chip AO VIVO com o tempo no ar na barra superior](data:image/webp;base64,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)

O YouTube Studio mostra a imagem alguns segundos depois. Se o início automático estiver desligado para a sua transmissão, pressione também **Transmitir ao vivo** no YouTube Studio.

Quando terminar, clique em **Parar transmissão** no MavCraft.

> **Teste em privado primeiro**
>
> Antes de um teste, defina a transmissão como **Privada** ou **Não listada** no YouTube Studio. Os espectadores veem tudo o que o HUD mostra.

> **Mantenha a chave de transmissão em segredo**
>
> Qualquer pessoa que tenha a sua chave pode transmitir para o seu canal. O MavCraft nunca mostra uma chave salva, e ela nunca é gravada em arquivos de configuração ou em logs. Se uma chave vazou, por exemplo em uma captura de tela, clique em **Redefinir** ao lado dela no YouTube Studio e cole a nova no MavCraft.

## Twitch, Facebook e outros servidores RTMP

![A seção Transmitir ao vivo com Transmitir para definido como RTMP, um endereço de servidor que começa com rtmps://live.example.com/app, e uma chave de transmissão mostrada com pontos](https://docs.uavmatrix.com/pt/img/mavcraft/settings/golive-rtmp.webp)

1. Defina **Transmitir para** como **RTMP**.
2. Digite o endereço do **Servidor** da tabela abaixo.
3. Cole a **Chave de transmissão** e pressione **Enter**.
4. Clique em **Transmitir ao vivo**.

Se você recebeu um endereço longo com a chave no final, cole tudo em **Servidor**. O MavCraft move a chave para o campo dela.

| Serviço | Servidor | Onde encontrar a chave |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | Creator Dashboard › Settings › Stream, **Primary Stream key** |
| Facebook | O **URL do servidor** mostrado ao lado da chave | Live Producer › Streaming software |
| Vimeo, Wowza e outros | O endereço RTMP ou RTMPS nas configurações do evento | A mesma página |
| Seu próprio servidor MediaMTX ou nginx-rtmp | `rtmp://192.168.1.10/live` | Qualquer nome que você quiser, por exemplo `drone` |

Escolha um endereço que comece com `rtmps://` quando o serviço oferecer. Assim o vídeo fica criptografado no caminho.

## SRT, para uma central de comando ou emissora

O SRT reenvia o vídeo perdido, então lida melhor com uma rede ruim do que o RTMP. Use-o quando o receptor pedir.

![A seção Transmitir ao vivo com Transmitir para definido como SRT: servidor 203.0.113.5:9000, ID da transmissão e frase secreta mostrados com pontos, e latência de 200 ms](https://docs.uavmatrix.com/pt/img/mavcraft/settings/golive-srt.webp)

1. Defina **Transmitir para** como **SRT**.
2. Em **Servidor**, digite o host e a porta do receptor, por exemplo `203.0.113.5:9000`.
3. Preencha **ID da transmissão** e **Frase secreta** se elas tiverem sido enviadas para você. Uma frase secreta tem de 10 a 79 caracteres e criptografa a transmissão.
4. Defina a **Latência**. Use cerca de quatro vezes o tempo de ida e volta até o receptor, e mais em uma rede ruim. 200 ms é um bom começo.
5. Clique em **Transmitir ao vivo**.

Você também pode colar um endereço SRT completo em **Servidor**. O MavCraft preenche os outros campos a partir dele:

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

Para testar com o [MediaMTX](https://mediamtx.org/) na sua própria rede, use o servidor `192.168.1.10:8890` e o ID de transmissão `publish:drone`. Depois, abra `http://192.168.1.10:8888/drone` em um navegador para assistir.

## Qualidade da imagem

| Sua conexão com a internet | Tamanho | Taxa de quadros | Taxa de bits |
| --- | --- | --- | --- |
| 4G fraco, cerca de 3 Mbit/s de envio | 480p | 25 | 1500 kbit/s |
| 4G ou 5G normal, 6 Mbit/s de envio ou mais | 720p | 30 | 4000 kbit/s (o padrão) |
| Rápida, 12 Mbit/s de envio ou mais | 1080p | 30 | 8000 kbit/s |

Estes são bons pontos de partida. Sua velocidade de envio deve ser cerca de uma vez e meia a taxa de bits, porque a conexão nunca é estável. O YouTube tem a própria lista de [taxas de bits recomendadas](https://support.google.com/youtube/answer/2853702).

- **Enviar:** **Vídeo + HUD** desenha os instrumentos sobre o vídeo. **Só HUD** envia os instrumentos sem a imagem da câmera. **Só vídeo** repassa a transmissão da própria câmera como ela é, o que usa quase nada de CPU.
- **HUD:** **Completo** ou **Mínimo** para os instrumentos na transmissão. Isso não muda a sua própria tela.
- **Som:** envia o som do vídeo principal, mesmo quando os seus próprios alto-falantes estão desligados. Você pode mudar isso enquanto está ao vivo.

As outras configurações ficam bloqueadas enquanto você está ao vivo. Pare a transmissão para alterá-las.

## Se não funcionar

| Mensagem | O que fazer |
| --- | --- |
| **Aguardando vídeo** | O vídeo principal ainda não está tocando. Inicie-o em [Vídeo › Fonte](https://docs.uavmatrix.com/pt/mavcraft/settings/video/#source). |
| **O servidor recusou a transmissão. Verifique a chave de transmissão** | Copie a chave de novo. Confirme que é a chave deste canal e que ela não foi redefinida. |
| **O servidor continua fechando a conexão** | A chave está errada, ou a transmissão ao vivo ainda não está liberada para o canal. |
| **O nome do servidor não foi encontrado** ou **Não é possível acessar o servidor** | Verifique o endereço do servidor e a conexão com a internet deste computador. Algumas redes de empresas bloqueiam a porta 1935 (RTMP). Tente um endereço `rtmps://`. |
| **A conexão com a internet não acompanha** | Diminua a **Taxa de bits** e, depois, o **Tamanho**. |
| **Este computador não consegue gerar a transmissão com rapidez suficiente** | Diminua o **Tamanho** ou a **Taxa de quadros**, ou use **Só vídeo**. |
| **O receptor não responde** (SRT) | Verifique o endereço e se o receptor está rodando e escutando nessa porta UDP. |
| **Frase secreta incorreta, ou só um dos lados usa uma** (SRT) | Digite a mesma frase secreta nos dois lados, ou deixe-a vazia nos dois. |
| **Reconectando** | A conexão foi perdida. O MavCraft continua tentando sozinho. |

Quando você transmite a [demonstração](https://docs.uavmatrix.com/pt/mavcraft/connections/#demo), o HUD recebe a marca **DEMO**, para que ninguém o confunda com um voo real.

Para enviar a imagem para um programa da sua própria rede, veja [Saída do HUD](https://docs.uavmatrix.com/pt/mavcraft/settings/hud-output/).

Source: https://docs.uavmatrix.com/pt/mavcraft/settings/go-live/

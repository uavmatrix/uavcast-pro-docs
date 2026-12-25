# App, Logs e Ajuda

> Mude o tema, o idioma e as unidades do MavCraft GCS, controle plugins e atualizações, encontre e reproduza logs de voo e envie diagnósticos para o suporte.

Estas gavetas ficam na **barra esquerda**. Elas tratam do próprio MavCraft, não de um veículo específico.

## Aparência

![A seção Aparência: tema Escuro ou Claro, tamanho da interface de 80 a 150, idioma, e Tela inicial ligada](https://docs.uavmatrix.com/pt/img/mavcraft/settings/app-appearance.webp)

- **Tema:** escuro, ou claro para a luz forte do dia.
- **Tamanho da interface:** deixa tudo maior ou menor. **Ctrl +**, **Ctrl −** e **Ctrl 0** fazem o mesmo.
- **Idioma:** o MavCraft oferece 36 idiomas. A mudança acontece na hora.
- **Tela inicial:** mostrada na tela Voar enquanto nenhum drone está conectado, com os seus drones e o que você trabalhou por último.

## Unidades

![A seção Unidades: os sistemas Métrico, Imperial e Aviação, e uma escolha para distância, altitude, velocidade, taxa de subida e temperatura](https://docs.uavmatrix.com/pt/img/mavcraft/settings/app-units.webp)

Escolha um **Sistema**, ou defina cada unidade por conta própria. **Aviação** usa pés para altitude, nós e pés por minuto, e metros para distância.

As unidades mudam apenas o que você vê. Os parâmetros do veículo mantêm as próprias unidades.

## Plugins

![A seção Plugins: Todos os plugins desligados, com a opção Desligado, e um botão Abrir Plugins](https://docs.uavmatrix.com/pt/img/mavcraft/settings/app-plugins.webp)

Use **Todos os plugins desligados** para parar todos os plugins de uma vez. Ele serve para descobrir se um plugin causa um problema. Use **Abrir Plugins** para ver a lista de plugins que você pode instalar. Veja [Plugins](https://docs.uavmatrix.com/pt/mavcraft/plugins/).

### Limites para plugins que voam

![A seção Limites para plugins que voam: altitude máxima 120 m, distância máxima de casa 500 m, velocidade máxima 15 m/s, bateria mínima 25 %, inclinação máxima 60° e tarefa mais longa 30 minutos](https://docs.uavmatrix.com/pt/img/mavcraft/settings/app-limits.webp)

Nenhum plugin que voa um drone pode passar destes limites, nem mesmo os agentes de IA. Você também escolhe, por drone e por plugin, se ele pode voar. Veja [Controle por agentes](https://docs.uavmatrix.com/pt/mavcraft/plugins/agent-control/).

## Atualizações

- **Verificar atualizações** procura uma nova versão quando o app abre e a cada poucas horas. Nada é baixado nem instalado até você escolher.
- **Canal:** **Estável** é para todos. **Beta** recebe os novos recursos antes.
- **Verificar agora** procura na hora.

Uma atualização nunca é instalada enquanto um veículo estiver armado.

## Abrir arquivos

O MavCraft abre logs de telemetria (`.tlog`), logs de voo (`.bin`, `.ulg`) e missões (`.plan`, `.waypoints`) quando você clica duas vezes neles. Para torná-lo o app padrão:

**Windows**

Clique com o botão direito em um log e escolha **Abrir com › Escolher outro aplicativo**. Selecione MavCraft GCS e marque **Sempre**.

**macOS**

Selecione um log no Finder e pressione **⌘I**. Em **Abrir com**, escolha MavCraft GCS e clique em **Alterar Todos**.

**Linux**

Clique com o botão direito em um log e escolha **Abrir com**. Escolha MavCraft GCS e defina-o como padrão. Isso exige o pacote `.deb` ou `.rpm`.

## Logs

A gaveta **Logs** registra cada voo e o reproduz.

### Gravação

![A seção Gravação: log de telemetria Sempre, a pasta, Salvar log após cada voo ligado, Apagar logs antigos Nunca e Salvar log em CSV desligado](https://docs.uavmatrix.com/pt/img/mavcraft/settings/logs-recording.webp)

- **Log de telemetria:** **Sempre** grava tudo desde o momento em que você conecta. **Só quando armado** mantém apenas as sessões em que o veículo estava armado.
- **Pasta:** onde os logs são salvos. O ícone de pasta abre a pasta.
- **Salvar log após cada voo:** cria um arquivo por voo.
- **Apagar logs antigos:** remove logs de telemetria mais antigos que isso. Logs baixados do veículo são mantidos.
- **Salvar log em CSV:** também grava um arquivo que você pode abrir em uma planilha.
- **Adicionar marcador:** marca este momento no log. Pressione **B** durante o voo.

### Log do operador

![A seção Log do operador, ainda vazia: comandos, mudanças de modo, gravações de parâmetros e marcadores aparecem aqui](https://docs.uavmatrix.com/pt/img/mavcraft/settings/logs-operator.webp)

Uma lista do que você fez: comandos, mudanças de modo, parâmetros alterados e marcadores, com a hora e a resposta do veículo.

### Arquivos de log

![A seção Logs com o botão Abrir um log para reproduzir](https://docs.uavmatrix.com/pt/img/mavcraft/settings/logs-files.webp)

Seus logs, do mais recente para o mais antigo. **Reproduzir** toca o voo de novo no mapa e no HUD. **Exportar** salva em CSV, em KML para o Google Earth ou em GPX.

## Ajuda

A gaveta **Ajuda** tem o número da versão, links e atalhos de teclado, e ajuda quando algo está errado.

### Diagnóstico

![A seção Diagnóstico: Transferir diagnóstico…, Copiar diagnóstico, Abrir página de problemas, Registo detalhado desligado, e o log do app com um botão Mostrar](https://docs.uavmatrix.com/pt/img/mavcraft/settings/help-diagnostics.webp)

Se algo não funcionar:

1. Ligue o **Registo detalhado**.
2. Faça o problema acontecer de novo.
3. Clique em **Transferir diagnóstico…** e envie o arquivo para o suporte, ou anexe-o a um problema no GitHub.

Chaves, tokens e senhas são removidos do arquivo. Nada é enviado sozinho. Marque **Incluir o log de voo mais recente** somente se quiser compartilhar onde você voou.

Source: https://docs.uavmatrix.com/pt/mavcraft/settings/app/

# Assistente de IA

> Como funciona o assistente de IA opcional do MavCraft GCS: respostas passo a passo com links para a página certa, diagnóstico de problemas de armamento e quedas a partir dos logs de voo, parâmetros, modos de voo e rascunhos de missão, sua própria chave de API e por que ele nunca envia nada ao controlador de voo.

O assistente de IA responde perguntas sobre o MavCraft GCS e o seu veículo, em linguagem simples. Pergunte "como faço para um botão do joystick mudar o modo de voo?", "defina o baud do serial0 para 57600", "por que ele não arma?", "por que ele caiu no último voo?" ou "faça o levantamento do campo no mapa a 60 m". Ele procura a resposta, lê a saúde do veículo e os logs de voo, indica a página certa com um botão, sugere a mudança ou rascunha a missão.

O assistente vem **desligado** por padrão. Você liga, escolhe o provedor de IA e digita a sua própria chave de API. Nada é enviado a um provedor enquanto ele estiver desligado.

> **Ele nunca envia comandos ao controlador de voo**
>
> O assistente só pode ler e sugerir. Uma mudança de parâmetro sugerida vai para a página Params como uma edição não salva, e só chega ao veículo quando **você** pressiona **Gravar** ali, da mesma forma que uma mudança digitada por você. Uma missão rascunhada vai para a visualização Planejar como edições não salvas, e só chega ao veículo quando **você** pressiona **Gravar** ali. O assistente não consegue armar, mudar modos, gravar parâmetros, enviar missões nem qualquer outro comando.

![O painel do assistente de IA sugerindo um novo valor de SERIAL0_BAUD na visualização Voar](https://docs.uavmatrix.com/pt/assets/images/ai-assistant-drawer-ff3f7c36daa9ba36780b28b68bcec4ac.webp)

## Ligar

1. Abra a gaveta **Assistente**: a aba em forma de faísca na borda direita, na parte de baixo da visualização Voar. Enquanto não houver chave salva, ela abre na aba **Configurações**. (**App** › **Assistente de IA** também tem um botão que leva até lá.)

2. Escolha um **Provedor**:

   - **Anthropic** para modelos Claude. Crie uma chave em [console.anthropic.com](https://console.anthropic.com/).
   - **OpenAI** para modelos GPT. Crie uma chave em [platform.openai.com](https://platform.openai.com/api-keys).
   - **Servidor próprio** para qualquer servidor compatível com a OpenAI, como Ollama, LM Studio ou vLLM, no seu computador ou na sua rede.

3. Confira o **Modelo**. O MavCraft preenche um padrão para cada provedor. **Testar conexão** carrega os modelos que a sua chave pode usar, para você escolher outro na lista.

4. Cole a sua **Chave de API** e pressione **Salvar chave**. Salvar uma chave liga o **Assistente**. Um servidor local muitas vezes não precisa de chave: defina você mesmo o **Assistente** como **Ligado**.

5. Para **Servidor próprio**, digite a **URL do servidor**, por exemplo `http://localhost:11434/v1` para o Ollama.

6. Pressione **Testar conexão** para verificar se a chave e a URL funcionam.

Depois que a chave é salva, a gaveta muda para a aba **Chat**, e você pode começar a perguntar. Alterne entre **Chat** e **Configurações** no topo da gaveta a qualquer momento. Pressione **Ctrl+K** (**Cmd+K** no macOS) e digite "assistente" ou "chave de API" para abri-lo de qualquer lugar.

![A aba Configurações da gaveta do Assistente, com a nota de segurança no topo](https://docs.uavmatrix.com/pt/assets/images/ai-assistant-settings-2266a1433a4cf04d5695abb0d529c971.webp)

### Sua chave de API

A chave é sua, e o provedor cobra pelo que você perguntar. O MavCraft guarda a chave no chaveiro do sistema: Windows Credential Manager, Keychain do macOS ou Secret Service do Linux. Se não houver chaveiro disponível, a chave fica salva só até você fechar o MavCraft, e as configurações avisam isso. Pressione **Remover chave** (o **×** ao lado dela) para apagá-la.

A chave é enviada só ao provedor que você escolheu, e só quando você faz uma pergunta.

## Fazer uma pergunta

Digite na caixa na parte de baixo da gaveta e pressione **Enter**. **Shift+Enter** adiciona uma nova linha. Os exemplos abaixo de uma conversa vazia são um bom começo.

Enquanto trabalha, o assistente consulta o MavCraft: todas as páginas, gavetas, medidores e ferramentas do Planejar, e como cada um é usado, os modos de voo do seu veículo, nomes de parâmetros e a documentação deles, portas seriais, mensagens recentes do veículo e onde fica cada configuração. Abaixo de cada resposta, **Consultou** lista o que ele verificou. Pressione **Parar** para cancelar, e **Nova conversa** para começar de novo.

O assistente responde no idioma em que você escreve. Ele conhece os nomes de parâmetros do ArduPilot e do PX4, inclusive os que o ArduPilot 4.7 renomeou, e os parâmetros que o MavCraft conhece nos controladores ACFLY.

### Como faço...?

Pergunte onde algo fica ou como fazer, e a resposta dá o caminho e os passos, por exemplo **Configuração › Rádio › Joystick** com como dar a um botão a ação **Modo**. Um botão sob a resposta, como **Abrir Configuração › Rádio › Joystick**, leva você até lá.

### Modos de voo

Os modos mudam de um piloto automático para outro: o ArduPilot tem **Loiter** e, em aviões, **Cruzeiro**, enquanto o PX4 e o ACFLY têm **Posição**. O assistente lê a lista de modos do seu próprio veículo. Se você pedir um modo que o seu veículo não tem, como Cruzeiro em um multirrotor, ele avisa e indica o modo mais parecido entre os modos dele.

## Mudanças sugeridas

Quando a resposta é uma mudança, o assistente mostra um cartão marcado com **Mudança sugerida · não enviada**:

- o parâmetro, o valor atual e o valor sugerido, com o que cada valor significa
- a unidade, e **Reinicialização necessária** quando o veículo só usa o novo valor depois de reiniciar
- por que ele sugere a mudança
- avisos quando importam: o veículo está armado, o valor é resultado de uma calibração, a porta é a porta USB, ou a mudança desligaria o MAVLink na porta pela qual você está conectado

O MavCraft verifica cada sugestão antes de mostrar o cartão. O parâmetro precisa existir no seu veículo e não pode ser somente leitura, e o valor precisa estar dentro da faixa e ser uma das opções permitidas. Por exemplo, o ArduPilot não tem a taxa de 57000 baud, então o assistente sugere 57600 (gravado como `57`) e explica o motivo.

### Revisar e gravar

Pressione **Revisar em Params** no cartão. O MavCraft abre a página Params filtrada para o parâmetro, com o valor sugerido como uma edição não salva marcada como **do assistente**.

![A página Params com o valor sugerido em edição não salva, marcado como do assistente, e o botão Gravar](https://docs.uavmatrix.com/pt/assets/images/ai-assistant-params-c478de8f8dfcbf8df8f326aaf24f4c80.webp)

Confira o valor e pressione **Gravar** para enviá-lo ao veículo. Pressione o **×** no valor para descartá-lo. Nada é gravado até você pressionar **Gravar**. **Dispensar** no cartão ignora a sugestão.

### Configurações do MavCraft

Alguns pedidos são sobre o próprio MavCraft, não sobre o veículo: "mova os alarmes para o topo da janela", "mostre a altitude em pés", "mapa de satélite", "aumente o texto". O assistente conhece as configurações do MavCraft, os valores atuais e cada opção pelo nome que o app mostra, e as altera para você neste computador:

- As configurações do dia a dia (posição e tamanho do texto dos pop-ups, unidades, tema, idioma, tamanho da interface, mapa, vídeo, padrões de planejamento e assim por diante) mudam na hora. O cartão mostra **Alterado**, com **Desfazer** para voltar atrás e **Mostrar** para abrir a gaveta nessa configuração.
- As configurações que decidem se você vê ou ouve um aviso (alertas falados, tons de aviso, quais pop-ups aparecem, e os níveis de aviso de bateria e de link) esperam por você: o cartão mostra **Aplicar**, e nada muda até você pressionar. **Desfazer** funciona ali também.

Configurações que ele não pode mudar, como chaves de mapa ou endereços de conexão, recebem um botão que abre a gaveta onde a configuração fica e aponta para ela. Nenhuma dessas configurações chega ao veículo.

## Diagnosticar problemas

Pergunte ao assistente o que deu errado, por exemplo:

- "Por que ele não arma?"
- "Por que ele caiu no último voo?"
- "Por que entrou em RTL?"
- "A vibração no meu último voo está alta demais?"
- "Ele fica girando em círculos no Loiter, o que devo verificar?"

Ele responde com base em evidências, não em suposições. Cita os horários, valores e mensagens que encontrou, explica o que significam e sugere o próximo passo com um botão para a página certa. Quando as evidências não bastam, ele diz isso e informa o que você deve verificar.

### O que ele analisa

- **Saúde do veículo:** as mesmas verificações de armamento e sensores da lista de Pré-voo e da barra superior, mais as mensagens PreArm mais recentes, de todos os veículos conectados.
- **Logs de voo:** os logs `.bin` e `.ulg` da página **Logs**, e o log aberto em **Revisão de log**. Ele lê primeiro um resumo do voo (modos, erros, failsafes, eventos, vibração, bateria, GPS, EKF, saídas dos motores e como o voo terminou) e depois examina com mais detalhe o momento que importa, por exemplo os segundos antes de uma queda. Um log de telemetria `.tlog` tem só o que foi enviado pelo link, então ele pode dizer menos.
- **O log do app:** o log recente do próprio MavCraft, para problemas de link, vídeo e conexão.
- **Parâmetros alterados:** os parâmetros diferentes dos padrões, com os valores de calibração separados.
- **Um guia de solução de problemas** para problemas comuns (armamento, bússola, GPS, EKF, vibração, quedas, failsafes, bateria, energia, motores, ajuste, rádio, link, vídeo, missões), com os parâmetros e as páginas que resolvem cada um.

Para que ele leia o log de um voo que ainda está no veículo, baixe o voo antes: abra **Logs**, depois **No veículo**, e baixe o voo. O assistente lê logs somente neste computador.

As posições nos logs (latitude e longitude) nunca são enviadas ao provedor. Ele recebe eventos, erros e leituras, como altura, velocidade, atitude, vibração e bateria.

## Rascunhar uma missão

Peça pontos de passagem ou um levantamento, por exemplo:

- "Faça o levantamento do campo no mapa a 60 m"
- "Adicione 6 pontos de passagem em um círculo de 40 m ao redor da casa"
- "Voe por um corredor ao longo desta estrada, com 50 m de largura"

O assistente não enxerga o mapa. Ele posiciona a missão onde o mapa do Planejar está centralizado (ou ao redor da casa, ou nas coordenadas que você informar), e cria levantamentos com a mesma ferramenta de levantamento da visualização Planejar. O cartão marcado com **Missão rascunhada · não enviada** mostra o número de linhas, a distância, o tempo de voo, a altura e as fotos, e avisa sobre o espaço aéreo que a rota atravessa ou os aeroportos próximos, com a mesma verificação da barra de ferramentas do Planejar.

Pressione **Colocar no Planejar**. As linhas aparecem na visualização Planejar como edições não salvas. Um levantamento continua editável: arraste os cantos dele para o campo real e pressione **Atualizar** no painel do levantamento. Confira a missão e pressione **Gravar** para enviá-la ao veículo.

## O que ele pode ler

Em **O que pode ler**, na aba **Configurações** do assistente, você escolhe o que o MavCraft pode compartilhar com o provedor:

| Item | Padrão | O que é compartilhado |
| --- | --- | --- |
| Tipo de veículo, firmware e parâmetros | Ligado | Nomes, valores e documentação dos parâmetros, portas seriais |
| Configurações do MavCraft GCS | Ligado | Mapa, vídeo, unidades, pop-ups, alertas e outras configurações do app, com os valores atuais e a gaveta onde cada uma fica. Desligado também impede que ele as altere |
| Mensagens do veículo, motivos do PreArm e saúde | Ligado | Mensagens de status recentes e as verificações de armamento e sensores, para que ele explique uma falha do PreArm |
| Logs de voo e o log do app | Ligado | Eventos, erros e leituras dos logs de voo deste computador (nunca posições), e o log recente do MavCraft |
| A missão em edição e a área do mapa | Ligado | Pontos de passagem, casa e centro do mapa, para que ele possa rascunhar missões |
| Telemetria e posição ao vivo | Desligado | Modo, atitude, velocidades, altitude, posição, GPS, bateria e qualidade do link |

O assistente vê só o que estiver marcado. Ele recebe uma cópia dos valores quando você pergunta, não uma conexão ao vivo com o veículo. Suas perguntas e os valores compartilhados vão para o provedor que você escolheu, sob as condições de privacidade desse provedor. Com **Servidor próprio**, nada sai da sua rede.

## Como o MavCraft impede que ele voe com o seu drone

A regra de que o assistente nunca envia nada ao controlador de voo está embutida no MavCraft, e não fica por conta do modelo de IA:

- O assistente tem dois tipos de ferramentas: ferramentas que **leem** uma cópia do estado do MavCraft, e ferramentas que **propõem** uma mudança na forma de um cartão. A única coisa que ele pode alterar sozinho são as configurações do próprio MavCraft neste computador, listadas uma a uma, cada uma com desfazer. Não existe ferramenta que grave um parâmetro, envie uma missão ou mande um comando.
- A parte do MavCraft que fala com o provedor de IA não tem acesso ao link com o veículo.
- Uma sugestão de parâmetro só vira uma edição não salva na página Params quando você pressiona **Revisar em Params**. Gravá-la ainda exige o seu toque em **Gravar**, com as mesmas verificações de qualquer outra mudança de parâmetro. Uma missão rascunhada funciona do mesmo jeito na visualização Planejar.
- Testes automatizados verificam a cada versão que nenhum código do assistente consegue alcançar as partes do MavCraft que enviam dados a um veículo.

Mesmo assim, as respostas da IA podem estar erradas. Leia cada sugestão antes de gravá-la, principalmente para failsafes, portas seriais e valores de calibração, e teste as mudanças no solo.

## Solução de problemas

- **Nenhuma chave salva:** cole a sua chave na aba **Configurações** do assistente e pressione **Salvar chave**.
- **A chave foi recusada:** confira se você copiou a chave inteira e se ela pertence ao provedor escolhido.
- **Modelo não encontrado:** pressione **Testar conexão** e escolha um modelo da lista.
- **Limite de uso atingido ou sem crédito:** espere um pouco, ou verifique a página de cobrança do seu provedor.
- **Ele não encontra o meu log:** baixe o voo do veículo em **Logs** › **No veículo**, ou abra-o em **Revisão de log**, e então pergunte de novo.
- **O servidor próprio não responde:** verifique a URL do servidor, incluindo o `/v1` no final, e se o servidor está rodando e acessível a partir deste computador.

Source: https://docs.uavmatrix.com/pt/mavcraft/ai-assistant/

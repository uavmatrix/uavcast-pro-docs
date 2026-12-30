# Sobreposições do mapa

> Mostre espaço aéreo, aeroportos, radar de chuva, vento e tráfego aéreo no mapa do MavCraft GCS, obtenha sua chave openAIP gratuita e escolha rótulos, linhas de direção e padrões de planejamento.

Estas seções da aba **Mapa** escolhem o que é desenhado sobre o mapa. Para o próprio mapa, veja [Mapa](https://docs.uavmatrix.com/pt/mavcraft/settings/map/).

## Espaço aéreo e aeroportos

![A seção Espaço aéreo e aeroportos: Espaço aéreo ligado, os tipos Proibido, Restrito, Perigo, Controlado e Outro, ocultar acima de 1500 m, preenchimento, verificação da missão e um campo para a chave do openAIP](https://docs.uavmatrix.com/pt/img/mavcraft/settings/map-airspace.webp)

O espaço aéreo precisa de uma chave gratuita do openAIP:

1. Crie uma conta em [openaip.net](https://www.openaip.net/) e entre.
2. Abra o seu perfil e vá em **API clients**.
3. Crie um cliente e copie a sua **API key**.
4. Cole-a em **Chave do openAIP** e clique em **Salvar**.

Depois, escolha quais tipos mostrar, e oculte o espaço aéreo que começa muito acima de você com **Ocultar acima de**. **Verificação da missão** avisa no Planejar quando a rota cruza o espaço aéreo ou passa perto de um aeroporto.

- **Buscar conforme o mapa se move** carrega o espaço aéreo dos países visíveis e o mantém para voar offline.
- **Arquivos OpenAir** importa um arquivo da sua autoridade ou clube. Não precisa de chave.
- **Aeroportos**, **Heliportos** e **Anel ao redor dos aeroportos** não precisam de chave. Clique em **Atualizar** uma vez para baixar a lista de aeroportos.

> **aviso**
>
> Isto serve apenas para planejamento. Sempre consulte os mapas oficiais e os NOTAMs antes de voar.

## Clima

![A primeira parte da seção Clima: radar de chuva com fonte, opacidade e animação, e vento com altura, estilo, densidade, barra de tempo e previsão](https://docs.uavmatrix.com/pt/img/mavcraft/settings/map-weather-radar.webp)

- **Mostrar radar de chuva:** a chuva das últimas duas horas, em movimento. **Fonte do radar** também pode ser NEXRAD, para os EUA, ou o seu próprio endereço.
- **Mostrar vento:** o vento como linhas ou setas em movimento. **Altura: Auto** segue o seu veículo.
- **Barra de tempo no mapa:** controles deslizantes de tempo e altura, bem no mapa.
- **Previsão:** vento até 12 horas à frente.

![A segunda parte da seção Clima: o local de decolagem para o briefing, Abrir briefing, Adicionar medidor de clima, e Meus limites para vento, rajada, chuva, trovoada, temperatura e índice Kp](https://docs.uavmatrix.com/pt/img/mavcraft/settings/map-weather-limits.webp)

**Abrir briefing** mostra o clima no seu local de decolagem hora a hora e diz **Go**, **Atenção** ou **No-go**, comparando com **Meus limites**. Defina os limites pelo manual do seu drone.

Os mapas de vento são gratuitos para uso não comercial. Quem usa comercialmente adiciona a própria chave do [Open-Meteo](https://open-meteo.com/en/pricing) na parte de baixo da seção.

## Camadas do plugin

Plugins podem adicionar as próprias camadas de mapa, como NOTAMs ou tráfego de navios. Elas aparecem aqui, cada uma com um interruptor, depois que você instala um plugin. Veja [Plugins](https://docs.uavmatrix.com/pt/mavcraft/plugins/).

## Faixa de telemetria

![A seção Faixa de telemetria: Mostrar na visualização Voar ligado, tamanho do texto Normal, e uma caixa de seleção para cada valor](https://docs.uavmatrix.com/pt/img/mavcraft/settings/map-tele-strip.webp)

Um pequeno cartão na tela Voar com os números mais importantes. Escolha o tamanho do texto e marque os valores que quiser.

## Linhas de direção

![A seção Linhas de direção: interruptores para as linhas de proa, navegação, ponto de passagem, rumo e curva, com suas cores, comprimento da linha, seta do vento, detalhes ao passar o mouse, ícone do veículo e tamanho do ícone](https://docs.uavmatrix.com/pt/img/mavcraft/settings/map-lines.webp)

Linhas coloridas mostram para onde o veículo aponta e para onde ele está indo. **Legenda no mapa** coloca os nomes das linhas no mapa.

Esta seção também tem a **Seta do vento**, os obstáculos dos sensores de **proximidade**, os detalhes que você vê ao passar o cursor sobre um veículo, e o tamanho e o visual do ícone do veículo.

| Linha | Cor | Mostra |
| --- | --- | --- |
| Proa | Vermelho | Para onde o nariz aponta |
| Navegação | Verde | O rumo que o piloto automático quer |
| Ponto de passagem | Laranja | A direção do ponto de passagem atual |
| Rumo | Preto | Para onde o veículo realmente se move |
| Curva | Ciano | A curva que ele está fazendo agora |

## Etiquetas de veículos

![A seção Etiquetas de veículos: Mostrar definido como Frota, com Nome, Modo, Altitude e Bateria % escolhidos](https://docs.uavmatrix.com/pt/img/mavcraft/settings/map-vehicle-label.webp)

Uma etiqueta acima de cada veículo. **Frota** mostra etiquetas quando há mais de um veículo. Clique nos valores que você quer na etiqueta. Valores dos seus próprios scripts Lua também aparecem aqui:

```lua
gcs:send_named_float("TANK", 7.5)
```

## Tráfego ADS-B

![A seção Tráfego ADS-B: Mostrar tráfego ligado, Mostrar tráfego de demonstração, indicativo e altitude, e fonte de tráfego Só o veículo](https://docs.uavmatrix.com/pt/img/mavcraft/settings/map-adsb.webp)

Mostra aeronaves tripuladas perto de você. **Fonte de tráfego** é de onde elas vêm:

- **Só o veículo:** um receptor ADS-B no drone.
- **Receptor local (SBS):** dump1090, readsb ou PiAware na sua rede. Digite o endereço e a porta dele, geralmente `30003`.
- **Internet:** gratuito, mas com alguns segundos de atraso e falhas. Nunca use para evitar uma colisão.

**Mostrar tráfego de demonstração** mostra aeronaves fictícias, para você ver como é.

### Planadores e avisos de proximidade

![Planadores (OGN) com Mostrar planadores e parapentes desligado, e as distâncias do aviso de proximidade: alerta dentro de 1000 m e 150 m na vertical, aviso dentro de 3000 m e 300 m na vertical](https://docs.uavmatrix.com/pt/img/mavcraft/settings/map-ogn.webp)

- **Mostrar planadores e parapentes:** adiciona rastreadores FLARM, FANET e OGN da Open Glider Network, pela internet.
- **Alerta dentro de** e **Aviso dentro de:** a que distância uma aeronave precisa estar, na lateral e na altura, para você ser avisado. Você também recebe um alerta quando o rumo dela a levar a essa distância em 30 segundos.

## Planejamento

![A seção Planejamento: altitude padrão 30 m, altitude de decolagem 10 m, referencial de altitude Relativa, verificar altura desligado, tipo de ponto de passagem Reto, Manter, raio de aceitação e velocidade de cruzeiro](https://docs.uavmatrix.com/pt/img/mavcraft/settings/map-planning.webp)

Os valores iniciais dos novos pontos de passagem no [Planejar](https://docs.uavmatrix.com/pt/mavcraft/plan/). Os pontos de passagem que você já tem não mudam.

- **Referencial de altitude:** de onde a altura é medida: a casa, o nível do mar ou o solo abaixo.
- **Verificar altura:** mantém os novos pontos de passagem na mesma altura acima do solo, também em morros.
- **Tipo de ponto de passagem:** **Reto** vai de ponto a ponto. **Spline** voa uma curva suave (ArduCopter e Rover).
- **Raio de aceitação:** 0 usa a configuração do próprio veículo.
- **Velocidade de cruzeiro (para tempos):** usada só para calcular o tempo de voo.

## Informações do cursor

![A seção Informações do cursor: Caixa de informações do cursor ligada, posição Cursor e coordenadas Decimal](https://docs.uavmatrix.com/pt/img/mavcraft/settings/map-cursor-info.webp)

Uma pequena caixa no mapa do Planejar com a posição e a altura do solo sob o mouse, e a distância até o último ponto de passagem e até a casa. Ela pode seguir o mouse ou ficar em um canto. As **Coordenadas** podem ser decimais, em graus, minutos e segundos, ou MGRS.

Source: https://docs.uavmatrix.com/pt/mavcraft/settings/map-overlays/

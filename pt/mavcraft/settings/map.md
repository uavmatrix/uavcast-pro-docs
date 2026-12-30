# Mapa

> Escolha um provedor de mapa no MavCraft GCS, ative o terreno 3D e a visão sintética, baixe mapas para voar sem internet e adicione chaves da Mapbox, Esri, MapTiler ou Google.

A aba **Mapa** na borda direita define qual mapa você vê. Para o que é desenhado sobre ele, veja [Sobreposições do mapa](https://docs.uavmatrix.com/pt/mavcraft/settings/map-overlays/). Todas as configurações valem para todos os mapas: Voar, Planejar, 3D e mapas em sua própria janela.

## Provedor de mapa

![A seção Mapa: provedor OpenStreetMap, tipo Rua, mapa escuro desligado, elevação Terrain Tiles e terreno para o veículo ligado](https://docs.uavmatrix.com/pt/img/mavcraft/settings/map-base.webp)

- **Provedor:** o OpenStreetMap funciona logo de início. Alguns outros precisam de uma chave. Veja [Chaves de API](https://docs.uavmatrix.com/pt/mavcraft/settings/map/#api-keys).
- **Tipo:** rua, satélite, híbrido ou terreno, dependendo do provedor.
- **Mapa escuro:** mais confortável para os olhos à noite.
- **Elevação:** de onde vêm as alturas do terreno. Elas são usadas para a altura sob o cursor, para o perfil do terreno no Planejar e para a visão 3D.
- **Terreno para o veículo:** envia as alturas do terreno ao veículo quando ele as pede, então o acompanhamento de terreno funciona sem arquivos de terreno no cartão SD dele.

| Provedor | Cobertura | Precisa de chave | Baixar para uso offline |
| --- | --- | --- | --- |
| OpenStreetMap, OpenTopoMap | Mundo | Não | Não |
| Kartverket | Noruega | Não | Sim |
| USGS National Map | Estados Unidos | Não | Sim |
| Esri, Mapbox, MapTiler | Mundo | Sim | Não, mas os tiles que você já viu ficam em cache |
| VWorld | Coreia do Sul | Sim | Não |
| Servidor de tiles personalizado | Sua escolha | Depende do servidor | Se o seu servidor permitir |

## Visão 3D

![A seção Visão 3D: terreno do AWS Terrain Tiles, exagero, edifícios Nenhum, OSM buildings ou Google Photorealistic 3D, e campos para um token do Cesium ion e uma chave do Google Maps Platform](https://docs.uavmatrix.com/pt/img/mavcraft/settings/map-3d.webp)

Alterne entre 2D e 3D com o botão na barra superior. A visão 3D é gratuita. Seu mapa é colocado sobre o terreno.

- **Terreno:** o AWS Terrain Tiles não precisa de chave e funciona offline nas áreas que você baixou.
- **Exagero:** deixa as colinas mais altas, para o terreno ficar mais fácil de ler. Os números continuam verdadeiros.
- **Edifícios e superfície 3D:** prédios simples precisam de um token gratuito do Cesium ion. O Google Photorealistic 3D precisa da sua própria chave do Google Maps Platform, e o Google cobra pelo uso.
- **Meu orçamento mensal de sessões do Google:** o MavCraft avisa quando você usou 80 % dele.

As chaves ficam guardadas no chaveiro deste computador.

Para obter um token do Cesium ion, crie uma conta em [ion.cesium.com](https://ion.cesium.com/), abra **Access Tokens** e copie o token padrão.

## Visão sintética

![A seção Visão sintética: Terreno atrás do HUD ligado, Mostrar visão do terreno, campo de visão Igual ao HUD, inclinação da câmera Fixa, trajeto da missão e outros veículos ligados](https://docs.uavmatrix.com/pt/img/mavcraft/settings/map-synth.webp)

Mostra o terreno à frente como visto a partir do veículo.

- **Terreno atrás do HUD:** usado quando não há vídeo sob o HUD.
- **Mostrar visão do terreno:** abre o terreno como se fosse uma câmera.
- **Campo de visão** e **Inclinação da câmera:** configure-os como a sua câmera real, para que as duas imagens coincidam.
- **Trajeto da missão** e **Outros veículos e tráfego:** desenha-os na imagem do terreno.

A visão sintética é uma ajuda, não um sensor. Ela não mostra árvores, guindastes ou linhas de energia.

## Mapas offline

![A seção Mapas offline: cache de navegação, Sombrear áreas sem cache Offline, e os botões Adicionar área, Importar e Exportar](https://docs.uavmatrix.com/pt/img/mavcraft/settings/map-offline.webp)

Baixe uma área em casa e depois voe sem internet.

1. Escolha um provedor que permita download, como o Kartverket, o USGS ou o seu próprio servidor de tiles.
2. Clique em **Adicionar área** e desenhe a área no mapa.
3. Defina os **Níveis de zoom**. Um número maior dá mais detalhe e um download maior. Clique em **Baixar**.

**Sombrear áreas sem cache** desenha um padrão sobre as partes do mapa que ficarão em branco sem internet. **Importar** abre um arquivo MBTiles ou um pacote de tiles de outro computador. **Exportar** salva um deles.

## Chaves de API

![A seção Chaves de API com campos vazios para Mapbox, Esri, MapTiler e VWorld](https://docs.uavmatrix.com/pt/img/mavcraft/settings/map-tokens.webp)

Cole a chave do provedor que você quer usar e escolha-o em **Provedor**. As chaves ficam neste computador.

- **Mapbox:** [account.mapbox.com](https://account.mapbox.com/) › **Tokens**. Use o token público que começa com `pk.`
- **Esri:** uma chave de API do [ArcGIS Location Platform](https://location.arcgis.com/).
- **MapTiler:** [cloud.maptiler.com](https://cloud.maptiler.com/) › **API keys**.
- **VWorld:** [vworld.kr](https://www.vworld.kr/).

## Estilo do Mapbox

![A seção Estilo do Mapbox com os campos Conta e Estilo](https://docs.uavmatrix.com/pt/img/mavcraft/settings/map-mapbox.webp)

Use um mapa que você criou no Mapbox Studio. No Studio, abra o menu **Share** do estilo e veja a URL do estilo. Ela tem os dois valores:

```text
mapbox://styles/<account>/<style>
```

Depois, escolha Mapbox como provedor e **Personalizado** como tipo.

## Servidor de tiles personalizado

![A seção Servidor de tiles personalizado com um campo de URL, um campo de atribuição e um botão Usar tiles personalizados](https://docs.uavmatrix.com/pt/img/mavcraft/settings/map-custom.webp)

Digite o endereço do seu próprio servidor de tiles e clique em **Usar tiles personalizados**.

- `{z}`, `{x}` e `{y}` são o nível de zoom, a coluna e a linha.
- `{-y}` é para servidores que contam as linhas de baixo para cima (TMS).
- `{s}` é para servidores com os subdomínios a, b e c.

```text
https://tiles.example.com/{z}/{x}/{y}.png
http://192.168.1.10:8080/styles/basic/{z}/{x}/{y}.png
https://{s}.tiles.example.com/{z}/{x}/{-y}.png
```

## Cache de tiles

![A seção Cache de tiles: Cache máximo em disco 1024 MB e Cache máximo na memória 128 MB](https://docs.uavmatrix.com/pt/img/mavcraft/settings/map-cache.webp)

Quanto espaço os tiles do mapa podem usar enquanto você navega. As áreas offline que você baixou não contam e nunca são removidas por este limite.

Source: https://docs.uavmatrix.com/pt/mavcraft/settings/map/

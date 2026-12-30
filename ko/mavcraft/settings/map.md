# 지도

> MavCraft GCS에서 지도 제공자를 고르고, 3D 지형과 합성 비전을 켜고, 비행 시 오프라인에서 쓸 지도를 내려받고, Mapbox, Esri, MapTiler 또는 Google 키를 추가하는 방법입니다.

오른쪽 가장자리의 **지도** 탭은 보이는 지도를 정합니다. 지도 위에 그려지는 내용은 [지도 오버레이](https://docs.uavmatrix.com/ko/mavcraft/settings/map-overlays/)를 보세요. 모든 설정은 모든 지도에 적용됩니다. 비행, 계획, 3D, 별도 창의 지도가 모두 해당합니다.

## 지도 제공자

![지도 섹션: 제공자 OpenStreetMap, 유형 Street, 어두운 지도 꺼짐, 고도 데이터 Terrain Tiles, 기체용 지형 켜짐](https://docs.uavmatrix.com/ko/img/mavcraft/settings/map-base.webp)

- **제공자:** OpenStreetMap은 바로 사용할 수 있습니다. 다른 일부는 키가 필요합니다. [API 키](https://docs.uavmatrix.com/ko/mavcraft/settings/map/#api-keys)를 보세요.
- **유형:** 제공자에 따라 일반 지도, 위성, 하이브리드 또는 지형 중 하나입니다.
- **어두운 지도:** 밤에 눈이 덜 피곤합니다.
- **고도 데이터:** 지면 높이가 어디에서 오는지 정합니다. 커서 아래의 높이, 계획의 지형 단면, 3D 보기에 사용됩니다.
- **기체용 지형:** 기체가 요청할 때 지면 높이를 보내므로, SD 카드에 지형 파일이 없어도 지형 추종이 작동합니다.

| 제공자 | 지역 | 키 필요 | 오프라인 사용을 위한 내려받기 |
| --- | --- | --- | --- |
| OpenStreetMap, OpenTopoMap | 전 세계 | 아니요 | 아니요 |
| Kartverket | 노르웨이 | 아니요 | 예 |
| USGS National Map | 미국 | 아니요 | 예 |
| Esri, Mapbox, MapTiler | 전 세계 | 예 | 아니요, 다만 이미 본 타일은 캐시에 남습니다 |
| VWorld | 대한민국 | 예 | 아니요 |
| 사용자 지정 타일 서버 | 사용자가 선택 | 서버에 따라 다름 | 서버가 허용하면 가능 |

## 3D 보기

![3D 보기 섹션: AWS Terrain Tiles 지형, 과장, 건물 없음 또는 OSM 건물 또는 Google Photorealistic 3D 선택, Cesium ion 토큰과 Google Maps Platform 키 입력란](https://docs.uavmatrix.com/ko/img/mavcraft/settings/map-3d.webp)

상단 바의 버튼으로 2D와 3D를 전환하세요. 3D 보기는 무료입니다. 지도는 지면 위에 깔립니다.

- **지형:** AWS Terrain Tiles는 키가 필요 없으며, 내려받은 지역에서는 오프라인으로도 작동합니다.
- **과장:** 언덕을 더 높게 그려서 지면을 쉽게 읽을 수 있게 합니다. 실제 숫자는 그대로입니다.
- **건물과 3D 표면:** 간단한 건물은 무료 Cesium ion 토큰이 필요합니다. Google Photorealistic 3D는 본인의 Google Maps Platform 키가 필요하며, 사용량에 대해 Google이 요금을 청구합니다.
- **나의 월간 Google 세션 예산:** 이 예산의 80 %를 사용하면 MavCraft가 경고합니다.

키는 이 컴퓨터의 키체인에 보관됩니다.

Cesium ion 토큰을 받으려면 [ion.cesium.com](https://ion.cesium.com/)에서 계정을 만들고, **Access Tokens**를 연 다음 기본 토큰을 복사하세요.

## 합성 비전

![합성 비전 섹션: HUD 뒤의 지형 켜짐, 지형 보기 표시, 화각은 HUD에 맞춤, 카메라 기울기 고정, 임무 경로와 다른 기체 켜짐](https://docs.uavmatrix.com/ko/img/mavcraft/settings/map-synth.webp)

기체에서 본 것처럼 앞쪽 지형을 보여 줍니다.

- **HUD 뒤의 지형:** HUD 아래에 영상이 없을 때 사용합니다.
- **지형 보기 표시:** 지형을 카메라처럼 보여 줍니다.
- **화각**과 **카메라 기울기:** 실제 카메라에 맞춰 설정하면 두 화면이 맞습니다.
- **임무 경로**와 **다른 기체 및 교통:** 지형 화면에 그립니다.

합성 비전은 도움일 뿐 센서가 아닙니다. 나무, 크레인, 송전선은 보여 주지 않습니다.

## 오프라인 지도

![오프라인 지도 섹션: 탐색 캐시, 저장되지 않은 영역 음영 처리 오프라인, 그리고 지역 추가, 가져오기, 내보내기 버튼](https://docs.uavmatrix.com/ko/img/mavcraft/settings/map-offline.webp)

집에서 지역을 내려받은 뒤 인터넷 없이 비행하세요.

1. 내려받기를 허용하는 제공자를 고르세요. 예: Kartverket, USGS 또는 직접 운영하는 타일 서버.
2. **지역 추가**를 누르고 지도에서 영역을 그리세요.
3. **줌 레벨**을 정하세요. 숫자가 클수록 자세하지만 내려받는 양이 커집니다. **다운로드**를 누르세요.

**저장되지 않은 영역 음영 처리**는 인터넷이 없으면 비어 보일 지도 부분에 무늬를 그립니다. **가져오기**로 MBTiles 파일이나 다른 컴퓨터의 타일 팩을 불러옵니다. **내보내기**는 하나를 저장합니다.

## API 키

![API 키 섹션: Mapbox, Esri, MapTiler, VWorld 입력란이 비어 있음](https://docs.uavmatrix.com/ko/img/mavcraft/settings/map-tokens.webp)

사용할 제공자의 키를 붙여 넣은 다음, **제공자** 아래에서 그 제공자를 고르세요. 키는 이 컴퓨터에만 보관됩니다.

- **Mapbox:** [account.mapbox.com](https://account.mapbox.com/) › **Tokens**. `pk.`로 시작하는 공개 토큰을 사용하세요.
- **Esri:** [ArcGIS Location Platform](https://location.arcgis.com/)에서 받은 API 키.
- **MapTiler:** [cloud.maptiler.com](https://cloud.maptiler.com/) › **API 키**.
- **VWorld:** [vworld.kr](https://www.vworld.kr/).

## Mapbox 스타일

![Mapbox 스타일 섹션: 계정과 스타일 입력란](https://docs.uavmatrix.com/ko/img/mavcraft/settings/map-mapbox.webp)

Mapbox Studio에서 만든 지도를 사용하세요. Studio에서 스타일의 **Share** 메뉴를 열고 스타일 URL을 보세요. 여기에 두 값이 모두 있습니다:

```text
mapbox://styles/<account>/<style>
```

그다음 제공자는 Mapbox로, 유형은 **사용자 지정**으로 고르세요.

## 사용자 지정 타일 서버

![사용자 지정 타일 서버 섹션: URL 입력란, 출처 표시 입력란, 사용자 지정 타일 사용 버튼](https://docs.uavmatrix.com/ko/img/mavcraft/settings/map-custom.webp)

직접 운영하는 타일 서버의 주소를 입력하고 **사용자 지정 타일 사용**을 누르세요.

- `{z}`, `{x}`, `{y}`는 줌 레벨, 열, 행입니다.
- `{-y}`는 행을 아래에서부터 세는 서버(TMS)용입니다.
- `{s}`는 하위 도메인 a, b, c를 쓰는 서버용입니다.

```text
https://tiles.example.com/{z}/{x}/{y}.png
http://192.168.1.10:8080/styles/basic/{z}/{x}/{y}.png
https://{s}.tiles.example.com/{z}/{x}/{-y}.png
```

## 타일 캐시

![타일 캐시 섹션: 최대 디스크 캐시 1024 MB, 최대 메모리 캐시 128 MB](https://docs.uavmatrix.com/ko/img/mavcraft/settings/map-cache.webp)

지도를 보는 동안 지도 타일이 사용할 수 있는 공간입니다. 내려받은 오프라인 지역은 여기에 포함되지 않으며, 이 제한으로 절대 지워지지 않습니다.

Source: https://docs.uavmatrix.com/ko/mavcraft/settings/map/

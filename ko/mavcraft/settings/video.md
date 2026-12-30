# 영상

> MavCraft GCS에서 드론 영상 설정하기: 카메라를 찾거나 RTSP, UDP, MJPEG 주소를 입력하고, 영상 위에 HUD를 얹고, 디코더를 고르며, 디스크에 녹화합니다.

오른쪽 가장자리의 **영상** 탭은 영상이 어디서 오는지, 그리고 영상을 어떻게 표시하고 녹화할지 정합니다. 시청자에게 영상을 보내려면 [라이브 시작](https://docs.uavmatrix.com/ko/mavcraft/settings/go-live/)과 [HUD 출력](https://docs.uavmatrix.com/ko/mavcraft/settings/hud-output/)을 보세요.

## 소스

![소스 섹션: 주소 입력란에 udp://0.0.0.0:5600, 표시 및 정지 버튼, 상태: 영상 꺼짐](https://docs.uavmatrix.com/ko/img/mavcraft/settings/video-source.webp)

스트림의 주소를 입력하거나 붙여 넣고 **표시**를 누르세요. **상태**에서 지금 무슨 일이 일어나는지 알 수 있습니다.

주소를 모르면 다음 섹션의 **영상 소스 찾기**를 사용하세요.

```text
udp://0.0.0.0:5600                        H.264 또는 H.265를 RTP로, 이 컴퓨터의 5600번 포트로 전송
udp://239.255.0.1:5600                    같은 내용을 멀티캐스트 그룹에서 전송
rtsp://192.168.1.20:8554/main             RTSP 카메라 또는 서버
rtsp://user:password@192.168.1.20/stream  로그인이 필요한 RTSP 카메라
http://192.168.1.20:8080/video            웹 페이지의 MJPEG
```

UAVcast-Pro가 설치된 드론은 [직접 링크](https://docs.uavmatrix.com/ko/mavcraft/connections/#connect-to-a-uavcast-drone-4g5g)로 연결하면 주소가 필요 없습니다. 영상이 스스로 시작됩니다.

## 소스 목록

![소스 목록 섹션: 아직 영상을 찾지 못함, 영상 소스 찾기 버튼, USB 캡처 장치 버튼, 영상 자동 시작 켜짐](https://docs.uavmatrix.com/ko/img/mavcraft/settings/video-sources.webp)

- **영상 소스 찾기**는 네트워크에서 스트림을 찾아 목록으로 보여 줍니다. 하나를 눌러 표시하거나, 다른 스트림으로 추가하세요.
- **USB 캡처 장치**는 이 컴퓨터의 웹캠과 HDMI 캡처 스틱을 보여 줍니다. 예를 들어 아날로그 또는 디지털 고글 수신기 같은 것입니다.
- **영상 자동 시작**은 찾은 첫 번째 스트림을 표시합니다. UDP 5600에서 5602까지, 기체의 RTSP, 또는 기체 카메라가 알려 준 스트림입니다.

## 표시

![표시 섹션: HUD 오버레이 전체, 활성 기체 따라가기 켜짐, 동시 스트림 최대 수 6, 주 화면 지도, 화면 비율 자동, 영상 소리 볼륨](https://docs.uavmatrix.com/ko/img/mavcraft/settings/video-display.webp)

- **HUD 오버레이:** 영상 위의 계기. **전체**, **최소**, **끔** 중에서 고르세요.
- **활성 기체 따라가기:** 다른 기체로 바꾸면 영상도 그 기체의 카메라로 전환됩니다.
- **동시 스트림 최대 수:** 영상 카드를 몇 개까지 함께 재생할 수 있는지 정합니다. 느린 컴퓨터에서는 낮추세요.
- **주 화면:** 메인 화면을 지도가 채울지 영상이 채울지 정합니다. 작은 화면을 두 번 누르면 서로 바뀝니다.
- **화면 비율:** 영상이 늘어나 보이지 않는 한 **자동**으로 두세요.
- **영상 소리 볼륨:** 각 영상의 스피커 버튼을 눌러 그 영상의 소리를 켭니다.

## 디코딩

![디코딩 섹션: 영상 디코더 자동, 저지연 모드 켜짐](https://docs.uavmatrix.com/ko/img/mavcraft/settings/video-decoding.webp)

- **영상 디코더:** **자동**은 가능하면 그래픽 카드를, 그렇지 않으면 소프트웨어를 사용합니다. 화면이 깨지거나 멈출 때만 다른 것을 고르세요.
- **저지연 모드:** 늦은 프레임을 건너뛰어 지연을 가장 짧게 합니다. 지연이 조금 늘어나는 대신 화면이 더 부드러워지길 원하면, 예를 들어 보기만 하거나 녹화만 할 때는 끄세요.

## 로컬 영상 저장소

![로컬 영상 저장소 섹션: 녹화 파일 형식 MP4, 저장된 녹화 자동 삭제 꺼짐, 최대 저장 용량 20 GB](https://docs.uavmatrix.com/ko/img/mavcraft/settings/video-storage.webp)

- **녹화 파일 형식:** MP4는 어디서나 재생되며 비행 로그와 함께 다시 재생할 수 있습니다. MKV는 앱이나 컴퓨터가 도중에 멈춰도 녹화된 내용을 남깁니다. H.265 스트림은 항상 MKV로 저장됩니다.
- **저장된 녹화 자동 삭제:** 켜면, 새 녹화가 시작될 때 폴더가 **최대 저장 용량**보다 크면 가장 오래된 녹화부터 지웁니다.

녹화는 영상의 오른쪽 클릭 메뉴에서 시작하세요.

영상은 시작하기 전까지 꺼져 있습니다. [데모](https://docs.uavmatrix.com/ko/mavcraft/connections/#demo)는 시뮬레이션 카메라를 보여 줍니다.

Source: https://docs.uavmatrix.com/ko/mavcraft/settings/video/

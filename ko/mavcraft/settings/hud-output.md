# HUD 출력

> MavCraft GCS의 HUD 출력으로 HUD가 있는 영상을 RTSP 또는 RTP/UDP로 공유하거나 녹화합니다. OBS, VLC, ffplay, QGroundControl용 복사·붙여 넣기 예제를 제공합니다.

**HUD 출력**은 HUD가 있는 영상을 이 컴퓨터나 네트워크의 다른 프로그램으로 보내며, 녹화도 할 수 있습니다. 인터넷의 YouTube나 다른 서비스로 스트리밍하려면 대신 [라이브 시작](https://docs.uavmatrix.com/ko/mavcraft/settings/go-live/)을 사용하세요.

오른쪽 가장자리의 **영상** 탭을 열고 **HUD 출력** 섹션을 여세요.

## 시작하기

![HUD 출력 섹션: 보내기 영상 + HUD, RTSP 서버 켜짐, 포트 8554, 시청 가능 대상 이 컴퓨터, 링크 rtsp://127.0.0.1:8554/hud와 복사 버튼, RTP/UDP 꺼짐, 녹화 꺼짐, 크기, 프레임 속도, 비트레이트, HUD 스타일, HUD 출력 시작 버튼](https://docs.uavmatrix.com/ko/img/mavcraft/settings/video-hud-out.webp)

1. **보내기**에서 무엇을 보낼지 고르세요: **영상 + HUD**, **HUD만** 또는 **영상만**.

2. 하나 이상의 출력 방법을 켜세요:

   - **RTSP 서버:** 다른 프로그램이 링크를 엽니다. 가장 쉬운 방법입니다.
   - **RTP/UDP:** MavCraft가 한 주소와 포트로 영상을 보냅니다.
   - **녹화:** 내 비디오 폴더에 파일을 저장합니다.

3. **HUD 출력 시작**을 누르세요.

4. 옆의 버튼으로 링크를 복사해 다른 프로그램에 붙여 넣으세요.

> **시청 가능 대상**
>
> **이 컴퓨터**를 선택하면 링크는 이 컴퓨터의 프로그램에만 공개됩니다. **다른 컴퓨터**를 선택하면 이 컴퓨터의 네트워크 주소가 포함된 링크도 표시됩니다. 스트림에는 비밀번호가 없으므로, 이 컴퓨터에 접근할 수 있는 누구든 시청할 수 있습니다.

## 다른 프로그램에서 열기

**OBS Studio**

1. **소스**에서 **+**를 누르고 **미디어 소스**를 고르세요.
2. **로컬 파일**을 해제하세요.
3. **입력**에 링크를 붙여 넣으세요.

```text
rtsp://127.0.0.1:8554/hud
```

**VLC**

**Media › Open Network Stream**을 고르고 링크를 붙여 넣거나, 터미널에서 짧은 버퍼 설정으로 VLC를 실행하세요:

```bash
vlc --network-caching=200 rtsp://127.0.0.1:8554/hud
```

**ffplay**

```bash
ffplay -fflags nobuffer -flags low_delay -rtsp_transport tcp rtsp://127.0.0.1:8554/hud
```

**QGroundControl**

MavCraft에서 **RTP/UDP**를 켜고, **전송 대상**을 다른 컴퓨터의 주소와 포트 5600으로 설정하세요. 예: `192.168.1.30:5600`. QGroundControl에서 **Application Settings › Video**를 열고, **Source**를 **UDP h.264 Video Stream**으로 설정한 뒤 포트 5600을 사용하세요.

다른 컴퓨터에서는 `127.0.0.1` 대신, **다른 컴퓨터**를 고른 상태에서 출력을 시작한 뒤 MavCraft가 보여 주는 주소를 넣으세요.

## RTP/UDP 세부 사항

스트림은 RTP 위의 H.264이며 페이로드 타입은 96입니다. VLC는 주소만으로는 열 수 없습니다. MavCraft가 전송하는 동안 **VLC용 SDP 복사**를 누르고, 텍스트를 `hud.sdp`로 저장한 뒤 VLC에서 그 파일을 여세요.

수신 측용 GStreamer 예제:

```bash
gst-launch-1.0 udpsrc port=5700 caps="application/x-rtp,media=video,encoding-name=H264,payload=96" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

## 알아두면 좋은 점

- **영상만**은 카메라 스트림을 다시 인코딩하지 않고 전달합니다. 주 화면에 RTSP 또는 RTP/UDP 스트림이 있어야 합니다.
- HUD 출력과 [라이브 시작](https://docs.uavmatrix.com/ko/mavcraft/settings/go-live/)은 동시에 실행할 수 있습니다.
- 메인 영상의 **OUT** 배지는 출력이 켜져 있음을 보여 줍니다.
- 녹화는 [영상 › 로컬 영상 저장소](https://docs.uavmatrix.com/ko/mavcraft/settings/video/#storage)에 있는 형식과 용량 제한을 따릅니다.

Source: https://docs.uavmatrix.com/ko/mavcraft/settings/hud-output/

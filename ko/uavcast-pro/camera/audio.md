# 오디오

> USB 마이크나 웹캠 내장 마이크의 소리를 UAVcast-Pro 실시간 미리보기에 추가하고, Video Port + 2에서 RTP로 Opus 또는 AAC 형식을 사용해 지상국에 보내는 방법을 알아봅니다.

UAVcast-Pro는 USB 마이크나 USB 카메라 내장 마이크의 소리를 추가할 수 있습니다. 오디오는 Opus 또는 AAC로 인코딩되므로 CPU와 대역폭을 적게 씁니다. 소리는 실시간 미리보기에서 항상 재생되며, 지상국에 별도의 RTP 스트림으로 보낼 수도 있습니다. **카메라 → 카메라 설정**의 **오디오** 카드에서 설정하세요.

## 오디오 켜기

1. USB 마이크를 꽂거나, 내장 마이크가 있는 웹캠을 연결하세요.
2. **카메라 → 카메라 설정**에서 **오디오**를 켜세요.
3. **오디오 장치**는 **자동 (있으면 카메라 마이크)** 상태로 두거나 장치를 고르세요. 마이크 없이 경로를 점검하려면 **테스트 톤 (마이크 필요 없음)** 옵션을 사용하세요.
4. 표시등을 확인하세요. 레벨 미터가 움직이면서 **오디오 실시간**이 보이면 소리가 잡히고 있는 것입니다.
5. **실시간 미리보기**에서 플레이어의 음소거를 해제하세요. 브라우저는 미리보기를 음소거 상태로 시작합니다.

![카메라 페이지의 오디오 카드. 오디오 스위치가 꺼져 있고 상태는 오디오 꺼짐](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--audio.webp)

*카메라 → 오디오, 꺼진 상태. 켜면 마이크와 비트레이트를 고를 수 있습니다.*

마이크에 문제가 생겨도 영상은 끊기지 않습니다. 대신 표시등에 **오디오 오류**와 그 이유가 나타납니다.

## 지상국으로 오디오 보내기

**오디오를 지상국으로 전송**을 켜세요. 그러면 UAVcast-Pro는 영상을 받는 지상국마다 해당 대상의 **Video Port + 2**로 별도의 RTP 스트림을 보냅니다. 기본 영상 포트라면 `5602`입니다. 따라서 같은 컴퓨터에 있는 대상 두 곳은 영상 포트를 최소 3 간격으로 설정해야 합니다(예: `5600`과 `5603`).

QGroundControl과 Mission Planner는 오디오를 무시합니다. GStreamer로 재생하세요:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

스트림은 48 kHz Opus이며 RTP 페이로드 타입은 97입니다. VLC는 이 값을 설명하는 SDP 파일로 재생할 수 있습니다.

## Opus 또는 AAC 선택

> **노트**
>
> **형식** 설정은 UAVcast-Pro v6.6.5 이상에서 필요합니다.

**형식**은 소리를 어떤 방식으로 인코딩할지 정합니다. 받는 쪽이 Opus를 지원하지 않는 경우가 아니라면 **Opus**를 그대로 두세요. 많은 스트리밍 서버가 Opus를 지원하지 않으며, 그럴 때는 **AAC**를 고르세요. AAC는 지연이 조금 더 늘어납니다.

스트리밍 서버와 녹화기는 [RTSP로 드론의 영상을 가져올 때](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/vlc-and-rtsp/#pull-the-video-from-the-drone-over-rtsp) 영상과 소리를 하나의 스트림으로 받습니다. 아래 명령은 H.264 영상과 AAC 소리를 다시 인코딩하지 않고 RTMP 서버로 전달합니다:

```bash
ffmpeg -rtsp_transport tcp -i rtsp://<drone-ip>:8554/camera -c copy -f flv rtmp://<server>/<path>
```

**오디오를 지상국으로 전송**을 켜면 AAC도 Opus와 같은 포트로 보내지며, 페이로드 타입은 98입니다. GStreamer로 재생하세요:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

AAC-LC, 48 kHz 스테레오이며 `mpeg4-generic`(RFC 3640)으로 보냅니다. 맞는 [SDP 줄](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/vlc-and-rtsp/)은 VLC 페이지에 있습니다.

- MavCraft는 두 형식을 모두 재생합니다. 먼저 업데이트하세요. 이전 버전은 UDP나 직접 링크로 들어오는 AAC를 인식하지 못합니다.
- 카메라 페이지의 **실시간 미리보기**는 두 형식 모두 소리가 납니다. 브라우저는 WebRTC에서 AAC를 재생할 수 없으므로, 8889 포트의 미디어 서버 자체 페이지는 AAC일 때 소리가 나지 않습니다.

## 설정 참고

| 설정 | 기본값 | 값 | 참고 |
| --- | --- | --- | --- |
| **오디오** | 끔 | 켬, 끔 | 오디오 설정을 바꾸면 카메라 서비스가 다시 시작됩니다. |
| **오디오 장치** | **자동 (있으면 카메라 마이크)** | 자동, 감지된 캡처 장치, **테스트 톤 (마이크 필요 없음)** | 연결을 뺀 저장 장치는 *(연결 안 됨)*으로 표시됩니다. |
| **형식** | **Opus** | Opus, AAC | AAC는 Opus를 지원하지 않는 스트리밍 서버와 플레이어용입니다. v6.6.5 이상이 필요합니다. |
| **비트레이트** | `64 kbps` | 24, 32, 48, 64, 96, 128 kbps | 음성과 엔진 소음에는 32–64 kbps면 충분합니다. |
| **오디오를 지상국으로 전송** | 끔 | 켬, 끔 | 영상이 켜진 모든 대상의 Video Port + 2로 RTP(Opus 또는 AAC)를 보냅니다. |

## 문제 해결

- *오디오 캡처 장치를 찾을 수 없음*: USB 마이크나 내장 마이크가 있는 카메라를 연결하세요. 드론에서 `arecord -l`을 실행하면 캡처 장치 목록을 볼 수 있습니다.
- **신호 없음**: 장치는 열려 있지만 소리가 없습니다. 마이크의 음소거 스위치를 확인하거나 **테스트 톤**을 시도하세요.
- 미리보기에는 소리가 나지만 지상국에서는 나지 않는 경우: **오디오를 지상국으로 전송**이 켜져 있는지, 대상의 **영상 사용**이 켜져 있는지, 수신기가 Video Port + 2에서 듣고 선택한 **형식**을 기다리는지 확인하세요.

Source: https://docs.uavmatrix.com/ko/uavcast-pro/camera/audio/

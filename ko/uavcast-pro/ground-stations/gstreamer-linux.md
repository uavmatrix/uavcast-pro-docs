# Linux의 GStreamer

> Ubuntu, Debian 또는 Fedora에 GStreamer를 설치하고 gst-launch-1.0으로 UAVcast-Pro H.264 드론 영상과 Opus 오디오를 재생하세요. 두 번째 카메라, 저지연, ufw 설정도 다룹니다.

GStreamer는 명령 한 줄로 UAVcast-Pro 영상 스트림을 창에 재생합니다. 영상 경로를 시험하거나, 두 번째 카메라를 보거나, 오디오를 들을 때 사용하세요. 데스크톱 Linux라면 어디서든 동작하며, 지상국으로 쓰는 Raspberry Pi도 포함됩니다.

## 시작하기 전에

드론의 [지상국](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/) 페이지에서 이 컴퓨터의 IP 주소(`ip -4 addr`로 확인, 4G에서는 VPN 주소)를 대상으로 추가하고 **영상 사용**을 켜세요.

## GStreamer 설치

**Ubuntu / Debian / Raspberry Pi OS**

```bash
sudo apt update
sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-libav
```

`gstreamer1.0-libav`가 H.264 디코더(`avdec_h264`)를 제공합니다. 이것이 없으면 아래 명령이 실패합니다.

**Fedora**

```bash
sudo dnf install gstreamer1 gstreamer1-plugins-good gstreamer1-plugins-bad-free gstreamer1-plugin-libav
```

Fedora 자체 저장소는 특허 문제로 H.264 지원 대부분을 빼고 있으므로, 이 후에도 `avdec_h264`가 없을 수 있습니다. 아래 확인이 실패하면 [RPM Fusion](https://rpmfusion.org/)을 활성화하고, 그 멀티미디어 가이드를 따라 전체 코덱 라이브러리를 설치하세요.

H.264 디코더가 있는지 확인하세요:

```bash
gst-inspect-1.0 avdec_h264
```

요소 정보가 출력됩니다. *No such element or plugin*이 나오면 디코더가 없는 것입니다.

## 영상 재생

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

첫 키프레임이 도착하면 창이 열립니다. **Ctrl+C**를 누르면 멈춥니다.

> **정상 작동 시 화면**
>
> 1. 터미널에 `Setting pipeline to PLAYING ...`이 출력되고 영상을 기다립니다.
> 2. 첫 패킷이 도착하면 `-v`가 `caps = application/x-rtp`를 포함한 줄을 출력합니다.
> 3. 영상 창이 열리고 카메라 화면이 보입니다.
>
> 1번 항목 이후에 멈추면 이 컴퓨터에 영상이 도달하지 않은 것입니다. 아래 문제 해결 표를 참고하세요.

- [듀얼 스트림](https://docs.uavmatrix.com/ko/uavcast-pro/camera/multi-camera/)의 **카메라 2**: `port=5601`로 다시 실행하세요.
- 좋은 링크에서 **저지연**: `rtpjitterbuffer`를 `rtpjitterbuffer latency=0`으로 바꾸세요. 4G에서는 기본값을 유지하세요.

## 오디오 듣기

**오디오를 지상국으로 전송**을 켜면 오디오는 영상 포트 + 2로 도착합니다:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

오디오 **형식**을 [AAC](https://docs.uavmatrix.com/ko/uavcast-pro/camera/audio/#aac)로 설정했다면:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## 방화벽

대부분의 데스크톱 배포판은 들어오는 UDP를 막지 않습니다. `ufw`가 활성화되어 있다면:

```bash
sudo ufw allow 5600:5602/udp
sudo ufw allow 14550/udp
```

## 문제 해결

| 메시지 또는 증상 | 해결 |
| --- | --- |
| *no element "avdec_h264"* | `gstreamer1.0-libav`를 설치하세요. |
| *no element "rtph264depay"* | `gstreamer1.0-plugins-good`를 설치하세요. |
| 실행되지만 창이 없음 | 아무것도 도착하지 않았습니다. 드론의 대상 IP, **영상 사용**, 방화벽을 확인하세요. `sudo tcpdump -ni any udp port 5600`으로 패킷이 컴퓨터에 도달하는지 확인할 수 있습니다. |
| 시작할 때 바인드 오류 | 다른 프로그램(QGroundControl, 다른 GStreamer)이 그 포트를 사용 중입니다. 그 프로그램을 닫으세요. |
| 창은 열리지만 화면이 회색으로 번짐 | 패킷 손실입니다. 드론에서 비트레이트를 낮추고 **스트림 복구 속도**를 15–30 프레임으로 설정하세요. |

Source: https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/gstreamer-linux/

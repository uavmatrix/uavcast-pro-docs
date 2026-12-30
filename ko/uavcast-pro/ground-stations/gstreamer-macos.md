# macOS의 GStreamer

> Homebrew 또는 공식 패키지로 Mac에 GStreamer를 설치하고, gst-launch-1.0으로 UAVcast-Pro H.264 드론 영상과 Opus 오디오를 재생하세요. macOS 방화벽 안내도 포함합니다.

GStreamer는 터미널에서 UAVcast-Pro 영상 스트림을 창으로 재생합니다. 영상 경로를 시험하거나, QGroundControl 옆에서 두 번째 카메라를 보거나, 오디오를 들을 때 사용하세요. Apple 실리콘과 Intel 기반 Mac에서 동작합니다.

## 시작하기 전에

드론의 [지상국](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/) 페이지에서 이 Mac의 IP 주소(**시스템 설정 → 네트워크**에서 확인, 4G에서는 VPN 주소)를 대상으로 추가하고 **영상 사용**을 켜세요.

## GStreamer 설치

**Homebrew**

```bash
brew install gstreamer
```

Homebrew 포뮬러에는 base, good, bad, ugly, libav 플러그인 세트가 모두 들어 있으므로 `avdec_h264`도 있습니다.

**공식 패키지**

1. [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/)에서 macOS **런타임** 패키지를 내려받아 설치하세요.

2. 터미널에서 PATH에 추가하세요:

   ```bash
   echo 'export PATH="/Library/Frameworks/GStreamer.framework/Versions/1.0/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

`gst-launch-1.0 --version`으로 설치를 확인하고, `gst-inspect-1.0 avdec_h264`로 H.264 디코더를 확인하세요(요소 정보가 출력됩니다. *No such element or plugin*이면 디코더가 없는 것입니다).

## 영상 재생

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

처음 실행할 때 macOS가 `gst-launch-1.0`이 들어오는 네트워크 연결을 허용할지 묻습니다. **허용**을 선택하세요. 첫 키프레임이 도착하면 창이 열리며, 멈추려면 터미널에서 **Ctrl+C**를 누르세요.

> **정상 작동 시 화면**
>
> 1. 터미널에 `Setting pipeline to PLAYING ...`이 출력되고 영상을 기다립니다.
> 2. 첫 패킷이 도착하면 `-v`가 `caps = application/x-rtp`를 포함한 줄을 출력합니다.
> 3. 영상 창이 열리고 카메라 화면이 보입니다.
>
> 1번 항목 이후에 멈추면 이 컴퓨터에 영상이 도달하지 않은 것입니다. 아래 문제 해결 표를 참고하세요.

- [듀얼 스트림](https://docs.uavmatrix.com/ko/uavcast-pro/camera/multi-camera/)의 **카메라 2**: `port=5601`로 다시 실행하세요.
- 좋은 링크에서 **저지연**: `rtpjitterbuffer`를 `rtpjitterbuffer latency=0`으로 바꾸세요.
- 영상 창이 나타나지 않는데 패킷이 도착한다면 `autovideosink`를 `osxvideosink`로 바꾸세요.

## 오디오 듣기

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

오디오 **형식**을 [AAC](https://docs.uavmatrix.com/ko/uavcast-pro/camera/audio/#aac)로 설정했다면:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

오디오를 받으려면 드론의 **카메라** 페이지에서 **오디오**와 **오디오를 지상국으로 전송**을 켜야 합니다.

## 문제 해결

| 메시지 또는 증상 | 해결 |
| --- | --- |
| *command not found: gst-launch-1.0* | Homebrew라면 `brew doctor`를 실행하세요. 공식 패키지라면 위에서 보여 준 대로 framework의 `bin` 폴더를 PATH에 추가하세요. |
| *no element "avdec_h264"* | libav 플러그인이 없습니다. Homebrew로 다시 설치하거나, 전체 공식 런타임 패키지를 설치하세요. |
| 실행되지만 창이 없음 | 아무것도 도착하지 않았습니다. 대상 IP, **영상 사용**을 확인하고, 들어오는 연결을 허용했는지 확인하세요(**시스템 설정 → 네트워크 → 방화벽 → 옵션**). |
| 시작할 때 바인드 오류 | QGroundControl이나 다른 GStreamer가 이미 그 포트를 사용 중입니다. 닫으세요. |

Source: https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/gstreamer-macos/

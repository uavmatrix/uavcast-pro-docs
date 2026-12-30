# Windows의 GStreamer

> Windows에 GStreamer를 설치하고(MSVC 64-bit, Complete), PATH에 추가한 뒤 PowerShell이나 cmd에서 gst-launch-1.0으로 UAVcast-Pro H.264 영상과 Opus 오디오를 재생하세요. 방화벽과 문제 해결도 다룹니다.

GStreamer는 지상국 프로그램 없이 UAVcast-Pro 영상 스트림을 자체 창에 재생합니다. 영상이 PC에 도달하는지 시험하거나, Mission Planner나 QGroundControl 옆에서 두 번째 카메라를 보거나, 오디오 트랙을 들을 때 사용하세요. 설정에는 약 5분이 걸립니다.

## 시작하기 전에

드론의 [지상국](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/) 페이지에서 이 PC의 IP 주소(`ipconfig`로 확인, 4G에서는 VPN 주소)를 대상으로 추가하고 **영상 사용**을 켜세요.

## 1단계: GStreamer 설치

1. [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/)에 접속해 **MSVC 64-bit**용 Windows **런타임** 설치 프로그램을 내려받으세요(개발용 설치 프로그램과 MinGW 버전은 제외).
2. 설치 프로그램을 실행하고, 설치 유형을 물으면 **Complete**를 선택하세요.
3. 설치 폴더를 메모해 두세요. 최신 설치 프로그램은 `C:\Program Files\gstreamer\1.0\msvc_x86_64`를 사용하고, 이전 버전은 `C:\gstreamer\1.0\msvc_x86_64`를 사용합니다.

> **Typical이 아니라 Complete를 선택하세요**
>
> **Typical** 설치에는 H.264 디코더(`avdec_h264`)가 빠져 있습니다. 그러면 아래 명령이 *no element "avdec_h264"*와 함께 실패합니다. 설치 프로그램을 다시 실행하고 **Complete**를 선택하세요.

## 2단계: GStreamer를 PATH에 추가

어느 폴더에서든 `gst-launch-1.0`을 실행할 수 있도록, `bin` 폴더를 사용자 PATH에 추가하세요. 관리자 권한이 필요 없는 PowerShell에서 설치 폴더 경로를 넣어 다음을 실행하세요:

```powershell
$bin = "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$userPath;$bin", "User")
```

터미널을 닫았다가 다시 열고 확인하세요:

```powershell
gst-launch-1.0 --version
```

또는 Windows 설정을 사용하세요. **Edit environment variables for your account**를 검색하고, **Path** → **Edit** → **New**를 선택한 다음 `bin` 폴더를 붙여넣으세요.

## 3단계: 영상 재생

**PowerShell**

```powershell
gst-launch-1.0 -v udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

`caps=…` 주변의 작은따옴표를 유지하세요. 없으면 PowerShell이 쉼표에서 값을 나눕니다.

**명령 프롬프트 (cmd)**

```bat
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

첫 키프레임이 도착하면 창이 열립니다. 창을 닫거나 터미널에서 **Ctrl+C**를 눌러 멈추세요.

> **정상 작동 시 화면**
>
> 1. 터미널에 `Setting pipeline to PLAYING ...`이 출력되고 영상을 기다립니다.
> 2. 첫 패킷이 도착하면 `-v`가 `caps = application/x-rtp`를 포함한 줄을 출력합니다.
> 3. 영상 창이 열리고 카메라 화면이 보입니다.
>
> 1번 항목 이후에 멈추면 이 컴퓨터에 영상이 도달하지 않은 것입니다. 아래 문제 해결 표를 참고하세요.

[듀얼 스트림](https://docs.uavmatrix.com/ko/uavcast-pro/camera/multi-camera/)의 카메라 2는 두 번째 터미널에서 같은 명령을 `port=5601`로 실행하세요.

### 저지연 변형

링크가 좋다면 지터 버퍼 지연을 줄이세요:

```powershell
gst-launch-1.0 udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

4G에서는 기본 지터 버퍼(첫 번째 명령)를 유지하세요. 늦게 도착하는 패킷을 가려 줍니다.

### 더블클릭 바로 가기

이것을 바탕 화면에 `uavcast-video.cmd`로 저장하고 더블클릭하세요:

```bat
@echo off
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
pause
```

GStreamer가 PATH에 없다면, 두 번째 줄에 `cd /d "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"`을 추가하세요.

## 오디오 듣기

드론의 **카메라** 페이지에서 **오디오**와 **오디오를 지상국으로 전송**을 켜세요. 오디오는 영상 포트 + 2로 도착합니다:

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,encoding-name=OPUS,clock-rate=48000,payload=97' ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

오디오 **형식**을 [AAC](https://docs.uavmatrix.com/ko/uavcast-pro/camera/audio/#aac)로 설정했다면:

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,clock-rate=48000,encoding-name=MPEG4-GENERIC,payload=98,mode=(string)AAC-hbr,sizelength=(string)13,indexlength=(string)3,indexdeltalength=(string)3,config=(string)1190' ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## 방화벽에서 허용

`gst-launch-1.0`이 처음 수신 대기할 때 Windows가 허용할지 묻습니다. **Private**과 **Public**을 모두 체크하세요(VPN 어댑터는 흔히 Public으로 분류됩니다). 대신 모든 프로그램에 대해 포트를 열려면 관리자 권한 PowerShell에서 다음을 실행하세요:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro video and audio" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## 문제 해결

| 메시지 또는 증상 | 해결 |
| --- | --- |
| *'gst-launch-1.0' is not recognized…* | GStreamer가 PATH에 없습니다. 2단계를 따르고 새 터미널을 열거나, `bin` 폴더에서 실행하세요. |
| *WARNING: erroneous pipeline: no element "avdec_h264"* | Typical 설치입니다. **Complete**로 다시 설치하세요. |
| *no element "rtph264depay"* 또는 *"udpsrc"* | 원인은 같습니다. 플러그인 세트가 설치되지 않았습니다. **Complete**로 다시 설치하세요. |
| 실행되지만 창이 열리지 않음 | 아무것도 도착하지 않았습니다. 드론의 대상 IP(4G에서는 VPN IP), **영상 사용**, 카메라, 방화벽을 확인하세요. `-v`를 쓰면 패킷이 도착할 때 `caps = application/x-rtp`가 포함된 줄이 나타납니다. |
| *Could not get/set settings from/on resource* 또는 바인드 오류 | 다른 프로그램(Mission Planner, QGroundControl, 두 번째 GStreamer)이 이미 그 포트를 사용 중입니다. 닫으세요. |
| 화면이 회색으로 번지거나 멈춤 | 패킷 손실입니다. 드론에서 비트레이트를 낮추고 **스트림 복구 속도**를 15–30 프레임으로 설정하세요. |
| PowerShell에서 *erroneous pipeline: could not parse caps* | `caps=…` 주변의 따옴표가 없거나, 공백이 있는 큰따옴표를 썼습니다. 위에 나온 PowerShell 명령을 그대로 사용하세요. |

Linux나 Mac을 쓰나요? [Linux의 GStreamer](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/gstreamer-linux/) 또는 [macOS의 GStreamer](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/gstreamer-macos/)를 참고하세요.

Source: https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/gstreamer-windows/

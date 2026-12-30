# 사용자 지정 GStreamer 파이프라인

> UAVcast-Pro에서 사용자 지정 GStreamer 파이프라인으로 RTSP IP 카메라, 열화상 카메라, H.265 또는 테스트 패턴을 스트리밍하는 방법을 예시와 함께 알아보고, 미리보기와 대상의 동작을 설명합니다.

기본 카메라 지원으로 카메라를 다룰 수 없다면, UAVcast-Pro에 직접 만든 GStreamer 파이프라인을 입력하세요. 대표적인 경우는 RTSP IP 카메라나 짐벌 카메라, 열화상 카메라, H.265, 또는 고정 주소로 보내는 경우입니다. UAVcast-Pro는 파이프라인을 카메라 서비스로 실행하고, 실패하면 다시 시작하며, 실시간 미리보기와 녹화기에도 영상을 계속 전달할 수 있습니다.

> **RTSP IP 카메라나 짐벌에는 파이프라인이 필요하지 않습니다**
>
> [네트워크 카메라](https://docs.uavmatrix.com/ko/uavcast-pro/camera/network-camera/)로 추가하세요. 그러면 다른 카메라와 똑같이 지상국 목록, 직접 링크, 듀얼 스트림, RC 전환을 쓰고, 스스로 다시 연결합니다.

## 사용자 지정 파이프라인 설정하기

1. **카메라 → 카메라 설정**으로 가세요.
2. **CAM 1** 슬롯을 클릭하고 **사용자 지정 파이프라인 입력**을 고르세요.
3. **사용자 지정 파이프라인**에 `gst-launch-1.0` 접두사 없이 파이프라인을 입력하세요. (접두사를 붙여 넣으면 UAVcast-Pro가 제거합니다.)
4. **시작**(또는 **재시작**)을 선택하고 **작업 로그**에서 오류가 있는지 확인하세요.

> **사용자 지정 파이프라인은 지상국 목록을 무시합니다**
>
> 영상이 어디로 갈지는 파이프라인이 정합니다. [지상국](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/)의 **Video Port**와 **영상 사용**은 효과가 없습니다. 지상국의 주소와 포트를 파이프라인의 `udpsink`에 직접 넣으세요.

붙여 넣기 전에 SSH로 `gst-launch-1.0 -v <pipeline>`을 실행해 테스트하세요. 그곳에서는 오류 메시지가 더 분명하게 나옵니다.

## 예시

```text
videotestsrc ! x264enc ! video/x-h264, stream-format=byte-stream ! rtph264pay ! udpsink host=192.168.0.100 port=5600
```

```text
rtspsrc location=rtsp://192.168.144.25:8554/main.264 latency=0 ! rtph264depay ! h264parse ! rtph264pay config-interval=1 pt=96 ! udpsink host=10.147.17.20 port=5600 sync=false
```

```text
v4l2src device=/dev/video0 ! video/x-raw,width=1280,height=720,framerate=30/1 ! videoconvert ! x264enc tune=zerolatency speed-preset=superfast bitrate=1500 key-int-max=30 ! h264parse config-interval=1 ! rtph264pay pt=96 ! udpsink host=10.147.17.20 port=5600 sync=false
```

```text
videotestsrc ! x264enc tune=zerolatency ! rtph264pay pt=96 ! multiudpsink clients=10.147.17.20:5600,10.147.17.21:5600
```

IP 주소는 지상국의 주소로 바꾸세요(4G 너머로 보낼 때는 VPN 주소).

## 실시간 미리보기와 녹화

**실시간 미리보기를 사용할까요?** 항목을 체크하면 UAVcast-Pro는 파이프라인에 가지를 하나 추가합니다. 이 가지는 인코딩된 영상을 내장 미디어 서버로 보내므로, 미리보기, 비행 지도의 영상 창, 녹화가 계속 작동합니다. 위치는 자동으로 찾습니다.

- 파이프라인에 `tee name=t`가 있으면 그 tee에서 가지를 만듭니다.
- 그렇지 않으면 `rtph264pay` 또는 `rtph265pay` 바로 앞에서 스트림을 나눕니다.
- 인식되지 않는 파서를 쓰는 RTSP 소스는 파이프라인을 그대로 두며, 이 경우 미리보기는 나오지 않습니다.

가장 예측 가능한 결과를 원한다면, 인코딩된 스트림을 `h264parse`와 `tee name=t`로 끝내고, 직접 만든 `udpsink`를 그 tee의 가지에 두세요.

## 제한 사항

- 듀얼 스트림, RC 전환, 카메라별 설정은 사용자 지정 파이프라인에 적용되지 않습니다. 파이프라인이 영상 설정 전체입니다.
- 파이프라인이 직접 설정하므로 해상도, FPS, 비트레이트, 뒤집기 설정은 숨겨집니다.

Source: https://docs.uavmatrix.com/ko/uavcast-pro/camera/custom-pipeline/

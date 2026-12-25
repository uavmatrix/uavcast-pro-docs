# VLC 및 RTSP

> SDP 파일로 VLC에서 UAVcast-Pro H.264 RTP 영상을 재생하거나, 녹화 PC, 영상 벽, 제3자 소프트웨어를 위해 드론에서 8554 포트의 RTSP로 카메라를 가져오세요.

VLC는 UAVcast-Pro 스트림을 설명하는 작은 SDP 파일로 재생할 수 있습니다. 드론이 영상을 밀어 보내는 대신 직접 가져오고 싶다면, 드론의 미디어 서버가 각 카메라를 RTSP로도 제공합니다. 두 방법 모두 QGroundControl, Mission Planner, GStreamer보다 지연이 큽니다. 그러므로 비행용이 아니라 보기와 녹화용으로 사용하세요.

## VLC에서 UDP 스트림 재생

1. 드론의 [지상국](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/) 페이지에서 이 컴퓨터의 IP로 대상을 추가하고 **영상 사용**을 켜세요.

2. 다음을 `uavcast.sdp`라는 이름으로 저장하세요:

   ```text
   v=0
   o=- 0 0 IN IP4 127.0.0.1
   s=UAVcast-Pro
   c=IN IP4 0.0.0.0
   t=0 0
   m=video 5600 RTP/AVP 96
   a=rtpmap:96 H264/90000
   ```

3. VLC에서 **Media → Open File**을 선택해 여세요.

듀얼 스트림의 카메라 2는 `m=video 5601`로 복사본을 만드세요. 오디오 트랙을 추가하려면 다음을 덧붙이세요:

```text
m=audio 5602 RTP/AVP 97
a=rtpmap:97 opus/48000/2
```

오디오 **형식**을 [AAC](https://docs.uavmatrix.com/ko/uavcast-pro/camera/audio/#aac)로 설정했다면, 대신 다음을 덧붙이세요:

```text
m=audio 5602 RTP/AVP 98
a=rtpmap:98 MPEG4-GENERIC/48000/2
a=fmtp:98 streamtype=5;profile-level-id=1;mode=AAC-hbr;sizelength=13;indexlength=3;indexdeltalength=3;config=1190
```

지연을 줄이려면 VLC에서 **Network caching**을 낮추세요(**Tools → Preferences → Show settings: All → Input / Codecs**). 그래도 GStreamer보다 지연은 더 클 수 있습니다.

## 드론에서 RTSP로 영상 가져오기

카메라가 **실시간 미리보기를 사용할까요?** 항목을 체크한 상태로 실행 중이거나 카메라 녹화가 켜져 있으면, 드론의 미디어 서버가 각 카메라를 포트 8554에서 RTSP(TCP 전용)로 제공합니다:

```text
rtsp://<drone-ip>:8554/camera     # 카메라 1
rtsp://<drone-ip>:8554/camera2    # 카메라 2 (듀얼 스트림)
```

**오디오**를 켜면 소리는 같은 스트림에 들어 있으며, [선택한 형식](https://docs.uavmatrix.com/ko/uavcast-pro/camera/audio/#aac)을 따릅니다.

VLC(**Media → Open Network Stream**), 영상 관리 시스템, 또는 GStreamer에서 여세요:

```bash
gst-launch-1.0 rtspsrc location=rtsp://192.168.1.50:8554/camera latency=100 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

이 방법은 로컬 네트워크나 VPN에서 사용하세요. 8554 포트를 인터넷으로 포트 포워딩하지 마세요. 이 스트림에는 비밀번호가 없습니다.

## 방법 선택

| 원하는 것 | 사용할 방법 |
| --- | --- |
| 영상을 보며 비행하기 | [QGroundControl](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/qgroundcontrol/) 또는 [Mission Planner](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/mission-planner/) |
| 빠른 시험, 두 번째 카메라 창, 또는 오디오 | [Windows](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/gstreamer-linux/) 또는 [macOS](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/gstreamer-macos/)의 GStreamer |
| 이미 설치된 VLC를 쓰고 싶을 때 | 위의 SDP 파일 |
| PC나 시스템이 직접 영상을 가져와야 할 때 | RTSP |

Source: https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/vlc-and-rtsp/

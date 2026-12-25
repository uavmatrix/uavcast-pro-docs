# Android 및 태블릿

> Android 휴대폰이나 태블릿에서 QGroundControl로 UAVcast-Pro 텔레메트리와 실시간 영상을 받으세요. Wi-Fi 또는 VPN을 통한 4G로 연결하며, iPad용 브라우저 방법도 포함합니다.

Android용 QGroundControl은 데스크톱 버전과 똑같이 UDP 14550으로 UAVcast-Pro 텔레메트리를, UDP 5600으로 영상을 받습니다. 4G에서는 드론이 태블릿에 접속할 수 있도록 태블릿에 ZeroTier 또는 Tailscale 앱을 설치하세요.

## Android에서 QGroundControl 설정

1. [Google Play](https://play.google.com/store/apps/details?id=org.mavlink.qgroundcontrol)에서 **QGroundControl**을 설치하세요.

2. 태블릿을 드론이 데이터를 보내는 네트워크에 연결하세요:

   - **같은 Wi-Fi**: 태블릿 IP는 **설정 → Wi-Fi → (사용 중인 네트워크) → 고급** 또는 이와 비슷한 메뉴에서 찾을 수 있습니다.
   - **4G 사용 시**: [ZeroTier One](https://play.google.com/store/apps/details?id=com.zerotier.one) 또는 [Tailscale](https://play.google.com/store/apps/details?id=com.tailscale.ipn) 앱을 설치하고, 드론과 같은 네트워크에 참여한 뒤([VPN](https://docs.uavmatrix.com/ko/uavcast-pro/connectivity/vpn/)을 참고), 태블릿의 VPN 주소를 확인하세요.

3. 드론의 [지상국](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/) 페이지에서 태블릿 IP로 대상을 추가하고, **텔레메트리 사용**과 **영상 사용**을 켜세요.

4. QGroundControl을 여세요. 텔레메트리가 도착하면 기체가 나타납니다.

5. 영상 설정: **Q** 아이콘 → **Application Settings** → **Video** (이전 버전에서는 **General**의 **Video** 섹션)에서 **Source**를 **UDP h.264 Video Stream**으로 설정한 다음, UDP 주소가 포트 `5600`을 쓰는지 확인하세요.

정상이면 **Fly** 보기에 지도 위의 드론, 도구 모음의 비행 모드와 배터리, 구석의 작은 영상 창에 카메라 화면이 표시됩니다. 창을 탭하면 영상과 지도가 서로 바뀝니다.

> **VPN 앱을 계속 연결해 두세요**
>
> Android는 배터리를 아끼려고 VPN 앱을 백그라운드에서 멈출 수 있습니다. ZeroTier나 Tailscale은 배터리 최적화에서 제외하고, 비행하는 동안 VPN을 계속 켜 두세요.

영상 설정, 저지연 모드, 자주 생기는 문제에 대한 자세한 내용은 [QGroundControl 페이지](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/qgroundcontrol/)에 있습니다.

## iPad, iPhone 및 기타 기기: 브라우저 사용

UAVcast-Pro 웹 인터페이스는 최신 브라우저 어디서든 동작합니다. iPad나 휴대폰에서 `http://<drone-ip>`(4G에서는 VPN 주소)를 열고 [비행 지도](https://docs.uavmatrix.com/ko/uavcast-pro/flight-map/)를 사용하세요. 실시간 지도, 조종석 HUD, 카메라 영상, 무장/무장 해제, RTL을 쓸 수 있습니다. 여기서 영상은 실시간 미리보기(WebRTC)이므로, 브라우저가 드론의 포트 8889에 접속할 수 있어야 합니다.

## 자주 생기는 문제

| 증상 | 해결 |
| --- | --- |
| 4G에서 기체가 전혀 나타나지 않음 | 태블릿의 VPN 앱이 꺼져 있거나, 대상이 Wi-Fi IP를 쓰고 있습니다. 태블릿의 VPN 주소를 사용하세요. |
| 화면이 꺼지기 전까지는 잘 됨 | Android가 VPN 앱을 일시 중지했습니다. 이 앱의 배터리 최적화를 끄세요. |
| 텔레메트리는 되지만 영상이 없음 | **영상 사용**, 카메라, QGroundControl의 영상 소스 설정을 확인하세요. |

Source: https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/android/

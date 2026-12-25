# VPN은 연결됐지만 드론에 닿지 않음

> Fleet Manager VPN, Tailscale, ZeroTier에 연결됨으로 나오는데 드론에 ping이 가지 않나요? 승인, 네트워크나 tailnet, 인터넷, 지상국 IP를 확인하세요.

드론과 노트북 모두 자신이 VPN에 연결되어 있다고 나오지만, 드론의 VPN 주소로 `ping`을 보내면 시간 초과되고, VPN을 통해 웹 인터페이스가 열리지 않으며, 텔레메트리와 영상이 도착하지 않습니다.

| 보이는 증상 | 가능한 원인 | 시작 위치 |
| --- | --- | --- |
| ZeroTier 네트워크에 ACCESS_DENIED가 나오거나 IP 주소가 없음 | 드론이 네트워크에서 승인되지 않음 | [점검 1](https://docs.uavmatrix.com/ko/troubleshooting/vpn-cant-reach-drone/#check-1) |
| 드론은 정상인데 노트북이 주소를 못 받거나 잘못된 주소를 받음 | 노트북이 다른 네트워크나 tailnet에 참여함 | [점검 2](https://docs.uavmatrix.com/ko/troubleshooting/vpn-cant-reach-drone/#check-2) |
| Tailscale이 몇 주 동안 작동하다가 멈춤 | 장치 키가 만료됨 | [점검 3](https://docs.uavmatrix.com/ko/troubleshooting/vpn-cant-reach-drone/#check-3) |
| 현장에서 드론의 VPN이 전혀 연결되지 않음 | 드론이 모뎀으로 인터넷에 연결되지 않음 | [점검 4](https://docs.uavmatrix.com/ko/troubleshooting/vpn-cant-reach-drone/#check-4) |
| ping은 되지만 텔레메트리나 영상이 없음 | 지상국 대상이 잘못된 IP를 사용함 | [점검 5](https://docs.uavmatrix.com/ko/troubleshooting/vpn-cant-reach-drone/#check-5) |

## 점검 1: 드론을 네트워크에서 승인하기

**ZeroTier:**

1. UAVcast-Pro에서 **가상 사설망 (VPN)** 페이지를 여세요. **VPN 사용**이 **예**인지, **서비스**가 **ZeroTier**인지, **네트워크 ID**가 ZeroTier 컨트롤러의 ID인지 확인하세요.
2. **연결된 네트워크**에서 내 네트워크를 보세요. 상태 배지에 **ACCESS_DENIED**가 나오면 드론은 참여했지만 승인되지 않은 것입니다.
3. ZeroTier 컨트롤러에서 네트워크를 열고, 드론의 노드 ID를 가진 멤버를 승인하세요.
4. UAVcast-Pro로 돌아와서 네트워크 상태가 `OK`이고 IP 주소가 나타날 때까지 기다리세요. 그 주소가 노트북에서 사용할 주소입니다.

비공개 ZeroTier 네트워크에서는 참여하는 모든 장치(드론, 노트북, 태블릿)를 컨트롤러에서 한 번 승인해야 주소를 받을 수 있습니다. (UAVnet 네트워크도 비공개입니다. UAVnet은 종료될 예정이므로 Fleet Manager VPN으로 옮기세요.)

**Tailscale:** 드론이 참여하면 **연결됨**과 **IPv4 주소**(100.x.y.z)가 표시됩니다. **연결 안 됨**이라고 나오면 **웹 로그인 → 로그인 URL 생성**을 쓰거나, Tailscale 관리 콘솔에서 받은 키를 넣어 **인증 키** 탭을 쓰세요.

## 점검 2: 노트북을 같은 네트워크에 두기

양쪽이 같은 ZeroTier 네트워크나 같은 tailnet에 있어야 합니다.

- **ZeroTier**: 노트북에서도 같은 네트워크 ID에 참여하고, 컨트롤러에서 노트북도 승인하세요. Windows에서는 ZeroTier 트레이 아이콘을 확인하고, Linux에서는 `sudo zerotier-cli listnetworks`를 실행하세요. 상태가 `OK`여야 합니다.
- **Tailscale**: Tailscale 클라이언트는 한 번에 한 tailnet에만 속합니다. 노트북에서 `tailscale status`를 실행하세요. 드론이 목록에 있어야 합니다. 없다면 노트북이 다른 계정이나 tailnet에 로그인된 것입니다.
- **Fleet Manager VPN**: 드론이 Fleet Manager와 VPN으로 페어링되었다면, 개인 Tailscale이 아니라 조직의 네트워크에 있습니다. **네트워크** 아래에서 Fleet Manager가 제공하는 명령(`tailscale up --login-server=… --authkey=…`)으로 노트북을 연결하고, 이 명령은 **노트북에서** 실행하세요. 드론에서는 절대 실행하지 마세요. [지상국 연결하기](https://docs.uavmatrix.com/ko/fleet-manager/connect-gcs/)를 참고하세요.

> **페어링하면 드론의 VPN이 바뀔 수 있음**
>
> Fleet Manager에서 드론을 페어링할 때 **기존 VPN을 Fleet Manager 네트워크로 교체**를 선택하면, 드론은 현재 Tailscale 네트워크를 떠나 조직의 네트워크에 참여합니다. 이전 tailnet에 있는 노트북은 더 이상 드론에 닿을 수 없습니다.

## 점검 3: 만료된 Tailscale 키

Tailscale 장치 키는 만료됩니다. 드론의 키가 만료되면 다시 로그인할 때까지 tailnet에서 빠집니다. **가상 사설망 (VPN)** 페이지의 **만료일** 항목에 날짜가 표시됩니다. Tailscale 관리 콘솔에서 드론의 키 만료를 끄면, 프로젝트 도중에 빠지지 않습니다.

## 점검 4: 드론에 인터넷이 먼저 있어야 함

VPN은 드론 자체의 인터넷 연결 위에서 동작합니다. 모뎀에 인터넷이 없으면 VPN이 연결 끊김으로 나오거나 주소를 전혀 받지 못합니다. 먼저 연결을 고치세요: [4G 모뎀은 연결됐지만 인터넷이 안 될 때](https://docs.uavmatrix.com/ko/troubleshooting/modem-no-internet/).

## 점검 5: 도달은 되지만 데이터가 없음

`ping <drone-vpn-ip>`가 동작한다면:

- **웹 인터페이스**: `http://<drone-vpn-ip>/`를 여세요. 실시간 미리보기도 VPN을 통해 8889번 포트에 닿아야 합니다.
- **텔레메트리와 영상**: 이것들은 드론에서 **지상국 → 대상 IP 또는 호스트**의 주소로 *보내집니다*. 이 주소는 드론의 주소가 아니라 노트북의 VPN 주소여야 하며, 노트북의 Wi-Fi 주소도 아닙니다. 그다음 [지상국에 텔레메트리가 없음](https://docs.uavmatrix.com/ko/troubleshooting/no-telemetry-in-gcs/) 또는 [지상국에 영상이 없음](https://docs.uavmatrix.com/ko/troubleshooting/no-video-in-gcs/)을 참고하세요.
- **느리지만 동작함**: Tailscale은 사용 중인 **중계**를 표시합니다. 중계를 거친 연결은 동작하지만 지연이 추가됩니다. 일부 셀룰러 네트워크는 직접 연결을 허용하지 않으므로, 그 통신사에서는 중계가 최선일 수 있습니다.

## 그래도 닿지 않나요?

**VPN 관리자**를 선택한 상태로 [로그를 내려받고](https://docs.uavmatrix.com/ko/troubleshooting/collect-logs/), 드론과 노트북 양쪽에서 실행한 `zerotier-cli listnetworks` 또는 `tailscale status`의 출력을 붙여서 **[support@uavmatrix.com](mailto:support@uavmatrix.com)**으로 보내세요.

관련 문서: [VPN 설정](https://docs.uavmatrix.com/ko/uavcast-pro/connectivity/vpn/) · [Fleet Manager 네트워크](https://docs.uavmatrix.com/ko/fleet-manager/network/)

Source: https://docs.uavmatrix.com/ko/troubleshooting/vpn-cant-reach-drone/

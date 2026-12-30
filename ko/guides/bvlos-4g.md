# 4G로 가시권 밖 비행

> 셀룰러 모뎀과 자체 Tailscale 또는 ZeroTier VPN으로 UAVcast-Pro 드론을 4G/LTE에서 비행하고, 텔레메트리와 실시간 영상을 QGroundControl 또는 Mission Planner로 받습니다.

이 가이드는 드론을 작업대에서 이동통신망 위의 실제 비행까지 안내합니다. 양쪽이 이동통신 신호 범위 안에 있다면 QGroundControl 또는 Mission Planner에서 텔레메트리와 실시간 영상을 볼 수 있습니다. 4G에서는 드론에 노트북이 접근할 수 있는 공인 주소가 없으므로, 드론과 노트북이 같은 VPN에 참여합니다. 자체 Tailscale 테일넷이나 ZeroTier 네트워크를 사용하며, 어느 쪽에도 공인 IP나 포트 포워딩이 필요하지 않습니다.

[Fleet Manager](https://docs.uavmatrix.com/ko/fleet-manager/)는 VPN 없이 드론을 보여 주고 제어합니다. 이 가이드는 그 위에 자신의 지상국을 추가로 쓰고 싶을 때를 위한 것입니다.

**소요 시간:** 약 1시간. **준비물:**

- 동반 컴퓨터(Raspberry Pi 4 또는 5, 또는 다른 [지원 보드](https://docs.uavmatrix.com/ko/reference/supported-hardware/))에 UAVcast-Pro를 [설치](https://docs.uavmatrix.com/ko/get-started/installation/)하고 [라이선스를 활성화](https://docs.uavmatrix.com/ko/get-started/license-activation/)한 것.
- MAVLink를 지원하는 비행 컨트롤러(ArduPilot 또는 PX4), USB 데이터 케이블 또는 TELEM 배선.
- USB 4G/LTE 모뎀과 데이터용 SIM. 문제를 줄이려면 먼저 휴대폰에서 SIM PIN을 끄세요.
- 영상을 원한다면 카메라.
- QGroundControl 또는 Mission Planner가 설치된 노트북과 [Tailscale 클라이언트](https://tailscale.com/download) 또는 ZeroTier.
- 자체 Tailscale 테일넷 또는 ZeroTier 네트워크, 그리고 기기를 로그인할 수 있는 계정.

> **가시권 밖 비행 규칙**
>
> 대부분의 국가에서 가시권 밖 비행(BVLOS)에는 허가가 필요합니다. UAVcast-Pro는 데이터 연결만 제공합니다. 운용 승인, 위험성 평가, 페일세이프 구성은 운영자의 책임입니다.

## 전체 구조

```text
Flight controller ──USB/UART── UAVcast-Pro ──4G──► internet ──► laptop
                                    │                               │
                                    └──── your VPN (Tailscale/ZeroTier) ────┘
                           telemetry and video to the laptop's VPN address
```

드론은 MAVLink와 H.264 영상을 노트북의 VPN 주소로 보냅니다. VPN 덕분에 노트북은 4G 너머에서도 같은 로컬 네트워크에 있는 것처럼 드론에 닿습니다.

## 1. 비행 컨트롤러 연결

1. 비행 컨트롤러를 USB로 동반 컴퓨터에 연결하거나, TELEM 포트에 배선(TX→RX, RX→TX, GND→GND)하고 그 포트에서 MAVLink를 켜세요(ArduPilot은 `SERIALx_PROTOCOL = 2`, PX4는 `MAV_x_CONFIG`).
2. UAVcast-Pro에서 **비행 컨트롤러 → 연결**을 여세요. **링크 유형**에서 **USB** 또는 **UART / Serial**을 고르고, **포트**와 **전송 속도**는 **자동**으로 두세요.
3. **연결됨** 상태가 나오고 **기체** 항목에 기체가 표시될 때까지 기다리세요. 계속 **하트비트 없음**이면 [MAVLink 하트비트가 없을 때](https://docs.uavmatrix.com/ko/troubleshooting/no-mavlink-heartbeat/)를 보세요.

## 2. 모뎀 설정

1. 모뎀을 꽂고 **모뎀**을 여세요.
2. **셀룰러 모뎀을 사용할까요?** 옵션을 **예**로 설정하고 **모뎀 유형**을 고르세요. USB 네트워크 어댑터로 동작하는 모뎀(예: Huawei E3372h)은 **HiLink**를, 나머지는 **기존 방식 (PPP)** 중에서 고르세요.
3. 기존 방식 모뎀이라면 **액세스 포인트 이름 (APN, 선택 사항)** 칸은 비워 두세요. UAVcast-Pro가 SIM에 맞는 APN을 찾아 기억합니다.
4. **모뎀 정보**에서 통신사와 IPv4 주소가 나타날 때까지 기다리세요.
5. **네트워크**로 가서 **모뎀 우선 (실외 모드)** 옵션을 고르세요. 주변에 Wi-Fi가 있어도 트래픽이 모뎀으로 나가도록 합니다.

자세한 내용은 [이동통신 모뎀](https://docs.uavmatrix.com/ko/uavcast-pro/connectivity/cellular-modem/)을 보세요. 모뎀은 연결되는데 아무것도 열리지 않으면 [모뎀은 연결되었지만 인터넷이 없음](https://docs.uavmatrix.com/ko/troubleshooting/modem-no-internet/)을 보세요.

## 3. 드론을 VPN에 연결하기

1. UAVcast-Pro에서 **VPN** 설정을 열고 **VPN 사용**을 **예**로 설정하세요.
2. **서비스**에서 **Tailscale** 또는 **ZeroTier**를 고르고 드론을 로그인하세요. Tailscale은 **웹 로그인 → 로그인 URL 생성** 또는 **인증 키**를 사용하고, ZeroTier는 **네트워크 ID**를 입력한 다음 ZeroTier 컨트롤러에서 드론을 승인하세요.
3. **VPN 정보**에 **연결됨**과 `100.x.y.z`(Tailscale) 또는 `10.x`(ZeroTier) 주소가 나타날 때까지 기다리세요.

자세한 내용은 [4G에서 VPN으로 드론 연결하기](https://docs.uavmatrix.com/ko/uavcast-pro/connectivity/vpn/)와 [Tailscale로 원격 접속](https://docs.uavmatrix.com/ko/guides/remote-access-tailscale/)을 보세요.

## 4. 노트북을 같은 VPN에 연결하기

1. 노트북에 Tailscale 또는 ZeroTier 클라이언트를 설치하고, 같은 테일넷이나 네트워크에 참여하세요.
2. 노트북의 VPN 주소를 확인하세요. `tailscale ip`(또는 Tailscale 앱), 또는 ZeroTier 어댑터의 주소입니다.
3. 테스트: 노트북에서 `ping <drone VPN IP>`를 실행하세요. 이제 `http://<drone VPN IP>/`로 드론의 웹 인터페이스를 열 수 있습니다.

## 5. 노트북으로 텔레메트리와 영상 보내기

1. UAVcast-Pro에서 **Ground Control Stations**를 열고 **대상 추가**를 선택하세요.
2. **대상 IP 또는 호스트**에는 노트북의 Wi-Fi 주소가 아니라 **VPN** 주소를 입력하세요.
3. 텔레메트리와 영상 포트를 설정하세요. 기본값은 `14550`과 `5600`입니다. **Telemetry**와 **Video**를 켜세요.
4. 노트북의 방화벽에서 해당 포트의 들어오는 UDP를 허용하세요(명령은 [지상국에 영상이 없을 때 (점검 3)](https://docs.uavmatrix.com/ko/troubleshooting/no-video-in-gcs/#check-3)를 참고하세요).

## 6. 카메라 시작

1. **카메라 → 카메라 설정**을 여세요. **카메라를 사용할까요?** 옵션을 **예**로 설정하고 **카메라 선택**에서 카메라를 고르세요.
2. LTE에서는 **해상도**를 1280×720으로, **FPS를 선택하세요**에서 15–20을, **비트레이트:** 값은 약 1000–1500 kbps로 시작하세요.
3. 설정은 바꾸는 즉시 저장됩니다. 카메라가 아직 실행 중이 아니면 **시작**을 누르세요.

## 7. 지상국 열기

- **QGroundControl**은 UDP 14550에 스스로 연결합니다. 영상을 보려면 영상 설정에서 **Source**를 **UDP h.264 Video Stream**으로 설정하고, 대상의 영상 포트를 입력하세요.
- **Mission Planner**: **UDP**를 고르고, **Connect**를 누른 다음 대상의 텔레메트리 포트를 입력하세요. 영상은 [Mission Planner](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/mission-planner/) 페이지에 나온 대로 GStreamer 소스를 설정하세요.

## 8. 비행 전에 4G에서 테스트

1. 동반 컴퓨터의 Wi-Fi를 끄거나, 드론을 Wi-Fi에서 멀리 옮겨 모뎀만 경로가 되도록 하세요.
2. **대시보드**를 확인하세요: **셀룰러** 연결됨, **VPN** 연결됨, **지상국** *전송 중*, **영상** 실행 중.
3. 가능하면 이륙 장소에서 10분 동안 지상에서 링크를 지켜보세요. 영상이 멈추거나 텔레메트리가 끊기는 곳이 있는지 확인하세요.
4. **비행 컨트롤러 → 연결**에서 **GCS 페일세이프 정보**를 확인하세요. **경고 - 페일세이프 꺼짐**이 표시되면 비행 컨트롤러에서 GCS 페일세이프를 켜고 동작을 고르세요(ArduPilot: Plane은 `FS_GCS_ENABL`, Copter는 `FS_GCS_ENABLE`, PX4는 `NAV_DLL_ACT`). 그래야 링크가 끊겼을 때 드론이 스스로 대응합니다.

> **모든 비행 녹화**
>
> **카메라 → 녹화 → 설정**에서 **기체가 무장되면 자동으로 녹화**를 켜세요. 나중에 다시 볼 수 있도록 모든 비행의 영상과 텔레메트리 로그를 얻습니다: [비행을 녹화하고 다시 보기](https://docs.uavmatrix.com/ko/guides/recording-flight-review/).

> **UAVnet은 종료되는 중입니다**
>
> UAVnet은 UAVmatrix가 호스팅하는 ZeroTier 컨트롤러이며, 서비스가 종료될 예정입니다. 현재 드론이 UAVnet 네트워크를 쓰고 있다면, 위에서 설명한 대로 자체 Tailscale 또는 ZeroTier 네트워크로 옮기세요.

## 다음 단계

- [여러 지상국으로 스트리밍](https://docs.uavmatrix.com/ko/guides/multiple-ground-stations/)
- [NTRIP 캐스터에서 RTK 보정 데이터 추가하기](https://docs.uavmatrix.com/ko/guides/rtk-ntrip-caster/)
- 여러 대의 드론을 관리하나요? [Fleet Manager로 드론 편대 등록](https://docs.uavmatrix.com/ko/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/ko/guides/bvlos-4g/

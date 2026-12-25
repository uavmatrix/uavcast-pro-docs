# 4G로 가시권 밖 비행

> 셀룰러 모뎀과 Fleet Manager VPN으로 UAVcast-Pro 드론을 4G/LTE에서 비행하고, 텔레메트리와 실시간 영상을 QGroundControl 또는 Mission Planner로 받습니다.

이 가이드는 드론을 작업대에서 이동통신망 위의 실제 비행까지 안내합니다. 양쪽이 이동통신 신호 범위 안에 있다면 QGroundControl 또는 Mission Planner에서 텔레메트리와 실시간 영상을 볼 수 있습니다. UAVcast-Pro 라이선스에 포함된 [Fleet Manager](https://docs.uavmatrix.com/ko/fleet-manager/)의 VPN을 사용하므로, 어느 쪽에도 공인 IP나 포트 포워딩이 필요하지 않습니다.

**소요 시간:** 약 1시간. **준비물:**

- 동반 컴퓨터(Raspberry Pi 4 또는 5, 또는 다른 [지원 보드](https://docs.uavmatrix.com/ko/reference/supported-hardware/))에 UAVcast-Pro를 [설치](https://docs.uavmatrix.com/ko/get-started/installation/)하고 [라이선스를 활성화](https://docs.uavmatrix.com/ko/get-started/license-activation/)한 것.
- MAVLink를 지원하는 비행 컨트롤러(ArduPilot 또는 PX4), USB 데이터 케이블 또는 TELEM 배선.
- USB 4G/LTE 모뎀과 데이터용 SIM. 문제를 줄이려면 먼저 휴대폰에서 SIM PIN을 끄세요.
- 영상을 원한다면 카메라.
- QGroundControl 또는 Mission Planner가 설치된 노트북과 [Tailscale 클라이언트](https://tailscale.com/download).
- 소유자 또는 관리자 권한이 있는 [Fleet Manager 조직](https://docs.uavmatrix.com/ko/fleet-manager/set-up-organization/).

> **가시권 밖 비행 규칙**
>
> 대부분의 국가에서 가시권 밖 비행(BVLOS)에는 허가가 필요합니다. UAVcast-Pro는 데이터 연결만 제공합니다. 운용 승인, 위험성 평가, 페일세이프 구성은 운영자의 책임입니다.

## 전체 구조

```text
비행 컨트롤러 ──USB/UART── UAVcast-Pro ──4G──► 인터넷 ──► 노트북
                                │                           │
                                └──── Fleet Manager VPN ────┘
                  텔레메트리와 영상은 스트림 바인딩의 포트로 전송
```

드론은 MAVLink와 H.264 영상을 노트북의 VPN 주소로 보냅니다. VPN 덕분에 노트북은 4G 너머에서도 같은 로컬 네트워크에 있는 것처럼 드론에 닿습니다.

> **직접 VPN을 운영하고 싶나요?**
>
> Fleet Manager 대신 자체 ZeroTier 네트워크나 Tailscale tailnet을 쓸 수 있습니다. [VPN](https://docs.uavmatrix.com/ko/uavcast-pro/connectivity/vpn/)과 [Tailscale로 원격 접속](https://docs.uavmatrix.com/ko/guides/remote-access-tailscale/)을 보세요. 아래의 1, 2, 7~9단계는 그대로 따르면 됩니다.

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

## 3. Fleet Manager에서 VPN 켜기

Fleet Manager에서 **네트워크**를 여세요. **VPN 네트워크 사용**이 보이면 선택하세요. 이렇게 하면 조직의 사설 네트워크가 만들어집니다. [네트워크와 VPN](https://docs.uavmatrix.com/ko/fleet-manager/network/)을 보세요.

## 4. 드론 페어링과 VPN 연결

1. UAVcast-Pro에서 **관리 → 플리트 관리**로 가서 **Fleet Manager에 연결**을 선택하세요. 8자리 코드를 적어 두세요.
2. Fleet Manager에서 **편대 → 장치 페어링**으로 가서 코드를 입력하고 장치를 확인하세요.
3. **VPN 연결** 단계에서 **이 UAV에 VPN 사용**을 체크한 채로 두고 **페어링 완료**를 선택하세요.
4. 드론은 **네트워크 → 연결된 장치**에 **UAV** 유형과 `100.x.y.z` 주소로 나타납니다.

전체 과정은 [Fleet Manager에 첫 드론 추가하기](https://docs.uavmatrix.com/ko/fleet-manager/pair-uav/)를 보세요.

## 5. 노트북을 VPN에 연결

1. 노트북에 Tailscale을 설치하세요. Tailscale 계정은 필요 없습니다. Fleet Manager가 자체 VPN 서버를 운영하기 때문입니다.
2. Fleet Manager에서 **네트워크 → 장치**의 **장치 연결** 아래 **GCS 연결 명령**을 복사하고, 노트북에서 관리자 권한으로 실행하세요(macOS와 Linux에서는 `sudo`).
3. 노트북이 **연결된 장치**에 나타납니다. **유형** 열에서 **설정**을 선택하고, **지상 관제소 (GCS)** 옵션을 고른 다음 **설정 완료**를 선택하세요.
4. 테스트: 노트북에서 `ping <drone VPN IP>`를 실행하세요. 이제 `http://<drone VPN IP>/`로 드론의 웹 인터페이스를 열 수 있습니다.

자세한 내용과 스크린샷은 [지상국 연결](https://docs.uavmatrix.com/ko/fleet-manager/connect-gcs/)을 보세요.

## 6. 텔레메트리와 영상을 노트북으로 보내기

1. Fleet Manager에서 **네트워크 → 스트림 바인딩**으로 가서 **바인딩 추가**를 선택하세요.
2. 드론과 노트북을 고른 다음 **바인딩 만들기**를 선택하세요. Fleet Manager가 목적지를 드론에 보내며, 목적지는 드론의 **지상국** 페이지에 구름 모양 아이콘과 함께 나타납니다.
3. 바인딩의 영상과 텔레메트리 포트는 **포트** 열에서 확인하세요. 노트북에 연결된 첫 드론이라면 기본값인 `5600`과 `14550`입니다.
4. 노트북의 방화벽에서 해당 포트의 들어오는 UDP를 허용하세요(명령은 [지상국에 영상이 없을 때 (점검 3)](https://docs.uavmatrix.com/ko/troubleshooting/no-video-in-gcs/#check-3)를 참고하세요).

## 7. 카메라 시작

1. **카메라 → 카메라 설정**을 여세요. **카메라를 사용할까요?** 옵션을 **예**로 설정하고 **카메라 선택**에서 카메라를 고르세요.
2. LTE에서는 **해상도**를 1280×720으로, **FPS를 선택하세요**에서 15–20을, **비트레이트:** 값은 약 1000–1500 kbps로 시작하세요.
3. 설정은 바꾸는 즉시 저장됩니다. 카메라가 아직 실행 중이 아니면 **시작**을 누르세요.

## 8. 지상국 열기

- **QGroundControl**은 UDP 14550에 스스로 연결합니다. 영상을 보려면 영상 설정에서 **소스**를 **UDP h.264 Video Stream**으로 설정하고, 바인딩의 영상 포트를 입력하세요.
- **Mission Planner**: **UDP**를 고르고, **연결**을 누른 다음 바인딩의 텔레메트리 포트를 입력하세요. 영상은 [Mission Planner](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/mission-planner/) 페이지에 나온 대로 GStreamer 소스를 설정하세요.

## 9. 비행 전에 4G에서 테스트

1. 동반 컴퓨터의 Wi-Fi를 끄거나, 드론을 Wi-Fi에서 멀리 옮겨 모뎀만 경로가 되도록 하세요.
2. **대시보드**를 확인하세요: **셀룰러** 연결됨, **VPN** 연결됨, **지상국** *전송 중*, **영상** 실행 중.
3. 가능하면 이륙 장소에서 10분 동안 지상에서 링크를 지켜보세요. 영상이 멈추거나 텔레메트리가 끊기는 곳이 있는지 확인하세요.
4. **비행 컨트롤러 → 연결**에서 **GCS 페일세이프 정보**를 확인하세요. **경고 - 페일세이프 꺼짐**이 표시되면 비행 컨트롤러에서 GCS 페일세이프를 켜고 동작을 고르세요(ArduPilot: Plane은 `FS_GCS_ENABL`, Copter는 `FS_GCS_ENABLE`, PX4는 `NAV_DLL_ACT`). 그래야 링크가 끊겼을 때 드론이 스스로 대응합니다.

> **모든 비행 녹화**
>
> **카메라 → 녹화 → 설정**에서 **기체가 무장되면 자동으로 녹화**를 켜세요. 나중에 다시 볼 수 있도록 모든 비행의 영상과 텔레메트리 로그를 얻습니다: [비행을 녹화하고 다시 보기](https://docs.uavmatrix.com/ko/guides/recording-flight-review/).

> **UAVnet 서비스 종료 예정**
>
> UAVnet은 UAVmatrix가 호스팅하는 ZeroTier 컨트롤러입니다. Fleet Manager로 대체하기 위해 서비스를 종료할 예정입니다. 현재 드론이 UAVnet 네트워크를 쓰고 있다면, 위에서 설명한 대로 드론을 Fleet Manager VPN으로 옮기세요.

## 다음 단계

- [여러 지상국으로 스트리밍](https://docs.uavmatrix.com/ko/guides/multiple-ground-stations/)
- [NTRIP 캐스터에서 RTK 보정 데이터 추가하기](https://docs.uavmatrix.com/ko/guides/rtk-ntrip-caster/)
- 여러 대의 드론을 관리하나요? [Fleet Manager로 드론 편대 등록](https://docs.uavmatrix.com/ko/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/ko/guides/bvlos-4g/

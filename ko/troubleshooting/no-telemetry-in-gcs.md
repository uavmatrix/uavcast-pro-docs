# QGroundControl이나 Mission Planner에 텔레메트리가 없을 때

> UAVcast-Pro에서 비행 컨트롤러가 연결됨으로 나오는데 QGroundControl이나 Mission Planner가 계속 기다리나요? 텔레메트리 사용, IP, UDP 14550, VPN을 확인하세요.

UAVcast-Pro에는 비행 컨트롤러가 **연결됨**으로 나오는데, QGroundControl에는 *Waiting for vehicle connection*이, Mission Planner에는 *No heartbeat packets received* 시간 초과가 나타납니다. 드론은 비행 컨트롤러의 신호를 듣고 있지만, 텔레메트리가 지상국까지 도달하지 않는 상태입니다.

UAVcast-Pro 자체에 **하트비트 없음**이 나오면 먼저 [MAVLink 하트비트가 없을 때](https://docs.uavmatrix.com/ko/troubleshooting/no-mavlink-heartbeat/)를 해결하세요.

| 보이는 증상 | 가능한 원인 | 시작 위치 |
| --- | --- | --- |
| 대시보드: 지상국 설정된 항목 없음, 또는 전송 안 함 | 대상이 없거나, 텔레메트리 사용이 꺼져 있음 | [점검 1](https://docs.uavmatrix.com/ko/troubleshooting/no-telemetry-in-gcs/#check-1) |
| 대시보드에는 전송 중으로 나오지만 지상국에는 아무것도 보이지 않음 | 잘못된 IP, 방화벽, 또는 지상국이 다른 포트를 듣고 있음 | [점검 2](https://docs.uavmatrix.com/ko/troubleshooting/no-telemetry-in-gcs/#check-2) |
| Wi-Fi에서는 됐지만 4G에서는 아무것도 없음 | 대상이 VPN IP 대신 로컬 IP임 | [점검 3](https://docs.uavmatrix.com/ko/troubleshooting/no-telemetry-in-gcs/#check-3) |
| TCP 5760으로 연결했는데 업데이트 후 안 됨 | TCP 5760은 v6.5.0에서 닫힘 | [점검 4](https://docs.uavmatrix.com/ko/troubleshooting/no-telemetry-in-gcs/#check-4) |
| 텔레메트리는 보이지만 명령과 모드 변경이 동작하지 않음 | 이 대상에 읽기 전용이 켜져 있음 | [점검 5](https://docs.uavmatrix.com/ko/troubleshooting/no-telemetry-in-gcs/#check-5) |

## 점검 1: 텔레메트리가 전송되고 있나요?

1. **대시보드**를 열고 상태 카드의 **지상국** 행을 읽으세요.

   - **설정된 항목 없음**: 대상이 없습니다. 2단계에서 추가하세요.
   - **전송 안 함**: 대상은 있지만 아무것도 나가지 않습니다.
   - **Sending to … · n packets/s**: 텔레메트리가 드론에서 나가고 있습니다. 점검 2로 넘어가세요.

2. **지상국**으로 가세요. 목록이 비어 있으면 **대상 추가**를 누르세요.

3. 컴퓨터의 카드에서 **엔드포인트 사용**과 **텔레메트리 사용**을 켜세요. 새 대상에서는 영상과 텔레메트리가 모두 꺼져 있습니다.

4. 컴퓨터의 IPv4 주소를 **대상 IP 또는 호스트**에 입력하고, **텔레메트리 포트**는 `14550`으로 두세요.

![대상의 텔레메트리 영역. 텔레메트리 사용이 켜져 있고 읽기 전용은 꺼져 있음](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--telemetry-enabled.webp)

*지상국: 텔레메트리 사용이 켜진 대상.*

> **잘못된 주소는 건너뜁니다**
>
> UAVcast-Pro는 `192.168.1.10`처럼 IPv4 주소만 받습니다. 호스트 이름을 저장하려고 하면 *Enter a valid IPv4 address, for example 192.168.1.10.* 메시지가 나옵니다. 없거나 잘못된 주소는 텔레메트리 라우터에서 제외되며, 비행 컨트롤러 페이지의 **연결 확인**에 그 항목이 나타납니다.

## 점검 2: 지상국이 듣고 있는지 확인

UAVcast-Pro는 설정한 주소와 포트로 UDP를 통해 MAVLink를 보냅니다. 지상국이 그 포트를 듣고 있어야 합니다.

- **QGroundControl**은 기본적으로 UDP 14550을 듣습니다. **텔레메트리 포트**를 바꿨다면, **Application Settings → Comm Links**에서 같은 포트의 UDP 통신 링크를 추가하세요.
- **Mission Planner**: 오른쪽 위의 연결 드롭다운에서 **UDP**를 고르고, **Connect**를 누른 뒤 포트 `14550`을 사용하세요.
- 포트는 한 프로그램만 들을 수 있습니다. MAVProxy, 두 번째 QGroundControl, 14550을 쓸 수 있는 다른 도구를 닫으세요.
- 방화벽에서 수신 UDP 14550을 허용하세요. 명령은 [지상국에 영상이 없음](https://docs.uavmatrix.com/ko/troubleshooting/no-video-in-gcs/#check-3)의 점검 3에 있습니다.

## 점검 3: 4G에서는 VPN 주소 사용

4G에서는 드론이 `192.168.1.20` 같은 로컬 주소에 닿을 수 없습니다. 컴퓨터의 VPN 주소(Fleet Manager VPN, Tailscale 또는 ZeroTier)를 **대상 IP 또는 호스트**에 입력하세요.

컴퓨터에서 드론의 VPN 주소로 ping을 보내세요. ping이 실패하면 VPN이 문제입니다. [VPN은 연결됐지만 드론에 닿지 않음](https://docs.uavmatrix.com/ko/troubleshooting/vpn-cant-reach-drone/)을 참고하세요.

## 점검 4: TCP 5760은 더 이상 동작하지 않음

v6.5.0부터 텔레메트리 라우터는 5760 포트의 TCP 연결을 받지 않습니다. 따라서 추가하고 켜 둔 지상국만 데이터를 받습니다. 이전에 TCP 5760으로 Mission Planner를 연결했다면, 컴퓨터를 대상으로 추가하고 대신 UDP로 연결하세요.

## 점검 5: 명령이 무시됨

텔레메트리는 보이는데 무장, 모드 변경, 미션 업로드가 동작하지 않는다면, 이 대상의 **읽기 전용**을 확인하세요. 읽기 전용은 기체를 바꾸는 모든 동작(명령, 모드 변경, 매개변수와 미션 쓰기)을 막습니다. 그러면 지상국은 보기만 할 수 있습니다. 이 동작은 UAVcast-Pro 6.5.3부터 적용됩니다. 이전 버전에서는 **읽기 전용**이어도 매개변수 쓰기가 막히지 않습니다. 이 모드에서는 일부 요청에 응답이 없으므로, 지상국이 경고를 표시하기도 합니다.

## 그래도 아무것도 없나요?

**Mavlink 관리자**를 선택한 상태로 [로그를 내려받아](https://docs.uavmatrix.com/ko/troubleshooting/collect-logs/) **[support@uavmatrix.com](mailto:support@uavmatrix.com)**으로 보내세요. 사용 중인 지상국과 그 IP 주소도 함께 알려 주세요.

관련 문서: [지상국](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/) · [포트와 프로토콜](https://docs.uavmatrix.com/ko/reference/ports-and-protocols/)

Source: https://docs.uavmatrix.com/ko/troubleshooting/no-telemetry-in-gcs/

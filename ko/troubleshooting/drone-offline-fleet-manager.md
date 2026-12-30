# Fleet Manager에서 드론이 오프라인으로 표시됨

> Fleet Manager에서 페어링된 UAV가 오프라인이나 재페어링 필요로 나오나요? 드론의 인터넷, 8883번 포트, UAVcast-Pro의 플리트 관리, 라이선스를 확인하세요.

UAV는 페어링되어 있지만, Fleet Manager는 이를 **오프라인**으로 표시합니다(편대 지도에서 회색). 텔레메트리가 멈춰 있거나, **재페어링 필요** 배지가 붙어 있을 수 있습니다.

Fleet Manager는 20초 동안 UAV에서 아무 신호도 받지 못하면 그 UAV를 오프라인으로 표시합니다. 드론은 자체 인터넷 연결을 통해 암호화된 MQTT 연결로 Fleet Manager와 통신합니다.

| 보이는 증상 | 가능한 원인 | 시작 위치 |
| --- | --- | --- |
| 오프라인이고, UAVcast-Pro 플리트 관리에 연결 끊김으로 표시됨 | 드론에 인터넷이 없거나 8883번 포트가 차단됨 | [점검 1](https://docs.uavmatrix.com/ko/troubleshooting/drone-offline-fleet-manager/#check-1) |
| 재페어링 필요 배지 또는 This UAV must be re-paired 메시지 | 드론에 이전 인증서가 있음 | [점검 2](https://docs.uavmatrix.com/ko/troubleshooting/drone-offline-fleet-manager/#check-2) |
| UAVcast-Pro를 다시 설치하거나 초기화한 직후 오프라인 | 드론에서 페어링이 제거됨 | [점검 3](https://docs.uavmatrix.com/ko/troubleshooting/drone-offline-fleet-manager/#check-3) |
| 온라인이지만 위치나 배터리 정보가 없음 | 비행 컨트롤러가 UAVcast-Pro에 연결되지 않음 | [점검 4](https://docs.uavmatrix.com/ko/troubleshooting/drone-offline-fleet-manager/#check-4) |

## 점검 1: 드론의 Fleet Manager 연결

1. 드론의 UAVcast-Pro를 열고 **플리트 관리**로 가세요. **Fleet 연결**에 **연결됨** 또는 **연결 끊김**이 나오고, **마지막 연결** 시각도 보입니다.
2. **연결 끊김**이면 드론에 인터넷이 있는지 확인하세요. 대시보드의 **셀룰러** 행을 보거나, 장치에서 `curl -I https://fleet-manager.uavmatrix.com`을 실행하세요. 먼저 [4G 모뎀은 연결됐지만 인터넷이 안 될 때](https://docs.uavmatrix.com/ko/troubleshooting/modem-no-internet/)를 따라 연결을 고치세요.
3. 드론은 **8883번 포트로의 아웃바운드 TCP 연결**(TLS 위의 MQTT)을 열 수 있어야 합니다. 일부 회사 네트워크, 공용 Wi-Fi, 일부 IoT SIM 요금제는 웹 포트만 허용합니다. 다른 네트워크를 쓰거나, 통신사에 8883번 포트 개방을 요청하세요.
4. `date`로 장치의 날짜와 시간을 확인하세요. 연결은 인증서를 쓰므로, 시계가 틀린 장치에서는 실패합니다.
5. 드론의 라이선스가 아직 활성 상태인지 확인하세요(**애플리케이션 → 라이선스 관리자**).

## 점검 2: 재페어링 필요

Fleet Manager는 드론이 연결하는 방식을 바꿨습니다. 그 전에 페어링된 UAV는 한 번 더 페어링해야 합니다. 잃는 것은 없습니다. UAV는 이름과 기록을 그대로 유지하며, Fleet Manager에서 따로 제거할 필요도 없습니다.

1. 드론의 UAVcast-Pro에서 **플리트 관리**를 열고 **Fleet 연결 해제**를 누른 뒤 확인하세요.
2. **Fleet Manager에 연결**을 누르세요. 카운트다운과 함께 8자리 **페어링 코드**가 나타납니다.
3. Fleet Manager에서 **편대 → 장치 페어링**으로 가서 조직을 고르고 코드를 입력하세요.

## 점검 3: 드론이 페어링을 잃음

데이터베이스를 초기화한 재설치, **데이터베이스 초기화**, 또는 **Fleet 연결 해제**는 드론의 페어링을 지우므로 드론이 보고를 멈춥니다. 점검 2처럼 다시 페어링하세요. 같은 조직으로 페어링하면 기존 UAV 항목을 다시 사용합니다.

## 점검 4: 온라인이지만 텔레메트리가 없음

위치, 배터리, 비행 모드는 비행 컨트롤러에서 옵니다. UAV가 온라인인데 이 항목들이 비어 있다면, UAVcast-Pro가 비행 컨트롤러의 신호를 듣지 못하는 것입니다. [MAVLink 하트비트가 없을 때](https://docs.uavmatrix.com/ko/troubleshooting/no-mavlink-heartbeat/)를 참고하세요.

## 그래도 오프라인인가요?

드론에서 **모든 로그**를 선택한 상태로 [로그를 내려받고](https://docs.uavmatrix.com/ko/troubleshooting/collect-logs/), UAV 이름과 조직을 함께 **[support@uavmatrix.com](mailto:support@uavmatrix.com)**으로 보내세요. 더 많은 Fleet Manager 문제는 [Fleet Manager 문제 해결](https://docs.uavmatrix.com/ko/fleet-manager/troubleshooting/)에 있습니다.

관련 문서: [UAVcast-Pro의 Fleet Manager 페어링](https://docs.uavmatrix.com/ko/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/ko/troubleshooting/drone-offline-fleet-manager/

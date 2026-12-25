# Fleet Manager

> UAVmatrix Fleet Manager는 UAVcast-Pro 드론 전체를 하나의 실시간 지도에 보여 주며, 원격 제어, 미션, 지상국으로의 VPN 스트리밍, 팀 역할을 제공합니다.

UAVmatrix Fleet Manager는 [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/)에서 열리는 웹 앱으로, 여러 드론을 한곳에서 운영하는 데 쓰입니다. UAVcast-Pro를 실행하는 드론이라면 모두 조직에 페어링할 수 있습니다. 페어링하고 나면 드론을 실시간 지도에서 보고, 터미널을 열고, 명령을 보내고, 미션을 업로드하며, 드론의 영상과 텔레메트리를 파일럿이 쓰는 지상국으로 보낼 수 있습니다.

![통계 카드, UAV 상태 목록, 최근 활동이 보이는 Fleet Manager 대시보드](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard.webp)

*대시보드: 통계 카드, UAV 상태 목록, 여러 팀 구성원의 최근 활동.*

## 할 수 있는 일

[첫 드론 추가하기8자리 코드로 UAVcast-Pro 드론을 약 2분 안에 페어링하세요.](https://docs.uavmatrix.com/ko/fleet-manager/pair-uav/)[플릿을 실시간으로 추적상태 원, 5분 경로, 따라가기 모드와 함께 모든 드론을 한 지도에 표시합니다.](https://docs.uavmatrix.com/ko/fleet-manager/map/)[드론 원격 제어브라우저에서 비행 모드, 무장과 무장 해제, 미션, 비행 전 캘리브레이션을 실행하세요.](https://docs.uavmatrix.com/ko/fleet-manager/fleet/remote-control/)[지상국으로 스트리밍여러 드론의 영상과 MAVLink를 VPN을 통해 QGroundControl이나 Mission Planner로 보내세요.](https://docs.uavmatrix.com/ko/fleet-manager/network/stream-bindings/)[팀 구성원 초대조직마다 소유자, 관리자, 뷰어 역할을 지정합니다.](https://docs.uavmatrix.com/ko/fleet-manager/team/)[미션 계획웨이포인트를 그리고, 조직용으로 미션을 저장하고, 어떤 드론에든 업로드하세요.](https://docs.uavmatrix.com/ko/fleet-manager/missions/)

## 전체 구조

Fleet Manager는 비행 컨트롤러와 직접 통신하지 않습니다. 드론의 동반 컴퓨터에서 실행되는 UAVcast-Pro가 그 역할을 맡고, Fleet Manager와 암호화된 연결 하나를 유지합니다:

1. **페어링.** UAVcast-Pro가 Fleet Manager에 페어링 코드를 요청합니다. 그 코드를 Fleet Manager에 입력하세요. 그러면 Fleet Manager가 드론에 전용 클라이언트 인증서를 발급합니다.
2. **제어 채널.** 드론은 그 인증서로 인증한 뒤, TLS를 통해 포트 **8883**으로 Fleet Manager의 MQTT 브로커에 연결합니다. 텔레메트리, 하트비트, 명령, 터미널 세션, UAVcast-Pro 웹 인터페이스의 원격 접속이 모두 이 연결을 통해 오갑니다. 드론이 항상 밖으로 먼저 연결하므로 NAT와 이동통신망에서도 동작합니다.
3. **데이터 채널 (선택 사항).** 지상국으로 가는 영상과 MAVLink는 조직의 비공개 VPN을 통해 기기 간에 직접 전달됩니다. 이 VPN은 Fleet Manager가 운영하는 WireGuard 네트워크입니다. VPN이 없어도 Fleet Manager는 드론을 표시하고 제어하지만, 스트림은 전달하지 않습니다.

## 주요 개념

| 용어 | Fleet Manager에서의 뜻 |
| --- | --- |
| **조직** | 회사나 팀입니다. 드론, 미션, VPN 네트워크, 구성원은 모두 하나의 조직에 속합니다. 사용자는 조직 하나를 소유할 수 있고, 원하는 만큼 다른 조직의 구성원이 될 수도 있습니다. |
| **UAV** | UAVcast-Pro를 실행하는 드론(또는 로버, 보트나 다른 기체)입니다. 한 번에 한 조직에만 페어링됩니다. Fleet Manager는 UAVcast-Pro가 동반 컴퓨터의 CPU 시리얼과 부팅 디스크로 만든 장치 ID로 드론을 식별합니다. 그래서 재부팅이나 네트워크 변경이 있어도 같은 드론으로 인식됩니다. |
| **페어링** | UAVcast-Pro가 표시하는 8자리 코드로 UAV를 조직에 연결하는 것입니다. 코드는 5분 동안 유효합니다. |
| **지상국 (GCS)** | QGroundControl, Mission Planner 등을 실행하는 노트북이나 PC이며, 스트림을 받을 수 있도록 조직의 VPN에 참여해 있습니다. |
| **스트림 바인딩** | “이 UAV의 영상과 텔레메트리를 저 지상국으로 보내라”는 규칙입니다. 바인딩마다 UDP 포트가 따로 있으므로, 지상국 한 대가 드론 여러 대를 동시에 받을 수 있습니다. |
| **역할** | 조직마다 정하는 **소유자**, **관리자** 또는 **뷰어**입니다. 뷰어는 보기만 할 수 있고, 관리자와 소유자는 페어링, 제어, 설정을 할 수 있습니다. [역할과 권한](https://docs.uavmatrix.com/ko/fleet-manager/team/roles-and-permissions/)을 참고하세요. |
| **라이선스와 좌석** | 페어링된 UAV마다 조직 구성원이 소유한 활성 UAVcast-Pro 라이선스가 필요합니다. 팀 구성원은 좌석을 차지하지 않습니다. [라이선스](https://docs.uavmatrix.com/ko/fleet-manager/licenses/)를 참고하세요. |
| **상태와 알림** | 지도와 편대 목록에 나오는 온라인, 오프라인, MAVLink 없음, GPS 경고와 시스템 공지입니다. [상태 표시와 알림](https://docs.uavmatrix.com/ko/fleet-manager/alerts-and-status/)을 참고하세요. |

## 준비물

Fleet Manager는 UAVcast-Pro 라이선스에 포함되어 있습니다. 별도 구독도, 추가 좌석도 필요 없습니다.

> Fleet Manager는 UAVcast-Pro 라이선스에 포함됩니다. 페어링하는 드론마다 라이선스가 하나씩 필요합니다.
>
> [UAVcast-Pro 구매](https://uavmatrix.com/ko/checkout) · [요금제와 가격 보기](https://uavmatrix.com/ko/products)

- UAVmatrix 계정 ([uavmatrix.com](https://uavmatrix.com/)에서 라이선스를 구매할 때 쓰는 계정과 같습니다).
- UAVcast-Pro가 설치되고 라이선스가 활성화된 동반 컴퓨터가 최소 한 대. [설치](https://docs.uavmatrix.com/ko/get-started/installation/)와 [라이선스 활성화](https://docs.uavmatrix.com/ko/get-started/license-activation/)를 참고하세요.
- 드론의 인터넷 연결에서 아웃바운드 HTTPS(443)와 TCP **8883**이 열려 있어야 합니다.

## 시작하기

1. [조직 설정하기](https://docs.uavmatrix.com/ko/fleet-manager/set-up-organization/)
2. [첫 드론 추가하기](https://docs.uavmatrix.com/ko/fleet-manager/pair-uav/)
3. [지상국 연결하기](https://docs.uavmatrix.com/ko/fleet-manager/connect-gcs/)
4. [팀 구성원 초대](https://docs.uavmatrix.com/ko/fleet-manager/team/)

Source: https://docs.uavmatrix.com/ko/fleet-manager/

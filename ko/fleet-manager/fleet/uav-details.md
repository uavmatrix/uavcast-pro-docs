# UAV 세부 정보

> 드론 페이지에서 실시간 텔레메트리와 동반 컴퓨터 상태를 확인하고, SSH 터미널과 MAVLink 로그를 열고, 재부팅하거나 드론을 제거하세요.

드론마다 전용 페이지가 있습니다. [편대](https://docs.uavmatrix.com/ko/fleet-manager/fleet/) 카드의 **세부 정보**, 대시보드, 또는 페어링이 끝날 때 나오는 **UAV 보기**로 열 수 있습니다.

헤더에는 이름, 실시간 상태 배지, 필요하면 **재페어링 필요**, 조직, 장치 **ID**, **마지막 접속**이 표시됩니다. 소유자와 관리자에게는 **이름 바꾸기**와 **제거**도 나타납니다.

페이지에는 탭이 네 개 있습니다: **개요**, **터미널**, **로그**, **동작**.

## 개요

실시간 데이터이며, 도착하는 대로 브라우저에 표시됩니다.

![UAVcast 애플리케이션 카드와 MAVLink / 비행 컨트롤러 카드가 있는 UAV 세부 정보의 개요 탭](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail.webp)

*AUTO 모드로 무장된 VTOL의 개요 탭. CPU 온도, CPU, 메모리, 디스크가 있는 UAVcast 애플리케이션 카드와, 배터리, GPS, 고도, 방위가 있는 MAVLink / 비행 컨트롤러 카드.*

**UAVcast 애플리케이션**에는 동반 컴퓨터 정보가 나옵니다. 연결 상태(**연결됨**, **데이터 대기 중...** 또는 **연결 중...**), **호스트 이름**, **가동 시간**, **CPU 온도**, **CPU**, **메모리**와 **디스크** 사용량, UAVcast-Pro 서비스와 그 상태, 드론의 네트워크 주소(LAN과 VPN)가 있습니다. 또한 [UAVcast-Pro를 원격으로 열기](https://docs.uavmatrix.com/ko/fleet-manager/fleet/remote-uavcast/) 버튼, 즉 **프록시로 열기**와 드론이 VPN에 있을 때 나타나는 **VPN으로 열기**도 있습니다.

**MAVLink / 비행 컨트롤러**에는 비행 컨트롤러가 보고하는 내용이 나옵니다: **무장됨** 또는 **무장 해제됨**, **페일세이프**와 **GCS 페일세이프** 표시, **배터리**, **GPS**(위성 수와 위치 고정 상태), **고도**, **방위**.

> **더운 날에는 CPU 온도를 확인하세요**
>
> 과열된 Raspberry Pi는 속도가 떨어지고, 영상이 가장 먼저 영향을 받습니다. 비행 중 **CPU 온도**가 올라가면 [저전압과 스로틀링](https://docs.uavmatrix.com/ko/troubleshooting/undervoltage-and-throttling/)을 참고하세요.

### 연결된 지상국

카드 아래의 **연결된 지상국**에는 이 드론의 스트림을 받는 지상국이 나열됩니다. **영상**과 **텔레메트리** 스위치, **일시정지** / **재개** 버튼이 있습니다. **GCS 추가**(소유자와 관리자)를 누르면 다른 지상국을 이 드론에 연결합니다. 이때 **네트워크 → 스트림 바인딩**에서 만드는 것과 같은 스트림 바인딩이 생성되고, 그 지상국의 빈 포트 중 다음 포트가 배정되며, 새 대상 정보가 드론에 전송됩니다. [스트림 바인딩](https://docs.uavmatrix.com/ko/fleet-manager/network/stream-bindings/)을 참고하세요.

## 터미널

Fleet Manager의 암호화된 연결을 통해 브라우저에서 동반 컴퓨터에 SSH로 접속합니다. 포트 포워딩과 VPN은 필요 없습니다. 소유자와 관리자만 쓸 수 있으며, 드론이 온라인이어야 합니다.

**연결**을 선택하면 셸이 열립니다. 빠른 명령 버튼을 누르면 자주 쓰는 점검이 바로 실행됩니다: `df -h`, `free -h`, `top -bn1`, `ip a`, `ip r`, `uptime`, `dmesg`, `ps aux`. **연결 해제**를 누르면 세션이 닫힙니다.

![df -h 출력과 빠른 명령 버튼이 보이는 SSH 세션이 있는 터미널 탭](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--terminal.webp)

*현장 드론에 연결된 터미널 탭. df -h 빠른 명령을 실행한 뒤의 모습입니다.*

> **이것은 기체에서 실행되는 실제 셸입니다**
>
> 터미널은 동반 컴퓨터에서 돌아가는 실제 셸입니다. 드론이 공중에 있을 때 서비스나 네트워크를 다시 시작하면 텔레메트리와 영상이 끊길 수 있습니다. 명령이 무엇을 하는지 확실히 알지 못한다면 지상에서만 사용하세요.

## 로그

드론이 Fleet Manager로 보내는 텔레메트리와 하트비트 메시지를 실시간으로 볼 수 있습니다. **텔레메트리**와 **하트비트** 필터, **자동 스크롤**, **일시정지**, 지우기가 있습니다. **로그 다운로드**를 누르면 화면에 보이는 내용이 텍스트 파일(`mavlink-log-<id>-<time>.txt`)로 저장됩니다. 이 파일을 티켓 번호와 함께 지원팀에 이메일로 보내면 유용합니다(티켓에는 이미지만 첨부할 수 있습니다).

이것은 실시간 로그이며, 비행 로그 보관본이 아닙니다. Fleet Manager는 [비행 기록](https://docs.uavmatrix.com/ko/fleet-manager/map/flight-history/)용 텔레메트리를 저장하지만, DataFlash나 `.tlog` 파일은 저장하거나 내보내지 않습니다. 이런 파일은 비행 컨트롤러와 지상국 소프트웨어에 남아 있습니다.

![텔레메트리와 하트비트 항목이 스크롤되는 로그 탭과 텔레메트리, 하트비트, 자동 스크롤 스위치](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--logs.webp)

*TELEMETRY와 HEARTBEAT 항목을 스트리밍하는 로그 탭. 텔레메트리, 하트비트, 자동 스크롤이 켜져 있습니다.*

## 동작

**시스템 작업**에는 **재부팅**(동반 컴퓨터 다시 시작)과 **종료**(동반 컴퓨터 전원 끄기)가 있습니다. 둘 다 드론이 온라인이어야 합니다. 확인하려면 동작 이름을 직접 입력하세요.

이 동작은 동반 컴퓨터에만 적용되며 비행 컨트롤러에는 영향을 주지 않습니다. 종료는 원격으로 되돌릴 수 없습니다. 누군가 드론의 전원을 껐다 켜야 합니다.

![시스템 작업 카드와 재부팅, 종료 버튼이 있는 동작 탭](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--actions.webp)

*동작 탭. 동작 이름을 입력해 확인하라고 묻는 창이 열려 있습니다.*

## 이름 바꾸기

**이름 바꾸기**를 선택하고 **UAV 편집**에 새 이름을 입력한 뒤 저장하세요. 드론이 온라인이면 이름이 UAVcast-Pro에 동기화됩니다.

## 제거

**제거**를 누르면 드론이 조직에서 삭제되고 페어링이 해제됩니다. [드론 재페어링, 제거, 이전](https://docs.uavmatrix.com/ko/fleet-manager/fleet/remove-or-transfer/)을 참고하세요.

Source: https://docs.uavmatrix.com/ko/fleet-manager/fleet/uav-details/

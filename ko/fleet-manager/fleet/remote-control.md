# 원격 제어

> Fleet Manager의 UAV 제어판에서 비행 모드를 바꾸고, 무장과 무장 해제를 하고, 미션을 실행하고, 비행 전 캘리브레이션을 안전 점검과 함께 시작하세요.

**UAV 제어판**은 Fleet Manager의 암호화된 연결을 거쳐 UAVcast-Pro로 비행 컨트롤러에 명령을 보냅니다. 드론이 가진 인터넷 연결이라면 4G를 포함해 어떤 연결으로도 동작하며, VPN은 필요하지 않습니다.

[편대](https://docs.uavmatrix.com/ko/fleet-manager/fleet/) 카드의 **운용**을 누르거나, [편대 지도](https://docs.uavmatrix.com/ko/fleet-manager/map/)에서 드론 팝업의 **제어**를 누르면 열 수 있습니다. 지도에서 여는 패널에는 **터미널**과 **로그** 탭도 있습니다.

![비행 모드, 미션, 동작 열이 있는 무장된 쿼드콥터용 UAV 제어판](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel.webp)

*LOITER 모드의 무장된 쿼드콥터용 UAV 제어판. 비행 모드에는 RTL, CIRCLE, LOITER 버튼이 있고, 미션에는 웨이포인트 18개짜리 측량 미션이 선택되어 있으며, 동작에는 무장과 무장 해제가 있습니다.*

명령은 **소유자**와 **관리자**만 보낼 수 있습니다. [역할과 권한](https://docs.uavmatrix.com/ko/fleet-manager/team/roles-and-permissions/)을 참고하세요.

> **원격 명령은 실제 기체를 움직입니다**
>
> Fleet Manager에서 보낸 명령은 지상국에서 보낸 것처럼 기체에 적용됩니다. 모든 비행에는 지상국이나 RC 송신기를 든 조종사가 직접 통제하도록 하고, 원격 운용과 가시권 밖(BVLOS) 운용에 관한 현지 규정을 따르세요. Fleet Manager는 감독과 운항 배정을 돕는 도구로 쓰고, 유일한 데이터 연결로 생각하지 마세요.

## 헤더

헤더에는 드론 상태, **무장됨**과 **페일세이프** 표시, **GCS 페일세이프** 배지, 지도 색상 선택기(**지도 색상 변경**과 **자동으로 되돌리기**)가 나옵니다. [UAV 페이지](https://docs.uavmatrix.com/ko/fleet-manager/fleet/uav-details/)로 가는 **세부 정보** 링크도 있습니다.

비행 컨트롤러의 GCS 페일세이프가 꺼져 있으면 패널에 경고가 뜹니다: **GCS 페일세이프가 활성화되지 않았습니다. GCS 페일세이프가 없으면 지상국과의 연결이 끊겼을 때 기체가 이륙 지점으로 복귀하지 않습니다.** 가시권을 벗어나 비행하기 전에 지상국 소프트웨어에서 페일세이프를 설정하세요(ArduPilot 파라미터 `FS_GCS_ENABLE`).

## 비행 모드

드롭다운에서 모드를 고르거나, 빠른 버튼 **RTL**, **CIRCLE**, **LOITER**를 쓰세요(로버에서는 **HOLD**). 모드를 바꿀 때마다 확인을 묻고, 위험한 모드일수록 확인이 더 엄격합니다:

| 확인 방식 | 모드 |
| --- | --- |
| 간단한 확인 ***MODE* 모드로 변경할까요?** | STABILIZE, ALT_HOLD, LOITER, POSHOLD, BRAKE, FLOWHOLD, HOLD, FBWA, FBWB, CRUISE, QHOVER, QLOITER, QSTABILIZE |
| 모드가 하는 일을 설명하는 확인 창 | AUTO, GUIDED, RTL, SMART_RTL, CIRCLE, FOLLOW, ZIGZAG, QRTL, TAKEOFF, AVOID_ADSB, ACRO, MANUAL |
| 모드 이름을 직접 입력해서 확인 | LAND, SPORT, AUTOTUNE, FLIP, DRIFT, THROW, QLAND, QACRO, AUTOROTATE |

![확인하려면 LAND를 입력하라고 묻는 모드 변경 확인 창](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--mode-confirm.webp)

*LAND 모드의 확인 창. 이 모드는 이름을 직접 입력해야 확인됩니다.*

모드 목록은 ArduPilot의 것입니다(Copter, Plane, Rover, Sub). PX4 비행 컨트롤러라면 지상국에서 모드를 바꾸세요.

## 미션

조직에 저장된 [미션](https://docs.uavmatrix.com/ko/fleet-manager/missions/)을 실행합니다:

- **미션 선택**에서 저장된 미션을 고릅니다. 카운터에는 현재 웨이포인트와 전체 웨이포인트 수가 표시됩니다(예: `3/18`). 아직 고르지 않았다면 **없음**이 나옵니다.
- **시작**을 누르면 먼저 드론에 있는 미션을 읽어 선택한 미션과 비교합니다. 두 미션이 다르면 **드론에 미션이 로드되지 않음** 창이 뜨고, 거기서 **업로드 후 시작**을 선택할 수 있습니다.
- **중지**, **읽기**(드론에서 미션 가져오기), **지우기**.

각 동작을 실행하기 전에 확인을 묻습니다.

## 동작

- **무장**과 **무장 해제**. 무장 창에는 다음 문구가 나옵니다: **UAV를 무장합니다. 무장하기 전에 모든 사람이 프로펠러에서 떨어져 있는지 확인하세요.** **강제 무장 (사전 무장 점검 무시)** 체크 박스는 작업대에서 테스트할 때만 선택하세요. 안전하지 않은 이륙을 막는 점검을 건너뛰기 때문입니다.
- **동작 선택... → 비행 전 캘리브레이션**은 자이로스코프를 보정하고 가속도계의 수평을 맞춥니다. 기체를 수평인 곳에 두고 완전히 정지시킨 다음 **캘리브레이션 시작**을 선택하세요.

![프로펠러 경고와 강제 무장 체크 박스가 있는 무장 확인 창](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--arm-confirm.webp)

*프로펠러 경고가 있고, 강제 무장(사전 무장 점검 무시) 체크 박스를 끈 상태의 무장 창.*

무장, 무장 해제, 비행 전 캘리브레이션은 드론에 UAVcast-Pro **6.3.0_rc13** 이상이 설치되어 있어야 합니다. 이전 버전에서는 패널에 **UAVcast 업그레이드 필요**가 표시됩니다. [업데이트](https://docs.uavmatrix.com/ko/get-started/updating/)를 참고하세요.

## 명령이 실행되지 않을 때

- 드론이 온라인이어야 합니다. 오프라인 드론에 보낸 명령은 실패합니다.
- Fleet Manager는 드론이 각 명령을 확인할 때까지 기다립니다. 비행 컨트롤러가 명령을 거부하면(예: 사전 무장 점검에 실패한 상태에서 무장할 때), 오류가 패널과 드론의 상태 메시지에 나타납니다.
- 비행 컨트롤러 메시지(사전 무장 실패, 모드 변경 등)는 지도의 드론 팝업과 [로그](https://docs.uavmatrix.com/ko/fleet-manager/fleet/uav-details/#logs) 탭에 표시됩니다.

휴대전화 크기 화면에서는 [간편 보기](https://docs.uavmatrix.com/ko/fleet-manager/lite-view/)를 참고하세요.

Source: https://docs.uavmatrix.com/ko/fleet-manager/fleet/remote-control/

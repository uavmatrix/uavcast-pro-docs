# 편대

> 편대 페이지에서 조직 내 모든 UAV의 실시간 상태, 배터리, 마지막 접속 시간을 확인하고, 드론을 페어링하거나 제어 패널을 여세요.

**편대** (사이드바 **편대 관리 → 편대**)에는 선택한 조직의 모든 UAV가 나열됩니다. 실시간으로 갱신되므로, [지도](https://docs.uavmatrix.com/ko/fleet-manager/map/) 옆 벽걸이 화면에 띄워 두고 보기 좋습니다.

![배터리와 마지막 접속 시간이 보이는 온라인, 오프라인 상태의 UAV 카드 목록이 있는 편대 페이지](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet.webp)

*UAV 46대가 있는 편대 페이지. 배터리 잔량이 보이는 온라인 카드와, 마지막 접속 시간이 표시된 흐린 오프라인 카드가 나옵니다.*

## UAV 카드

헤더에는 **UAV (n)** 표시가 나옵니다. 각 카드에는 다음 정보가 있습니다:

- **이름**과 상태 배지(**온라인**, **오프라인**, **페어링 중**).
- **배터리**는 퍼센트로 표시됩니다. 50% 미만이면 노란색, 20% 미만이면 빨간색으로 바뀝니다.
- **마지막 접속**은 상대 시간으로 표시됩니다. 오프라인 카드는 흐리게 보입니다.
- **재페어링 필요**는 드론을 한 번 더 페어링해야 할 때 나타납니다([드론 재페어링](https://docs.uavmatrix.com/ko/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone) 참고).

UAVcast-Pro에서 메시지를 **20초** 동안 받지 못하면 드론은 오프라인으로 간주됩니다. UAVcast-Pro는 5초마다 하트비트를 보냅니다.

카드마다 버튼이 두 개 있습니다:

- **운용**을 누르면 [제어 패널](https://docs.uavmatrix.com/ko/fleet-manager/fleet/remote-control/)이 열립니다. 비행 모드, 무장과 무장 해제, 미션을 다룹니다.
- **세부 정보**를 누르면 [UAV 페이지](https://docs.uavmatrix.com/ko/fleet-manager/fleet/uav-details/)가 열립니다. 실시간 텔레메트리, 터미널, 로그, 시스템 작업, 이름 바꾸기, 제거를 할 수 있습니다.

## 페이지의 버튼

- **장치 페어링**은 [페어링 마법사](https://docs.uavmatrix.com/ko/fleet-manager/pair-uav/)를 시작합니다. 소유자와 관리자만 쓸 수 있습니다.
- **새로고침**은 목록을 다시 불러옵니다.
- **장치가 더 필요하신가요?** 아래의 **요금제 보기**를 누르면 UAVmatrix 스토어가 열립니다. 거기서 UAVcast-Pro 라이선스를 더 살 수 있습니다. [라이선스](https://docs.uavmatrix.com/ko/fleet-manager/licenses/)를 참고하세요.

## 재페어링 배너

오래된 연결 인증서를 쓰는 드론이 하나 이상 있으면, 화면 위쪽 배너에 “UAV n대를 재페어링해야 합니다”라고 나타납니다. 목록에 있는 드론은 각각 한 번씩 재페어링하세요. 이름과 기록은 그대로 유지됩니다. [드론 재페어링](https://docs.uavmatrix.com/ko/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone)을 참고하세요.

![재페어링 배너와 카드 두 장의 재페어링 필요 배지가 보이는 편대 페이지](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet--repair-required.webp)

*편대 페이지. 배너 ‘UAV 2대를 재페어링해야 합니다’와 해당 카드 두 장의 재페어링 필요 배지가 표시되어 있습니다.*

## 대규모 플릿을 위한 팁

- **지도에서 알아보기 쉽게 드론 이름을 지으세요.** 이름은 지도 라벨과 바인딩 목록에 나타납니다. 기체 번호나 역할(“Inspection-07” 등)이 기본 호스트 이름보다 낫습니다. 이름은 UAV 페이지에서 바꿀 수 있습니다.
- **드론마다 고유한 색을 주세요.** Fleet Manager는 24색 팔레트에서 색을 자동으로 고릅니다. 팀이 한눈에 알아봐야 하는 드론에는 제어 패널에서 **지도 색상 변경**을 눌러 색을 고정하세요.
- **고객별로 조직을 나누세요.** 드론은 정확히 한 조직에만 속합니다. 여러 고객을 위해 일하면서 각 고객이 자기 드론만 보게 하려면, 고객마다 조직을 하나씩 만드세요.

Source: https://docs.uavmatrix.com/ko/fleet-manager/fleet/

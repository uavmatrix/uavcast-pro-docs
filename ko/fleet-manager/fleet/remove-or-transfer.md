# 드론 재페어링, 제거, 이전

> Fleet Manager가 요청할 때 드론을 재페어링하고, 조직에서 제거하고, 다른 조직으로 옮기거나 동반 컴퓨터를 교체하는 방법을 설명합니다.

드론은 한 번에 한 조직에만 속합니다. 이 페이지는 기존 드론에 하는 세 가지 작업을 다룹니다. 다시 페어링하기, 제거하기, 다른 곳으로 옮기기입니다.

## 드론 재페어링

재페어링은 드론의 연결 인증서를 갱신합니다. 드론의 기록은 Fleet Manager에 그대로 남습니다. 이름, 텔레메트리 기록, 저장한 비행, 스트림 바인딩이 유지됩니다.

다음 경우에 재페어링이 필요합니다:

- Fleet Manager에서 드론에 **재페어링 필요**가 표시되거나, 드론 페이지에 **이 UAV는 재페어링이 필요합니다** 배너가 나타날 때. Fleet Manager가 더 새롭고 엄격한 인증서로 바뀌었는데 이 드론에는 아직 오래된 인증서가 있기 때문입니다.
- 누군가 UAVcast-Pro에서 **Fleet 연결 해제**를 선택했을 때.

![‘이 UAV는 재페어링이 필요합니다’ 배너가 있는 UAV 페이지](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--repair-required.webp)

*‘이 UAV는 재페어링이 필요합니다’ 배너가 있는 UAV 페이지. 연결 해제와 Fleet Manager에 연결 단계를 설명합니다.*

1. 드론의 UAVcast-Pro 인터페이스에서 **플리트 관리**를 열고 **Fleet 연결 해제**를 선택하세요. **Fleet 연결을 해제할까요?** 창에서 확인하세요. 페이지에 이미 **Fleet Manager에 연결**이 보이면 이 단계는 건너뛰세요.
2. **Fleet Manager에 연결**을 선택해 새 8자리 코드를 받으세요.
3. Fleet Manager에서 **편대 → 장치 페어링**으로 가서 **같은 조직**을 고르고 코드를 입력하세요. [첫 드론 추가하기](https://docs.uavmatrix.com/ko/fleet-manager/pair-uav/)와 같은 방식으로 마법사를 따라 진행하세요.

먼저 Fleet Manager에서 드론을 제거하지 마세요. 제거하면 기록이 삭제되지만, 재페어링하면 기록이 남습니다.

## 드론 제거

드론을 퇴역시키거나 판매하거나 다른 조직으로 옮길 때 사용하세요. 소유자와 관리자만 할 수 있습니다.

1. 드론의 [UAV 페이지](https://docs.uavmatrix.com/ko/fleet-manager/fleet/uav-details/)를 열고 **제거**를 선택하세요.
2. **UAV 삭제**를 확인하세요.

드론이 온라인이면 Fleet Manager가 먼저 UAVcast-Pro에 페어링 해제를 알리고, 응답을 최대 5초 기다립니다. 그다음 UAVcast-Pro에는 다시 **Fleet Manager에 연결**이 표시되고, 조직의 VPN에서도 나갑니다.

드론이 오프라인이거나 응답하지 않으면 **UAVcast가 응답하지 않음** 창에서 계속할지 묻습니다. **그래도 삭제**를 누르면 Fleet Manager에서만 지워집니다. 그다음 드론에 다시 접속할 수 있게 되면 UAVcast-Pro에서 직접 **Fleet 연결 해제**를 선택하세요. 그 전까지 드론은 여전히 페어링된 상태라고 여깁니다.

![텔레메트리와 명령 기록이 삭제된다고 경고하는 UAV 삭제 확인 창](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--delete.webp)

*퇴역한 기체의 UAV 삭제 창. 모든 텔레메트리 데이터와 명령 기록이 영구적으로 삭제된다고 경고합니다.*

### 제거하면 지워지는 것

| 삭제되는 항목 | 남는 항목 |
| --- | --- |
| 드론 기록과 이름 | **최근 활동**의 항목 |
| 저장된 텔레메트리와 비행 기록 전체(저장한 비행 포함) | 저장한 미션(조직에 속하므로) |
| 명령 기록과 스트림 바인딩 | UAVcast-Pro 라이선스(드론에서 활성화 상태 유지) |
| 드론의 VPN 장치 |  |

> **되돌릴 수 없습니다**
>
> 드론을 제거하기 전에 비행 기록을 내보낼 방법은 없습니다. 자료가 필요하다면 먼저 [비행 기록](https://docs.uavmatrix.com/ko/fleet-manager/map/flight-history/)에서 필요한 구간을 재생하면서 기록해 두세요.

## 드론을 다른 조직으로 옮기기

기록은 그 기록을 남긴 조직에 남기 때문에, Fleet Manager에는 드론 한 대만 넘기는 ‘이전’ 버튼이 없습니다. 드론을 옮기려면:

1. 현재 조직에서 [드론을 제거](https://docs.uavmatrix.com/ko/fleet-manager/fleet/remove-or-transfer/#remove-a-drone)하세요. 그 조직에 있던 드론 기록은 삭제됩니다.
2. 드론의 UAVcast-Pro 라이선스를 새 조직의 구성원이 소유하고 있는지 확인하세요. [라이선스](https://docs.uavmatrix.com/ko/fleet-manager/licenses/)를 참고하세요.
3. 새 조직에서 [드론을 페어링](https://docs.uavmatrix.com/ko/fleet-manager/pair-uav/)하세요.

아직 다른 조직에 속한 드론을 페어링하려고 하면 Fleet Manager가 **이 UAV는 이미 조직에 페어링되어 있습니다**라는 메시지와 함께 멈춥니다. 그 조직의 소유자나 관리자만 해제할 수 있습니다.

**플릿 전체**를 기록과 함께 넘기려면(예: 회사를 매각할 때), 조직은 그대로 두고 [소유권을 이전](https://docs.uavmatrix.com/ko/fleet-manager/team/#transfer-ownership)하세요.

## 동반 컴퓨터 교체

Fleet Manager는 UAVcast-Pro가 동반 컴퓨터의 CPU 일련번호와 부팅 디스크(SD 카드 또는 SSD)로 계산한 장치 ID로 드론을 식별합니다. 새 동반 컴퓨터를 쓰거나, 같은 컴퓨터에서 SD 카드나 SSD를 새것으로 바꾸면 **새** 드론으로 나타납니다. 같은 보드와 디스크에 UAVcast-Pro를 다시 설치하면 장치 ID는 그대로입니다.

1. Fleet Manager에서 이전 드론을 제거하세요(기록이 더 필요 없어질 때까지 남겨 둘 수도 있습니다).
2. 새 컴퓨터에 UAVcast-Pro를 설치하고 라이선스를 활성화하세요. [라이선스 활성화](https://docs.uavmatrix.com/ko/get-started/license-activation/)를 참고하세요.
3. 새 드론으로 페어링하고 스트림 바인딩을 다시 만드세요.

Source: https://docs.uavmatrix.com/ko/fleet-manager/fleet/remove-or-transfer/

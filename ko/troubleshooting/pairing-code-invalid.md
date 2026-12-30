# 페어링 코드가 잘못되었거나 만료됨

> Fleet Manager에서 UAV를 페어링할 때 나오는 잘못된 페어링 코드, 만료된 페어링 코드, 라이선스 소유 오류를 해결하세요.

UAVcast-Pro에서 가져온 코드를 Fleet Manager의 **장치 페어링** 마법사에 입력했지만 거부되었습니다.

페어링은 이런 방향으로 진행됩니다. **UAVcast-Pro가 코드를 표시하고, 그 코드를 Fleet Manager에 입력합니다.** 코드는 8자리 숫자이며 5분 동안 유효합니다.

![Fleet Manager의 UAV 페어링 마법사와 오류 알림 This pairing code has expired](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code-expired.webp)

*Fleet Manager가 코드를 거부한 경우: 오류는 페어링 코드 단계의 알림으로 나타나며, 여기서는 This pairing code has expired입니다.*

| Fleet Manager 오류 | 원인 | 해결 방법 |
| --- | --- | --- |
| **페어링 코드는 8자리 숫자여야 합니다** / **올바른 8자리 코드를 입력하세요** | 자릿수가 부족하거나 문자가 있음 | [점검 1](https://docs.uavmatrix.com/ko/troubleshooting/pairing-code-invalid/#check-1) |
| **잘못된 페어링 코드입니다** | 오타이거나, 존재하지 않았던 코드 | [점검 1](https://docs.uavmatrix.com/ko/troubleshooting/pairing-code-invalid/#check-1) |
| **만료된 페어링 코드입니다** | 5분이 지남 | [점검 2](https://docs.uavmatrix.com/ko/troubleshooting/pairing-code-invalid/#check-2) |
| **이미 사용된 페어링 코드입니다** | 코드를 한 번 사용함 | [점검 2](https://docs.uavmatrix.com/ko/troubleshooting/pairing-code-invalid/#check-2) |
| **이 조직의 구성원 중 라이선스를 소유한 사람이 없습니다** | 드론의 라이선스가 조직 밖 계정 소유임 | [점검 3](https://docs.uavmatrix.com/ko/troubleshooting/pairing-code-invalid/#check-3) |
| **잘못된 라이선스 키입니다** / **라이선스가 만료되었습니다** / **환불 처리된 라이선스입니다** | 드론의 라이선스가 스토어에서 유효하지 않음 | [점검 4](https://docs.uavmatrix.com/ko/troubleshooting/pairing-code-invalid/#check-4) |
| **이 UAV는 이미 조직에 페어링되어 있습니다** | 다른 조직에 페어링되어 있음 | [점검 5](https://docs.uavmatrix.com/ko/troubleshooting/pairing-code-invalid/#check-5) |
| **시도 횟수가 너무 많습니다. 1분 후에 다시 시도하세요.** | 반복 시도로 인한 제한 | 1분 기다리기 |

## 점검 1: 현재 코드 입력

1. UAVcast-Pro에서 **플리트 관리**로 가서 **Fleet Manager에 연결**을 누르세요.
2. **페어링 코드** 아래에 표시된 8자리 숫자를 복사하세요.
3. Fleet Manager에서 **편대 → 장치 페어링**으로 가서 조직을 고르고, **페어링 코드 입력** 칸에 코드를 입력하세요.

## 점검 2: 새 코드 받기

코드는 5분 동안 유효하며 한 번만 쓸 수 있습니다. **만료까지**가 0이 되면 UAVcast-Pro에서 **Fleet Manager에 연결**을 다시 눌러 새 코드를 받으세요. UAVcast-Pro가 코드를 전혀 받지 못하면 *Fleet Manager에 연결할 수 없습니다. 인터넷 연결을 확인하세요.*라고 표시합니다. 이때는 드론의 인터넷부터 고치세요.

## 점검 3: 라이선스가 조직 밖의 사람 소유임

Fleet Manager는 UAVcast-Pro 라이선스를 구매한 사람이 페어링할 조직의 구성원인 드론만 받습니다. 일치 여부는 라이선스를 소유한 스토어 계정의 이메일 주소로 확인합니다.

다음 중 한 가지 방법으로 해결하세요:

- 라이선스를 구매한 계정을 조직에 초대(**팀**)한 뒤 다시 페어링하세요.
- 라이선스 소유자가 구성원인 조직을 골라 페어링하세요.
- 라이선스를 다른 이메일 주소로 구매했다면, 그 주소를 Fleet Manager 사용자의 라이선스 이메일로 추가해 달라고 **[support@uavmatrix.com](mailto:support@uavmatrix.com)**에 요청하세요.

[Fleet Manager의 라이선스](https://docs.uavmatrix.com/ko/fleet-manager/licenses/)를 참고하세요.

## 점검 4: 라이선스가 유효하지 않음

드론에서 **애플리케이션 → 라이선스 관리자**를 열고 **라이선스 상태**를 확인하세요. 만료되었거나 환불된 라이선스는 [uavmatrix.com](https://uavmatrix.com/)에서 갱신해야 합니다. UAVcast-Pro 자체에 활성 라이선스가 없으면 코드를 요청할 수 없습니다(*유효한 라이선스를 찾을 수 없습니다. 먼저 라이선스를 활성화하세요.* 메시지). [UAVcast-Pro 라이선스가 활성화되지 않을 때](https://docs.uavmatrix.com/ko/troubleshooting/license-activation-failed/)를 참고하세요.

## 점검 5: 다른 곳에 이미 페어링됨

UAV는 하나의 조직에만 속합니다. 옮기려면 먼저 이전 조직에서 제거하세요. 같은 조직으로 다시 페어링하는 것은 허용되며, UAV의 기록도 유지됩니다. [UAV 제거 또는 이전](https://docs.uavmatrix.com/ko/fleet-manager/fleet/remove-or-transfer/)을 참고하세요.

## 그래도 거부되나요?

정확한 오류 문구, UAV 호스트 이름, 조직 이름을 **[support@uavmatrix.com](mailto:support@uavmatrix.com)**으로 보내세요.

관련 문서: [UAVcast-Pro의 Fleet Manager 페어링](https://docs.uavmatrix.com/ko/uavcast-pro/fleet-pairing/) · [첫 UAV 페어링하기](https://docs.uavmatrix.com/ko/fleet-manager/pair-uav/)

Source: https://docs.uavmatrix.com/ko/troubleshooting/pairing-code-invalid/

# 라이선스와 좌석

> UAVcast-Pro 라이선스와 장치 슬롯이 Fleet Manager에서 페어링할 수 있는 드론 수를 정하는 방법, 다른 이메일로 구매한 라이선스 사용법.

Fleet Manager는 UAVcast-Pro 라이선스에 포함되어 있습니다. 자체 구독, 좌석, 요금제는 없습니다. 페어링할 수 있는 드론 수는 [UAVmatrix 스토어](https://uavmatrix.com/)에서 구매한 UAVcast-Pro 라이선스로 정해집니다:

- **드론:** 페어링된 드론은 모두 활성화된 라이선스로 UAVcast-Pro를 실행합니다. 활성화할 때마다 스토어의 라이선스 **장치 슬롯** 하나를 씁니다 (“장치 슬롯 5개 중 2개 사용”). 드론이 더 필요하면 라이선스나 슬롯을 더 구매하세요. **편대 → 장치가 더 필요하신가요? → 요금제 보기**를 선택하면 스토어로 이동합니다.
- **팀 구성원:** 무료입니다. Fleet Manager는 초대할 수 있는 사람 수를 제한하지 않으며, 구성원은 자기 라이선스가 필요 없습니다.

> Fleet Manager는 UAVcast-Pro 라이선스에 포함됩니다. 페어링하는 드론마다 라이선스가 하나씩 필요합니다.
>
> [UAVcast-Pro 구매](https://uavmatrix.com/ko/checkout) · [요금제와 가격 보기](https://uavmatrix.com/ko/products)

## 페어링할 때 Fleet Manager가 확인하는 것

페어링 코드를 입력하면 Fleet Manager는 그 드론에 활성화된 라이선스를 찾아 다음을 확인합니다:

1. 라이선스가 있고, 활성 상태이며, 만료되지도 환불되지도 않았는지, 그리고
2. 라이선스의 **소유자 이메일** (라이선스를 구매한 스토어 계정)이 페어링하려는 조직의 **구성원**(역할과 상관없이)에 속하는지 확인합니다.

두 조건이 모두 맞으면 드론이 페어링됩니다. 드론을 다시 페어링할 때마다 Fleet Manager는 다시 확인합니다.

| 페어링 마법사의 메시지 | 뜻 |
| --- | --- |
| **이 조직의 구성원 중 라이선스를 소유한 사람이 없습니다** | 라이선스가 이곳의 구성원이 아닌 이메일의 스토어 계정에 속해 있습니다. |
| **라이선스가 만료되었습니다** | 라이선스의 만료일이 지났습니다. |
| **환불 처리된 라이선스입니다** | 라이선스가 환불되었습니다. |
| **잘못된 라이선스 키입니다** | 스토어에 드론의 라이선스가 없습니다. UAVcast-Pro에서 활성화 상태를 확인하세요. |

라이선스는 UAVcast-Pro가 페어링 코드를 요청할 때 한 단계 앞서 이미 확인됩니다. UAVcast-Pro가 코드 대신 **유효하지 않거나 비활성 상태인 라이선스**를 표시하면, 라이선스가 만료되었거나 환불되었거나 스토어 계정에 연결되지 않은 것입니다.

드론 자체의 활성화 문제는 [라이선스 활성화](https://docs.uavmatrix.com/ko/get-started/license-activation/)와 [라이선스가 활성화되지 않을 때](https://docs.uavmatrix.com/ko/troubleshooting/license-activation-failed/)를 참고하세요.

## 라이선스를 누가 소유해야 하나

Fleet Manager는 이메일로 대조하므로, 누가 구매할지 미리 정하세요:

- **가장 간단한 방법:** 조직의 소유자가 Fleet Manager에 로그인하는 이메일로 모든 라이선스를 구매합니다.
- **구매자가 여럿인 경우:** 뷰어를 포함해 어떤 구성원의 라이선스든 인정됩니다. 구매를 맡은 동료를 뷰어로 등록할 수도 있습니다.
- **고객이 소유한 드론:** 고객이 라이선스를 구매했다면, 고객의 스토어 이메일을 조직에 초대하세요 (뷰어면 충분합니다).

## 다른 이메일로 구매한 라이선스

자주 있는 경우입니다. 라이선스는 `purchasing@company.com`으로 구매했지만, 파일럿은 `anna@company.com`으로 Fleet Manager에 로그인합니다. 이때 페어링은 **이 조직의 구성원 중 라이선스를 소유한 사람이 없습니다** 메시지와 함께 실패합니다.

해결 방법은 두 가지입니다:

1. 구매에 쓴 이메일을 **조직에 초대**하세요. 그 계정은 초대를 수락하려면 한 번 로그인해야 합니다.
2. UAVmatrix 지원팀에 **계정에 라이선스 이메일을 추가**해 달라고 요청하세요. 지원팀은 Fleet Manager 사용자에게 추가 이메일을 하나 이상 등록할 수 있습니다. 그 이메일들이 소유한 라이선스는 페어링할 때 그 사용자의 라이선스로 인정되며, 사용자가 속한 모든 조직에 적용됩니다.

요청하려면 지원 버블에서 티켓을 열거나(분류 **일반 문의**), 로그인에 쓰는 주소에서 [support@uavmatrix.com](mailto:support@uavmatrix.com)으로 이메일을 보내세요. 이때 라이선스를 구매한 다른 이메일 주소를 적으세요. [지원](https://docs.uavmatrix.com/ko/fleet-manager/support/)을 참고하세요.

알아 두면 좋은 점:

- 이메일은 대소문자를 구분하지 않고 대조합니다.
- 추가 이메일은 Fleet Manager 사용자 한 명에게만 속할 수 있습니다.
- 이 이메일은 UAVmatrix 지원팀만 추가하거나 삭제할 수 있습니다. 내 설정에는 나타나지 않습니다.
- 라이선스는 원래 스토어 계정에 그대로 남습니다. 바뀌는 것은 페어링할 때 Fleet Manager가 소유자로 인정하는 사람뿐입니다.

## 드론 사이에서 라이선스 옮기기

라이선스는 Fleet Manager가 아니라 UAVcast-Pro에서 장치마다 활성화됩니다. 라이선스를 옮기려면 UAVcast-Pro나 스토어에서 장치 슬롯을 비운 다음, 새 드론에서 활성화하고 [새 드론을 페어링](https://docs.uavmatrix.com/ko/fleet-manager/pair-uav/)하세요. [동반 컴퓨터 교체](https://docs.uavmatrix.com/ko/fleet-manager/fleet/remove-or-transfer/#replace-the-companion-computer)를 참고하세요.

Source: https://docs.uavmatrix.com/ko/fleet-manager/licenses/

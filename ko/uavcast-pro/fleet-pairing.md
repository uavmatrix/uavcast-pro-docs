# Fleet Manager와 페어링

> UAVcast-Pro를 실행하는 드론을 UAVmatrix Fleet Manager에 연결하세요. 드론에서 페어링 코드를 받아 Fleet Manager에 입력하고, 연결을 확인하며, 이름을 바꾸거나 페어링을 해제합니다.

페어링은 UAVcast-Pro를 실행하는 드론을 조직의 [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/ko/fleet-manager/)에 연결합니다. Fleet Manager는 드론 플릿을 관리하는 클라우드 대시보드입니다. 페어링이 끝나면 드론은 인증서로 인증된 암호화 연결을 Fleet Manager와 유지하며, 재부팅이나 네트워크 변경 뒤에도 스스로 다시 연결합니다. 페어링은 드론에서 시작해 Fleet Manager에서 마칩니다. 약 2분이 걸립니다.

## 시작하기 전에

- UAVcast-Pro가 설치되고 드론에 **활성화된 라이선스**가 있어야 합니다. 라이선스가 없으면 페어링이 거부됩니다(*유효한 라이선스를 찾을 수 없습니다. 먼저 라이선스를 활성화하세요.*).
- UAVcast-Pro의 **관리자** 사용자가 있어야 합니다. **플리트 관리**는 읽기 전용 사용자에게 보이지 않습니다.
- 조직에서 **소유자** 또는 **관리자** 역할을 가진 Fleet Manager 계정이 있어야 합니다. 드론의 라이선스는 그 조직 구성원의 소유여야 합니다.
- 드론이 인터넷에 연결되어 있어야 하며, 아웃바운드 TCP **8883**(TLS 위의 MQTT)과 HTTPS(443)가 허용되어야 합니다.

## 드론 페어링하기

1. 드론의 웹 인터페이스에서 **관리 → 플리트 관리**로 가세요.
2. **Fleet Manager에 연결**을 선택하세요. 드론이 Fleet Manager에 코드를 요청하고, **페어링 코드**와 **만료까지** 카운트다운을 표시한 뒤 *Manager가 페어링을 확인하기를 기다리는 중...*이라고 나타냅니다.
3. 다른 탭에서 [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/)에 로그인하고 **편대 → 장치 페어링**으로 가세요.
4. 드론에 표시된 코드를 입력하고, 장치 정보(호스트 이름, 아키텍처, UAVcast-Pro 버전)가 지금 눈앞의 드론과 일치하는지 확인하세요.
5. Fleet Manager의 나머지 단계(VPN 선택과 이름 지정)를 마치세요.
6. 드론으로 돌아오면 페이지가 **Fleet Connection** 화면으로 바뀌고 상태가 **Connected**로 표시됩니다.

![Fleet Manager에 연결 버튼이 있는 Connect to Fleet Manager 카드](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

*관리 → 플리트 관리, 아직 페어링되지 않은 드론. Fleet Manager에 연결을 선택하면 이 카드가 8자리 페어링 코드와 만료까지 카운트다운으로 바뀝니다.*

> **코드는 5분 동안 유효합니다**
>
> 입력하기 전에 코드가 만료되면, **Fleet Manager에 연결**을 다시 선택해 새 코드를 받으세요.

조직, VPN, 드론이 플릿에 들어간 뒤 할 일을 포함한 Fleet Manager 쪽 설명은 [Fleet Manager에 첫 드론 추가하기](https://docs.uavmatrix.com/ko/fleet-manager/pair-uav/)에서 다룹니다.

## 페어링 후

**Fleet Connection** 카드에는 다음이 표시됩니다.

| 필드 | 의미 |
| --- | --- |
| **Connected** / **Disconnected** | 지금 드론이 Fleet Manager와 통신하고 있는지 여부입니다. |
| **Device Name** | Fleet Manager에 표시되는 이름입니다. 여기서나 Fleet Manager에서 편집할 수 있습니다. *Managed by Fleet Manager*는 이름이 Fleet Manager에서 설정되었다는 뜻입니다. |
| **Hostname**, **Device ID** | Fleet Manager가 이 드론을 식별하는 방법입니다. |
| **Manager URL** | 드론이 페어링된 Fleet Manager 인스턴스입니다. |
| **Last Connected** | 드론이 마지막으로 Fleet Manager에 닿은 시각입니다. |

Fleet Manager가 드론에서 받는 정보는 실시간 텔레메트리(위치, 배터리, GPS, 비행 상태), UAVcast-Pro 시스템 상태, 원격 서비스 제어입니다. Fleet Manager가 스트림 바인딩으로 만든 지상국 대상은 클라우드 아이콘과 함께 [지상국](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/)에 나타납니다.

나중에 드론을 조직의 VPN에 참여시키려면 [가상 사설망](https://docs.uavmatrix.com/ko/uavcast-pro/connectivity/vpn/)의 **Fleet Manager** 탭을 사용하세요.

## 페어링 해제

1. **관리 → 플리트 관리**로 가세요.
2. **Fleet 연결 해제**를 선택하고 확인하세요.

이 작업은 페어링과 드론의 인증서를 제거합니다. Fleet Manager에서 드론을 다시 쓰려면 새 코드로 다시 페어링하세요. 또한 Fleet Manager에서도 드론을 플릿에서 제거하세요. 그래야 오프라인 상태로 목록에 계속 남지 않습니다.

## 문제 해결

| 증상 | 확인할 것 |
| --- | --- |
| *유효한 라이선스를 찾을 수 없습니다. 먼저 라이선스를 활성화하세요.* | **애플리케이션**에서 라이선스를 활성화하세요. [라이선스 및 활성화](https://docs.uavmatrix.com/ko/get-started/license-activation/)를 참고하세요. |
| Fleet Manager가 라이선스를 조직 구성원의 소유가 아니라고 표시함 | 라이선스를 구매할 때 쓴 이메일이 구성원이 아닙니다. Fleet Manager에서 그 이메일을 추가하거나(자세한 내용은 [라이선스](https://docs.uavmatrix.com/ko/fleet-manager/licenses/) 참고), 그 계정을 조직에 초대하세요. |
| 코드가 만료됨 | **Fleet Manager에 연결**을 다시 선택하세요. |
| 페어링은 됐지만 상태가 **Disconnected**로 남음 | 드론이 TCP 8883으로 Fleet Manager에 닿지 못합니다. 일부 네트워크는 이 포트를 막습니다. 드론의 인터넷 연결과 방화벽을 확인하세요. |

더 많은 도움말: [페어링 코드가 잘못됨](https://docs.uavmatrix.com/ko/troubleshooting/pairing-code-invalid/)과 [Fleet Manager에서 드론이 오프라인으로 표시됨](https://docs.uavmatrix.com/ko/troubleshooting/drone-offline-fleet-manager/).

Source: https://docs.uavmatrix.com/ko/uavcast-pro/fleet-pairing/

# 첫 드론 추가하기

> 8자리 페어링 코드로 UAVcast-Pro 드론을 Fleet Manager 조직에 페어링하고, VPN 사용을 고르고, 편대 지도에서 실시간으로 확인하세요.

페어링은 UAVcast-Pro를 실행하는 드론 한 대를 조직에 연결하는 과정입니다. 페어링이 끝나면 드론은 인증서로 인증된 연결을 Fleet Manager와 유지하고, 재부팅이나 네트워크 변경 후에도 스스로 다시 연결합니다. 드론마다 한 번만 페어링하면 되며, 약 2분이 걸립니다.

브라우저 탭 두 개를 함께 사용합니다. 드론의 UAVcast-Pro 웹 인터페이스와 Fleet Manager입니다. 두 탭을 모두 열어 두세요.

## 시작하기 전에

- **라이선스가 활성화된 UAVcast-Pro 설치.** 라이선스가 없으면 UAVcast-Pro는 페어링을 시작하지 않고 다음 메시지를 표시합니다. **유효한 라이선스를 찾을 수 없습니다. 먼저 라이선스를 활성화하세요.** [라이선스 활성화](https://docs.uavmatrix.com/ko/get-started/license-activation/)를 참고하세요.
- **라이선스는 조직 구성원이 소유해야 합니다.** Fleet Manager는 UAVmatrix 스토어에 있는 라이선스 소유자의 이메일과 구성원의 이메일을 비교합니다. [라이선스](https://docs.uavmatrix.com/ko/fleet-manager/licenses/)를 참고하세요.
- 조직의 **소유자 또는 관리자 역할.** 뷰어에게는 **장치 페어링**이 보이지 않습니다. [역할과 권한](https://docs.uavmatrix.com/ko/fleet-manager/team/roles-and-permissions/)을 참고하세요.
- **드론의 인터넷 연결.** 이더넷, Wi-Fi 또는 이동통신 모뎀을 통해 연결되며, 아웃바운드 HTTPS(TCP 443)와 TCP **8883**이 열려 있어야 합니다. 포트 8883은 Fleet Manager와의 암호화된 MQTT 연결에 쓰입니다.
- **최신 UAVcast-Pro 6 릴리스.** 페어링은 UAVcast-Pro의 **관리 → 편대 관리**에서 시작합니다. Fleet Manager에서 무장, 무장 해제, 비행 전 캘리브레이션을 하려면 UAVcast-Pro 6.3.0_rc13 이상이 필요합니다. Fleet Manager는 이전 버전 드론에 버전 배지를 붙여 표시합니다.

## 드론 페어링하기

1. **UAVcast-Pro에서 페어링 코드를 받으세요.** 드론의 웹 인터페이스를 여세요. 사이드바의 **관리** 아래에서 **편대 관리**를 선택한 다음 **Fleet Manager에 연결**을 선택하세요. UAVcast-Pro에 8자리 **페어링 코드**, **만료까지** 카운트다운, 그리고 **Manager가 페어링을 확인하기를 기다리는 중...** 문구가 표시됩니다.

   ![Fleet Manager에 연결 버튼이 있는 UAVcast-Pro의 Fleet Manager 연결 카드](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

   *페어링 전 UAVcast-Pro → 편대 관리. Fleet Manager에 연결을 선택하면 8자리 코드, 만료까지 카운트다운, Manager가 페어링을 확인하기를 기다리는 중... 메시지가 표시됩니다.*

   > **코드는 5분 동안 유효합니다**
   >
   > 입력하기 전에 카운트다운이 끝나면 **Fleet Manager에 연결**을 다시 선택하세요. 항상 지금 화면에 있는 코드를 입력하세요. UAVcast-Pro는 가장 최근 코드만 기다립니다.

2. **Fleet Manager에서 장치 페어링 열기.** **편대**로 가서 **장치 페어링**을 선택하세요. **UAV 페어링** 마법사가 열립니다.

3. **조직을 고르세요.** **조직** 단계에서 이 드론이 속할 조직을 고르고 **계속**을 선택하세요. 목록에는 내가 소유자 또는 관리자인 조직만 나옵니다. 조직이 하나뿐이면 Fleet Manager가 자동으로 선택하고 이 단계를 건너뜁니다.

4. **코드를 입력하세요.** **페어링 코드** 단계에서 8자리를 입력하고 **계속**을 선택하세요. Fleet Manager가 코드를 확인하고 **장치 확인**으로 넘어갑니다.

   ![8자리 코드를 입력한 페어링 코드 단계의 UAV 페어링 마법사](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code.webp)

   *편대 → 장치 페어링, 페어링 코드 단계. 진행 막대에 조직 단계가 완료로 표시되어 있습니다.*

5. **장치를 확인하세요.** UAVcast-Pro가 보낸 정보를 확인하세요: **이름**, **호스트 이름**, **OS**, **아키텍처**, **UAVcast 버전**. 눈앞에 있는 드론과 일치하는지 확인한 다음 **페어링 완료**를 선택하세요. 조직에서 VPN을 사용 중이면 버튼에 **계속**이 표시되고, 다음 단계는 VPN입니다.

   ![이름, 호스트 이름, OS, 아키텍처, UAVcast 버전이 나열된 장치 확인 단계](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

   *장치 확인 단계. 이름, 호스트 이름, OS, 아키텍처, UAVcast 버전이 눈앞의 드론과 일치하는지 확인하세요.*

6. **VPN 접속을 고르세요 (VPN을 사용할 때만).** 조직에서 [VPN을 사용](https://docs.uavmatrix.com/ko/fleet-manager/network/)하면 **VPN 연결** 단계가 나타납니다. VPN을 켜면 조직 네트워크의 지상국이 포트 포워딩 없이 4G, Wi-Fi 또는 위성 연결로 이 드론의 영상과 텔레메트리를 직접 받습니다.

   - **이 UAV에 VPN 사용**은 기본으로 체크되어 있습니다. 페어링 직후 UAVcast-Pro가 조직의 VPN에 참여합니다.
   - 드론이 이미 Tailscale 네트워크에 있으면 Fleet Manager가 그 네트워크의 서버와 IP와 함께 **기존 VPN 연결이 감지됨**을 표시합니다. 체크 상자는 **기존 VPN을 Fleet Manager 네트워크로 교체**로 바뀌며 체크되지 않은 상태입니다. 드론이 현재 네트워크를 떠나게 하려는 경우에만 체크하세요.

   **페어링 완료**를 선택하세요.

   ![‘이 UAV에 VPN 사용’ 체크 상자가 선택된 VPN 연결 단계](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--vpn.webp)

   *VPN 연결 단계. 세 가지 장점이 나열되어 있고 이 UAV에 VPN 사용이 체크되어 있습니다.*

   > **VPN을 교체하면 SSH 세션이 끊길 수 있습니다**
   >
   > 기존 Tailscale 연결을 교체할 때 드론으로 향하는 현재 SSH나 브라우저 세션이 그 연결을 통하고 있다면, 그 세션은 끊깁니다. 계속하기 전에 로컬 네트워크로 드론에 연결하거나, 나중에 새 VPN 주소를 사용하세요.

7. **드론 이름을 정하세요.** **페어링 완료!** 화면이 나타나고 **UAV 이름** 칸이 보입니다. 지도에서 팀이 알아볼 수 있는 이름을 입력하세요. 예를 들어 기체의 꼬리 번호나 “Survey-14”처럼 입력하고 **저장**을 선택하세요. 드론이 온라인이면 이름이 UAVcast-Pro에도 동기화됩니다. **UAV 보기**를 선택하면 페이지가 열립니다.

   ![UAV 이름 칸과 UAV 보기 버튼이 있는 페어링 완료 화면](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--complete.webp)

   *페어링 완료! 화면에서 UAV 이름 칸에 꼬리 번호를 입력한 모습.*

그 사이 UAVcast-Pro는 5초마다 Fleet Manager를 확인하며, 드론의 인증서와 연결 설정을 받습니다(VPN을 선택했다면 VPN 키도 받습니다). UAVcast-Pro의 편대 관리 페이지는 **연결됨**으로 바뀝니다.

## 연결 확인하기

몇 초 안에 드론이 **편대**와 **편대 지도**에 나타납니다. 드론의 배지는 다음과 같이 표시됩니다:

| 배지 | 뜻 |
| --- | --- |
| **페어링 중** | Fleet Manager가 인증서를 발급했고 드론의 첫 하트비트를 기다리는 중입니다. |
| **온라인** | 드론이 연결되어 있습니다. UAVcast-Pro는 5초마다 하트비트를 보냅니다. |
| **오프라인** | 20초 동안 아무것도 받지 못했습니다. 카드에 드론이 마지막으로 확인된 시각이 표시됩니다. |

배지가 **페어링 중**에 머물거나 **오프라인**이 되면, 드론에서 포트 8883으로 Fleet Manager에 닿는지 확인하세요:

```bash
nc -vz fleet-manager.uavmatrix.com 8883
```

`succeeded!`로 끝나는 줄이 나오면 포트가 열린 것입니다. 그 밖의 결과는 방화벽이나 포트를 막는 이동통신사를 의심하세요. [Fleet Manager에서 드론 오프라인](https://docs.uavmatrix.com/ko/troubleshooting/drone-offline-fleet-manager/)을 참고하세요.

## 지상국으로 영상과 텔레메트리 보내기

페어링만으로는 스트림이 시작되지 않습니다. QGroundControl이나 Mission Planner에서 비행하려면 [지상국을 VPN에 연결](https://docs.uavmatrix.com/ko/fleet-manager/connect-gcs/)하고 [스트림 바인딩](https://docs.uavmatrix.com/ko/fleet-manager/network/stream-bindings/)을 추가하세요. Fleet Manager는 바인딩마다 포트 묶음을 따로 줍니다(영상, 카메라 2와 오디오를 위한 자리, 텔레메트리). 그래서 드론 여러 대가 지상국 한 대로 동시에 스트리밍할 수 있습니다. 첫 번째 드론은 기본값인 5600과 14550을 사용합니다. 나머지 포트는 바인딩의 **포트** 열에서 확인하세요.

## 페어링이 실패하면

| 메시지 | 원인과 해결 방법 |
| --- | --- |
| **잘못된 페어링 코드입니다** | 존재하지 않는 코드입니다. 숫자를 확인하거나 UAVcast-Pro에서 새 코드를 받으세요. |
| **만료된 페어링 코드입니다** | 5분이 넘게 지났습니다. UAVcast-Pro에서 **Fleet Manager에 연결**을 다시 선택하세요. |
| **이미 사용된 페어링 코드입니다** | 이 코드는 본인이나 동료가 이미 사용했습니다. 다시 페어링하기 전에 **편대**에서 드론이 있는지 확인하세요. |
| **이 조직의 구성원 중 라이선스를 소유한 사람이 없습니다** | 드론의 라이선스가 구성원이 아닌 이메일에 속해 있습니다. 그 사람을 초대하거나, 지원팀에 이 이메일을 계정에 추가해 달라고 요청하세요. [라이선스](https://docs.uavmatrix.com/ko/fleet-manager/licenses/#licenses-bought-with-another-email)를 참고하세요. |
| **라이선스가 만료되었습니다** / **환불 처리된 라이선스입니다** | 드론의 라이선스가 더는 활성 상태가 아닙니다. 라이선스를 갱신하거나 UAVcast-Pro에서 다른 라이선스를 활성화하세요. |
| **이 UAV는 이미 조직에 페어링되어 있습니다** | 드론이 다른 조직에 속해 있습니다. 먼저 그 조직에서 제거해야 합니다. [드론 제거 또는 이전](https://docs.uavmatrix.com/ko/fleet-manager/fleet/remove-or-transfer/)을 참고하세요. |
| **시도 횟수가 너무 많습니다. 1분 후에 다시 시도하세요.** | 1분 안에 코드 확인이 10회를 넘거나 페어링 시도가 5회를 넘었습니다. 1분 기다리세요. |

그 밖의 원인과 확인 방법은 [페어링 코드가 잘못되었거나 만료되었을 때](https://docs.uavmatrix.com/ko/troubleshooting/pairing-code-invalid/)를 참고하세요.

## 같은 드론을 다시 페어링하기

드론을 **같은** 조직에 다시 페어링하면 이름, 텔레메트리 기록, 스트림 바인딩은 그대로 유지되고 인증서만 갱신됩니다. UAVcast-Pro에서 **Fleet 연결 해제**를 선택한 뒤나 Fleet Manager에 **재페어링 필요**가 표시될 때 이 작업이 필요합니다. [드론을 다시 페어링](https://docs.uavmatrix.com/ko/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone)하는 방법을 참고하세요.

Source: https://docs.uavmatrix.com/ko/fleet-manager/pair-uav/

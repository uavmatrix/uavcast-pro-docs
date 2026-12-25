# Fleet Manager 문제 해결

> Fleet Manager 문제 해결: 페어링 오류, 페어링 중에 멈춘 드론이나 오프라인 드론, 재페어링 필요, 스트림 누락, 실패한 명령.

화면에 보이는 것부터 시작하세요. 각 행은 아래나 공통 [문제 해결](https://docs.uavmatrix.com/ko/troubleshooting/) 페이지에 있는 해결 방법으로 연결됩니다.

| 보이는 것 | 가능한 원인 | 확인할 곳 |
| --- | --- | --- |
| **잘못된 페어링 코드입니다**, **만료된 페어링 코드입니다**, **이미 사용된 페어링 코드입니다** | 오타, 5분이 지난 코드, 또는 이미 사용된 코드 | [페어링 코드가 잘못되었거나 만료되었을 때](https://docs.uavmatrix.com/ko/troubleshooting/pairing-code-invalid/) |
| **이 조직의 구성원 중 라이선스를 소유한 사람이 없습니다** | 구성원이 아닌 이메일로 구매한 라이선스 | [다른 이메일로 구매한 라이선스](https://docs.uavmatrix.com/ko/fleet-manager/licenses/#licenses-bought-with-another-email) |
| **이 UAV는 이미 조직에 페어링되어 있습니다** | 드론이 아직 다른 조직에 속해 있음 | [드론 옮기기](https://docs.uavmatrix.com/ko/fleet-manager/fleet/remove-or-transfer/#move-a-drone-to-another-organization) |
| UAVcast-Pro에 **유효한 라이선스를 찾을 수 없습니다** 또는 **유효하지 않거나 비활성 상태인 라이선스**가 표시됨 | 드론에서 라이선스가 활성화되지 않았거나, 만료되었거나, 환불됨 | [라이선스가 활성화되지 않을 때](https://docs.uavmatrix.com/ko/troubleshooting/license-activation-failed/) |
| **장치 페어링** 버튼이 없음 | 뷰어 역할임 | [역할과 권한](https://docs.uavmatrix.com/ko/fleet-manager/team/roles-and-permissions/) |
| 드론이 **페어링 중**에 멈춤 | 드론이 아직 브로커에 연결하지 않음 | [페어링 중에 멈춘 경우](https://docs.uavmatrix.com/ko/fleet-manager/troubleshooting/#stuck-on-pairing) |
| 드론이 **오프라인** | 인터넷이 없음, 포트 8883 차단, 또는 UAVcast-Pro가 실행되지 않음 | [Fleet Manager에서 드론 오프라인](https://docs.uavmatrix.com/ko/troubleshooting/drone-offline-fleet-manager/) |
| **재페어링 필요** | 오래된 연결 인증서 | [드론 다시 페어링](https://docs.uavmatrix.com/ko/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone) |
| 지도에 **MAVLINK 없음** | UAVcast-Pro가 비행 컨트롤러에서 데이터를 받지 못함 | [MAVLink 하트비트 없음](https://docs.uavmatrix.com/ko/troubleshooting/no-mavlink-heartbeat/) |
| 바인딩 실패: **드론에 구성을 보내지 못했습니다 - 드론이 오프라인일 수 있습니다** | 드론이 오프라인이거나 15초 안에 확인하지 않음 | [바인딩이 저장되지 않을 때](https://docs.uavmatrix.com/ko/fleet-manager/troubleshooting/#binding-wont-save) |
| 바인딩은 있지만 지상국에 텔레메트리나 영상이 없음 | 방화벽, 잘못된 포트, 또는 스트림이 꺼져 있음 | [지상국에 스트림이 없을 때](https://docs.uavmatrix.com/ko/fleet-manager/troubleshooting/#no-stream-at-the-ground-station) |
| 지상국은 VPN에 참여했지만 드론에 닿지 않음 | 장치 유형, 드론이 VPN에 없음, 또는 UDP 차단 | [VPN은 연결됐지만 드론에 닿지 않을 때](https://docs.uavmatrix.com/ko/troubleshooting/vpn-cant-reach-drone/) |
| 명령이 작동하지 않음, **UAVcast 업그레이드 필요** | 드론 오프라인, 뷰어 역할, 또는 오래된 UAVcast-Pro | [명령이 실패할 때](https://docs.uavmatrix.com/ko/fleet-manager/troubleshooting/#commands-fail) |
| 원격으로 UAVcast-Pro를 열 때 **요청 시간이 초과되었습니다. UAVcast에 연결할 수 없는 것 같습니다.** | 프록시를 거치는 느린 링크 | [프록시가 느리거나 불완전할 때](https://docs.uavmatrix.com/ko/fleet-manager/troubleshooting/#proxy-is-slow-or-incomplete) |
| 초대 이메일이 도착하지 않음 | 스팸 필터, 또는 잘못된 주소 | [초대를 받지 못했을 때](https://docs.uavmatrix.com/ko/fleet-manager/troubleshooting/#invitation-not-received) |

## 페어링 중에 멈춘 경우

**페어링 중**은 Fleet Manager가 코드를 받아들였고, 드론이 MQTT로 보내는 첫 하트비트를 기다리고 있다는 뜻입니다.

1. UAVcast-Pro의 **편대 관리** 페이지를 확인하세요. 여전히 **Manager가 페어링을 확인하기를 기다리는 중...** 문구가 나오면 드론이 인증서를 받지 못한 것입니다. 드론에 인터넷이 연결되어 있는지 확인하세요.

2. 드론에서 아웃바운드 TCP 8883을 확인하세요:

   ```bash
   nc -vz fleet-manager.uavmatrix.com 8883
   ```

3. 같은 드론의 **이전** 코드를 입력했다면(예: **Fleet Manager에 연결**을 두 번 선택한 뒤), UAVcast-Pro는 그 코드를 기다리지 않습니다. 표시되면 **Fleet 연결 해제**를 선택하고, 새 코드를 받아 같은 조직에 다시 페어링하세요. 드론의 기록은 그대로 남습니다.

드론은 코드가 만료된 후 15분 안에 인증서를 받아야 합니다. 그 이후에는 다시 페어링하세요.

## 바인딩이 저장되지 않을 때

Fleet Manager는 드론이 확인한 뒤에만 바인딩을 저장합니다. 드론이 **온라인**으로 표시되는지 확인한 다음 다시 시도하세요. 드론이 온라인인데도 바인딩이 계속 실패하면 드론이 VPN에 없을 수 있습니다. **네트워크 → 연결된 장치**에서 유형이 **UAV**인 드론이 있는지 확인하거나, **드론에 전송**을 사용하세요.

## 지상국에 스트림이 없을 때

1. **네트워크 → 스트림 바인딩**에서 **영상**과 **텔레메트리**가 켜져 있는지 확인하고 **포트**를 적어 두세요.
2. 지상 관제 소프트웨어가 정확히 그 포트에서 수신하는지 확인하세요. 노트북에서 5600 / 14550을 쓰는 것은 첫 번째 드론뿐이고, 그다음 드론마다 자기 포트가 있습니다.
3. 노트북 방화벽에서 그 포트의 인바운드 UDP를 허용하세요. Windows에서는 **개인** 및 **공용** 네트워크에서 QGroundControl이나 Mission Planner를 허용하세요.
4. 노트북에서 `tailscale status`를 실행하고 드론이 나열되는지 확인하세요.

자세한 내용은 [지상국에서 텔레메트리가 없을 때](https://docs.uavmatrix.com/ko/troubleshooting/no-telemetry-in-gcs/)와 [지상국에서 영상이 없을 때](https://docs.uavmatrix.com/ko/troubleshooting/no-video-in-gcs/)를 참고하세요.

## 명령이 실패할 때

- 드론이 **온라인**이어야 합니다.
- 명령은 소유자와 관리자만 보낼 수 있습니다. 뷰어에게는 명령 버튼이 보이지 않으며, 서버도 뷰어의 명령을 거부합니다.
- 무장, 무장 해제, 비행 전 캘리브레이션에는 UAVcast-Pro 6.3.0_rc13 이상이 필요합니다. [UAVcast-Pro 업데이트](https://docs.uavmatrix.com/ko/get-started/updating/)를 하세요.
- 비행 컨트롤러가 명령을 거부할 수 있습니다. 예를 들어 사전 무장 점검에 실패한 상태에서 무장하려 하면 그렇습니다. 지도 팝업이나 **로그** 탭에서 그 메시지를 읽으세요.

## 프록시가 느리거나 불완전할 때

**프록시로 열기**는 페이지 요청마다 드론의 링크를 거치며, 요청 하나당 30초이고 실시간(WebSocket) 기능은 전달하지 않습니다. 이동통신 신호가 약하면 페이지가 다 읽힐 때까지 기다리거나, VPN에 참여한 뒤 **VPN으로 열기**를 사용하세요. [UAVcast-Pro 원격으로 열기](https://docs.uavmatrix.com/ko/fleet-manager/fleet/remote-uavcast/)를 참고하세요.

## 초대를 받지 못했을 때

받을 사람에게 스팸 메일함을 확인해 달라고 하세요. **팀**에서 **대기 중인 초대** 아래의 이메일을 확인하세요. 주소가 잘못되었으면 **철회**하고 다시 초대하세요. 초대는 7일 후에 만료됩니다.

## 그래도 해결되지 않을 때

지원 버튼에서 스크린샷과 함께 티켓을 열거나 [support@uavmatrix.com](mailto:support@uavmatrix.com)으로 이메일을 보내세요. 드론의 이름과 장치 ID(UAV 페이지에 있음)를 함께 적으세요. 티켓에는 이미지만 첨부할 수 있으므로, UAVcast-Pro 로그 묶음(ZIP)은 티켓 번호와 함께 [support@uavmatrix.com](mailto:support@uavmatrix.com)으로 이메일 보내세요. [지원](https://docs.uavmatrix.com/ko/fleet-manager/support/)과 [로그 수집](https://docs.uavmatrix.com/ko/troubleshooting/collect-logs/)을 참고하세요.

Source: https://docs.uavmatrix.com/ko/fleet-manager/troubleshooting/

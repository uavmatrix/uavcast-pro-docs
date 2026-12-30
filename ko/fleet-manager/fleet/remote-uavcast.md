# UAVcast-Pro 원격으로 열기

> Fleet Manager의 내장 프록시로 드론의 UAVcast-Pro 설정에 어디서든 접속하세요. VPN도, 포트 포워딩도 필요 없습니다.

드론과 같은 네트워크에 있지 않아도 드론의 UAVcast-Pro 설정(카메라, 모뎀, 지상국 등)을 바꿀 수 있습니다. [UAV 페이지](https://docs.uavmatrix.com/ko/fleet-manager/fleet/uav-details/)의 **UAVcast 애플리케이션** 카드에는 **Open via Proxy** 버튼이 있습니다. 이 버튼은 Fleet Manager의 암호화된 연결을 거쳐 드론에 접속하며, 온라인 드론이라면 모두 동작하고 VPN이 필요 없습니다. 설정 변경과 기본 관리에 사용하세요.

프록시는 소유자와 관리자만 쓸 수 있습니다. 뷰어가 시도하면 Fleet Manager가 다음 메시지와 함께 막습니다: **접근 거부. 관리자만 UAVcast에 원격으로 접속할 수 있습니다.**

## 프록시로 열기

1. UAV 페이지에서 **프록시로 열기**를 선택하세요.
2. **프록시를 통한 UAVcast 원격 접속** 창을 읽고 **계속**을 선택하세요.
3. UAVcast-Pro가 새 탭의 **애플리케이션** 페이지로 열립니다. 드론의 UAVcast-Pro 사용자로 로그인하세요. 프록시는 Fleet Manager 로그인 정보를 넘겨주지 않습니다. (아직 UAVcast-Pro 사용자가 없는 드론은 로그인 없이 열립니다.)

![사용할 수 없는 기능 목록이 있는 ‘프록시를 통한 UAVcast 원격 접속’ 창](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--proxy-warning.webp)

*‘프록시를 통한 UAVcast 원격 접속’ 창. ‘WebSocket 기능을 사용할 수 없음’ 항목에 실시간 텔레메트리, MAVLink 연결 상태, 비행 지도가 나열되어 있습니다.*

프록시는 일반 페이지 요청만 전달하며 실시간 연결은 전달하지 않습니다. **WebSocket 기능을 사용할 수 없음**은 다음 기능이 프록시를 거쳐서는 동작하지 않는다는 뜻입니다:

- 실시간 텔레메트리와 실시간 갱신
- MAVLink 연결 상태
- 비행 지도

요청 하나가 끝나기까지 30초가 주어집니다. 느린 연결에서는 큰 페이지가 **요청 시간이 초과되었습니다. UAVcast에 연결할 수 없는 것 같습니다.** 오류와 함께 시간 초과될 수 있습니다. 드론이 오프라인이면 다음 메시지가 나옵니다: **드론이 오프라인입니다. UAVcast 인터페이스를 사용할 수 없습니다.**

> **프록시를 통해 네트워크 설정을 바꿀 때는 주의하세요**
>
> 프록시는 드론 자체의 인터넷 연결을 통해 동작합니다. 모뎀, 네트워크 우선순위 또는 VPN 설정을 바꾸었는데 드론의 인터넷 연결이 끊기면 프록시도 함께 끊깁니다. 그러면 고치려고 현장에서 드론에 직접 접근해야 합니다.

Source: https://docs.uavmatrix.com/ko/fleet-manager/fleet/remote-uavcast/

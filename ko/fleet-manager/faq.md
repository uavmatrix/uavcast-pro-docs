# Fleet Manager 자주 묻는 질문

> Fleet Manager 자주 묻는 질문에 답합니다. 드론 수 제한, 라이선스, VPN, 지상국, ArduPilot과 PX4, 데이터 보관, 드론 이전에 관한 내용입니다.

### Fleet Manager를 쓰려면 무엇이 필요한가요?

UAVmatrix 계정과, 활성화된 라이선스로 UAVcast-Pro를 실행하는 드론이 필요합니다. 드론마다 라이선스를 조직 구성원이 소유하고 있어야 합니다. [라이선스와 좌석](https://docs.uavmatrix.com/ko/fleet-manager/licenses/)을 참고하세요.

### Fleet Manager에 추가 비용이 드나요?

아니요. Fleet Manager는 UAVcast-Pro 라이선스에 포함되어 있습니다. 별도의 구독은 없으며, 팀 구성원은 무료입니다.

### 드론을 몇 대까지 관리할 수 있나요?

Fleet Manager 자체에는 제한이 없습니다. 드론마다 UAVcast-Pro 라이선스를 따로 활성화해야 하므로, 드론 수는 보유한 라이선스와 장치 슬롯 수를 따릅니다.

### 팀 구성원에게 라이선스가 필요한가요?

아니요. 필요한 만큼 관리자와 뷰어를 초대하세요. [팀 구성원 초대](https://docs.uavmatrix.com/ko/fleet-manager/team/)를 참고하세요.

### 역할에는 무엇이 있나요?

**소유자**, **관리자**, **뷰어**입니다. “Member” 역할은 없습니다. [역할과 권한](https://docs.uavmatrix.com/ko/fleet-manager/team/roles-and-permissions/)을 참고하세요.

### 페어링 코드는 어디서 나오나요?

드론에서 나옵니다. UAVcast-Pro에서 **편대 관리 → Fleet Manager에 연결**을 여세요. 5분 동안 유효한 8자리 숫자 코드가 표시됩니다. 이 코드를 Fleet Manager의 **편대 → 장치 페어링**에 입력하세요. [첫 드론 추가하기](https://docs.uavmatrix.com/ko/fleet-manager/pair-uav/)를 참고하세요.

### Fleet Manager는 4G/LTE에서 동작하나요?

네. 드론은 TCP 8883으로 Fleet Manager에 먼저 연결하므로, 공인 IP가 없어도 이동통신사의 NAT 뒤에서 동작합니다. 이동통신사가 포트 8883을 차단하지 않아야 합니다.

### VPN이 필요한가요?

Fleet Manager를 통해 드론의 영상과 텔레메트리를 지상국으로 보낼 때만 필요합니다. 지도, 텔레메트리, 명령, 미션, 터미널, UAVcast-Pro 원격 접속은 VPN 없이도 모두 동작합니다. [네트워크와 VPN](https://docs.uavmatrix.com/ko/fleet-manager/network/)을 참고하세요.

### 지상국 한 대가 드론 여러 대를 받을 수 있나요?

네. [스트림 바인딩](https://docs.uavmatrix.com/ko/fleet-manager/network/stream-bindings/)마다 그 지상국에 포트 묶음이 따로 할당되며, 두 번째 카메라와 오디오를 위한 포트도 포함됩니다. 첫 번째 드론은 5600 / 14550을 사용합니다.

### 내 ZeroTier나 Tailscale 네트워크를 계속 쓸 수 있나요?

네, Fleet Manager의 스트림 바인딩이 필요하지 않다면 가능합니다. 페어링할 때 VPN을 사용하지 않을 수 있습니다. VPN을 사용하기로 하면, 이미 Tailscale 네트워크에 있는 드론은 조직의 네트워크로 옮겨집니다. ZeroTier에 있는 드론은 ZeroTier 네트워크를 유지한 채 조직의 네트워크에도 함께 참여합니다. ZeroTier 네트워크에서는 드론의 페어링을 해제할 때에만 빠져나옵니다.

### ArduPilot과 PX4에서도 동작하나요?

Fleet Manager는 UAVcast-Pro가 통신하는 MAVLink 비행 컨트롤러라면 ArduPilot이든 PX4든 동작합니다. 실시간 지도, 텔레메트리, 상태, 터미널, 스트림 바인딩은 똑같습니다. 비행 모드 조작은 Copter, Plane, Rover, Sub에 대한 ArduPilot 모드를 사용하고, 미션 명령 목록도 ArduPilot 명칭을 따릅니다. 그러므로 PX4에서는 지상국에서 모드를 바꾸고 미션을 계획하세요.

### Fleet Manager만으로 드론을 비행시킬 수 있나요?

Fleet Manager에서는 모드를 바꾸고, 무장하고, 미션을 시작, 일시정지, 중지할 수 있습니다. 수동 스틱 조작용으로 만들어지지 않았습니다. 항상 지상국이나 RC 송신기로 조종하는 파일럿이 제어권을 갖도록 하고, 현지 규정을 따르세요.

### 비행 기록은 얼마나 보관되나요?

기본값은 최대 1년입니다. 소유자와 관리자는 7일, 14일, 30일, 60일, 90일 또는 6개월로 줄일 수 있습니다. [비행 기록](https://docs.uavmatrix.com/ko/fleet-manager/map/flight-history/#how-long-history-is-kept)을 참고하세요.

### 비행 로그를 내보낼 수 있나요?

현재는 지원하지 않습니다. Fleet Manager는 지도에서 비행을 다시 재생하지만, 파일을 내보내지 않으며 `.tlog`, DataFlash 또는 영상을 저장하지 않습니다.

### Fleet Manager가 이메일로 알림을 보내나요?

아직은 아닙니다. 상태는 지도, 편대 목록, UAV 페이지에 실시간으로 표시됩니다. [상태 표시와 알림](https://docs.uavmatrix.com/ko/fleet-manager/alerts-and-status/)을 참고하세요.

### 드론과 연결이 끊기면 어떻게 되나요?

데이터가 20초 동안 없으면 **오프라인**으로 표시되며, 링크가 돌아오면 드론이 스스로 다시 연결됩니다. 기체가 어떻게 동작할지는 비행 컨트롤러의 자체 페일세이프가 결정합니다. Fleet Manager는 연결이 끊겼을 때 아무 명령도 보내지 않습니다.

### 드론을 다른 조직으로 옮기려면 어떻게 하나요?

현재 조직에서 드론을 제거한 다음(이때 그 조직의 기록도 삭제됩니다), 새 조직에 페어링하세요. [드론 제거 또는 이전](https://docs.uavmatrix.com/ko/fleet-manager/fleet/remove-or-transfer/)을 참고하세요.

### 다른 이메일로 라이선스를 구매했어요. 어떻게 하나요?

그 이메일을 조직에 초대하거나, 지원팀에 요청해 계정에 추가 라이선스 이메일로 등록하세요. [다른 이메일로 구매한 라이선스](https://docs.uavmatrix.com/ko/fleet-manager/licenses/#licenses-bought-with-another-email)를 참고하세요.

### 모바일 앱이 있나요?

브라우저에서 휴대폰에 맞춘 [간편 보기](https://docs.uavmatrix.com/ko/fleet-manager/lite-view/)를 사용할 수 있습니다.

### 내 데이터는 안전한가요?

드론마다 자체 TLS 클라이언트 인증서가 있고, 조직마다 암호화된 VPN이 따로 있으며, 역할은 서버에서 강제로 적용됩니다. [보안과 개인정보](https://docs.uavmatrix.com/ko/fleet-manager/security/)를 참고하세요.

Source: https://docs.uavmatrix.com/ko/fleet-manager/faq/

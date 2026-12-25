# 자주 묻는 질문

> UAVcast-Pro 하드웨어, LTE 모뎀, 지상국, 포트, 오프라인 사용, 라이선스, 업데이트, 녹화, Fleet Manager 페어링에 대한 짧은 답변.

## 하드웨어와 설정

### LTE 모뎀이 필요한가요?

아니요. UAVcast-Pro는 4G/LTE, Wi-Fi, 이더넷 등 모든 IP 연결에서 동작합니다. 모뎀이 있으면 Wi-Fi 범위를 벗어나서도 비행할 수 있습니다. 많은 운용자가 Wi-Fi로 시험해 본 뒤, 비행 전에 **네트워크 → 네트워크 우선순위 → 모뎀 우선 (실외 모드)** 경로에서 바꿉니다.

### 어떤 컴퓨터에서 UAVcast-Pro를 실행할 수 있나요?

arm64 또는 amd64의 64비트 Linux 보드나 PC에서 Raspberry Pi OS, Debian 또는 Ubuntu가 돌아가면 사용할 수 있습니다. Raspberry Pi Zero 2 W, 3, 4, 5, NVIDIA Jetson, Orange Pi, x86 미니 PC가 여기에 해당합니다. 영상 처리에 여유 있는 선택은 Raspberry Pi 4나 5입니다. [지원 하드웨어](https://docs.uavmatrix.com/ko/reference/supported-hardware/)를 참고하세요.

### 어떤 비행 컨트롤러를 지원하나요?

USB 또는 TELEM 포트로 MAVLink를 지원하는 비행 컨트롤러라면 모두 가능합니다. Pixhawk와 Cube 계열 보드, Matek 같은 보드에서 돌아가는 ArduPilot(Copter, Plane, Rover, VTOL 등 모든 기체 종류)과 PX4가 여기에 해당합니다. 텔레메트리, 영상, 지상국으로의 전송은 모두 동작합니다. 비행 지도와 Fleet Manager의 비행 모드 버튼은 ArduPilot의 모드 이름을 씁니다. PX4를 쓴다면 지상국에서 모드를 바꾸세요.

### 비행 컨트롤러의 USB 포트로 연결할 수 있나요?

네, 가장 간단한 방법입니다. 연결한 뒤 **포트**를 **자동**으로 두세요. 데이터를 주고받을 수 있는 짧은 케이블을 사용하세요. 찾지 못하면 [MAVLink 하트비트가 없을 때](https://docs.uavmatrix.com/ko/troubleshooting/no-mavlink-heartbeat/)를 참고하세요.

## 지상국과 네트워크

### 어떤 지상국을 쓸 수 있나요?

UDP로 MAVLink를 받는 소프트웨어라면 모두 가능합니다. QGroundControl, Mission Planner, MAVProxy가 여기에 포함됩니다. 영상은 RTP/UDP를 통한 H.264이며, QGroundControl과 Mission Planner가 이를 바로 재생합니다. GStreamer와 VLC도 동작합니다. [지상국과 영상](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/)을 참고하세요.

### 여러 지상국에서 동시에 볼 수 있나요?

네. **지상국** 아래에 컴퓨터마다 대상을 하나씩 추가하세요. 각 대상에는 영상과 텔레메트리를 켜고 끄는 스위치가 따로 있습니다. 보기만 해야 하는 지상국에는 **읽기 전용**을 선택하세요. [여러 지상국으로 스트리밍](https://docs.uavmatrix.com/ko/guides/multiple-ground-stations/)을 참고하세요.

### 어떤 포트를 사용하나요?

기본값으로 텔레메트리는 각 지상국의 UDP **14550**으로, 영상은 UDP **5600**으로 전송됩니다. 두 번째 카메라는 영상 포트 + 1을, 오디오는 영상 포트 + 2를 사용합니다. 웹 인터페이스는 포트 **80**에서 열립니다. 전체 목록은 [포트와 프로토콜](https://docs.uavmatrix.com/ko/reference/ports-and-protocols/)에 있습니다.

### 라우터에서 포트 포워딩이 필요한가요?

아니요. 4G를 쓸 때는 드론과 지상국을 같은 VPN에 두세요. 라이선스에 포함된 Fleet Manager VPN이나 직접 만든 Tailscale 또는 ZeroTier 네트워크를 쓰면 됩니다. 드론은 텔레메트리와 영상을 지상국의 VPN 주소로 보냅니다. [4G로 가시권 밖 비행하기](https://docs.uavmatrix.com/ko/guides/bvlos-4g/)를 참고하세요.

### TCP 5760으로 아직 연결할 수 있나요?

아니요. v6.5.0부터 TCP 5760이 닫혀서, 추가한 지상국만 데이터를 받습니다. 컴퓨터를 대상으로 추가하고 UDP를 사용하세요.

### 인터넷이 없어도 동작하나요?

네. 비행 컨트롤러 연결, 텔레메트리, 영상은 인터넷을 기다리지 않고 전원을 켜는 순간 시작하므로, 로컬 Wi-Fi 네트워크나 무선 링크로도 동작합니다. 라이선스를 활성화하려면 인터넷이 한 번 필요합니다. 그 뒤에는 연결이 끊겨서 라이선스 확인이 실패해도 장치가 비활성화되지 않습니다.

## 라이선스와 계정

> 드론을 활성화하려면 UAVcast-Pro 라이선스가 필요합니다. UAVmatrix 스토어에서 구매하세요.
>
> [UAVcast-Pro 구매](https://uavmatrix.com/ko/checkout) · [요금제와 가격 보기](https://uavmatrix.com/ko/products)

### 라이선스가 활성화되지 않습니다. 어떻게 해야 하나요?

[라이선스가 활성화되지 않음](https://docs.uavmatrix.com/ko/troubleshooting/license-activation-failed/)을 참고하세요. 흔한 원인은 키를 잘못 입력했거나, 남은 장치 슬롯이 없거나, 장치에 인터넷이 없는 경우입니다.

### 라이선스가 만료되면 어떻게 되나요?

UAVcast-Pro가 잠깁니다. 웹 인터페이스에서는 **애플리케이션**만 열리고, 갱신할 때까지 텔레메트리, 영상 및 다른 서비스가 모두 멈춥니다. 만료일 전에 스토어에서 갱신한 뒤, 드론에서 키를 **확인**하세요. [라이선스 만료 시](https://docs.uavmatrix.com/ko/get-started/license-activation/#when-a-license-expires)를 참고하세요.

### Fleet Manager가 라이선스에 포함되나요?

네. VPN을 포함한 Fleet Manager는 UAVcast-Pro 라이선스에 추가 비용 없이 포함됩니다.

### SD 카드를 교체했습니다. 새 라이선스가 필요한가요?

아니요. 다만 장치는 새 장치로 간주되어 슬롯을 하나 차지합니다. **애플리케이션 → 라이선스 관리자 → 활성화된 장치**에서 이전 항목을 등록 해제하세요.

### Fleet Manager는 별도 제품인가요?

Fleet Manager는 여러 드론을 관리하는 UAVmatrix의 웹 대시보드이며, [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/)에서 이용할 수 있습니다. UAVcast-Pro 라이선스에 포함되어 있습니다. uavmatrix.com 계정으로 로그인하며, 페어링하는 드론마다 조직 구성원이 소유한 활성 UAVcast-Pro 라이선스가 있어야 합니다. [Fleet Manager](https://docs.uavmatrix.com/ko/fleet-manager/)를 참고하세요.

### 드론을 Fleet Manager와 페어링하려면 어떻게 하나요?

UAVcast-Pro에서 **플리트 관리**를 열고 **Fleet Manager에 연결**을 누르세요. 5분 안에 Fleet Manager의 **편대 → 장치 페어링**에서 8자리 코드를 입력하세요. [첫 UAV 페어링하기](https://docs.uavmatrix.com/ko/fleet-manager/pair-uav/)를 참고하고, 실패하면 [페어링 코드가 잘못되었거나 만료됨](https://docs.uavmatrix.com/ko/troubleshooting/pairing-code-invalid/)을 확인하세요.

## 업데이트와 데이터

### UAVcast-Pro는 어떻게 업데이트하나요?

**애플리케이션 → 애플리케이션 업데이트**로 가서, **업데이트할 버전 선택**에서 버전을 고르고 **지금 업데이트**를 누르세요. 카드에 **재시작 대기 중**이 표시되면 **지금 다시 시작**을 누르세요. 설치 프로그램을 다시 실행할 수도 있습니다.

### v4나 v5의 설정을 가져올 수 있나요?

아니요. v6는 새 데이터베이스를 사용하므로, 새로 설치한 뒤 다시 설정해야 합니다. v6 안에서는 **애플리케이션 → 데이터베이스 → 데이터베이스 백업**과 **데이터베이스 복원**으로 설치 사이에 설정을 옮길 수 있습니다.

### UAVcast-Pro로 영상을 녹화할 수 있나요?

네, v6.5.1부터 가능합니다. 비행 지도에서 카메라 1과 2를 녹화하거나, 드론이 무장되어 있는 동안 자동으로 녹화할 수 있습니다. 텔레메트리 로그도 함께 저장됩니다. [비행을 녹화하고 분석하기](https://docs.uavmatrix.com/ko/guides/recording-flight-review/)를 참고하세요.

### UAVcast-Pro는 파일을 어디에 저장하나요?

`/opt/uavcast-pro`에 있으며, 데이터베이스 `uavcast.db`와 `logs/`, `recordings/`, `missions/` 폴더가 들어 있습니다. [서비스와 파일](https://docs.uavmatrix.com/ko/reference/services-and-files/)을 참고하세요.

### 관리자 비밀번호를 잊어버렸습니다

웹 인터페이스에는 비밀번호 재설정 기능이 없습니다. 다른 관리자가 **사용자**에서 내 사용자 계정을 삭제한 뒤 다시 만들 수 있습니다. 본인이 유일한 관리자였다면 자가 복구는 할 수 없으므로, [관리자 비밀번호를 잊어버렸을 때](https://docs.uavmatrix.com/ko/uavcast-pro/users/#forgot-the-admin-password)에 나온 정보와 함께 **[support@uavmatrix.com](mailto:support@uavmatrix.com)**으로 문의하세요.

### 어디서 도움을 받을 수 있나요?

[지원을 위한 로그 수집](https://docs.uavmatrix.com/ko/troubleshooting/collect-logs/) 문서대로 로그를 수집한 뒤 **[support@uavmatrix.com](mailto:support@uavmatrix.com)**으로 이메일을 보내거나, [UAVmatrix Discord](https://discord.gg/xwqMTXh)에서 질문하세요.

Source: https://docs.uavmatrix.com/ko/troubleshooting/faq/

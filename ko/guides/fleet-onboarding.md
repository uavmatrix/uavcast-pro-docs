# Fleet Manager로 드론 편대 등록하기

> 라이선스를 계획한 뒤 UAVcast-Pro 드론 20대 이상의 이름을 정하고 페어링해 UAVmatrix Fleet Manager에 연결합니다. 팀 역할, 조직 VPN, 스트림 바인딩도 함께 설정합니다.

이 가이드는 예를 들어 드론 20대로 이루어진 편대를 한 번에 [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/ko/fleet-manager/)에 등록하는 과정을 안내합니다. 라이선스, 이름 지정, 페어링, 조직 VPN, 그리고 지상국과 드론의 연결까지 다룹니다. 각 드론에는 이미 UAVcast-Pro가 설치되어 있고 비행 컨트롤러가 연결되어 있으며 인터넷에 접속할 수 있다고 가정합니다.

## 1. 라이선스 계획

드론을 페어링할 수 있는지는 두 가지 규칙으로 정해집니다.

- **드론마다 장치에 활성화된 UAVcast-Pro 라이선스가 있어야 합니다.** 라이선스 하나로 여러 드론을 감당할 수 있습니다. **허용 장치** 수가 슬롯 수입니다. 드론 20대라면 라이선스가 하나든 여럿이든 슬롯이 모두 합쳐서 20개 있어야 합니다.
- **라이선스는 페어링할 조직의 구성원이 소유해야 합니다.** Fleet Manager는 라이선스를 구매한 스토어 계정의 이메일 주소를 구성원의 이메일 주소와 맞춰 봅니다. 구매 담당자가 다른 계정으로 라이선스를 샀다면, 그 계정을 조직에 초대하거나 지원팀에 구매 이메일을 사용자 계정에 추가해 달라고 요청하세요.

페어링하는 날 전에 이것을 확인하세요. 조직 밖 사람의 라이선스를 쓰는 드론은 **이 조직의 구성원 중 라이선스를 소유한 사람이 없습니다** 메시지와 함께 거부됩니다.

## 2. 조직과 팀 설정

1. [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/)에 uavmatrix.com 계정으로 로그인해 조직을 만드세요. [조직 설정](https://docs.uavmatrix.com/ko/fleet-manager/set-up-organization/)을 보세요.
2. **팀** 아래에서 팀원을 초대하세요. 소유자와 관리자는 드론을 페어링하고, 제어하고, 제거할 수 있습니다. 뷰어는 보기만 할 수 있습니다. [역할과 권한](https://docs.uavmatrix.com/ko/fleet-manager/team/roles-and-permissions/)을 보세요.
3. 드론이 많다면 관리자 두세 명이 페어링 작업을 나누세요. 사용자 한 명은 분당 페어링을 5건까지 완료할 수 있습니다. 이 제한은 무차별 대입(brute-force) 추측을 막고, 한 사람이 드론 20대를 연속으로 페어링하는 속도도 늦춥니다.

## 3. 페어링 전에 모든 드론 이름 짓기

UAVcast-Pro에서 드론이 가진 이름이 Fleet Manager에서도 그대로 쓰입니다. 예를 들어 `SURVEY-01` … `SURVEY-20`처럼 이름 규칙을 정하고, 그에 맞춰 기체에 이름표를 붙이세요.

각 드론에서 UAVcast-Pro → **플리트 관리**를 열고 **장치 이름**을 입력하세요. 이름이 없으면 드론은 호스트 이름으로 나타납니다. 나중에 Fleet Manager에서 이름을 바꿀 수 있습니다.

## 4. 드론 페어링

드론마다 반복하세요. 브라우저 창 두 개를 나란히 띄우면(드론의 UAVcast-Pro와 Fleet Manager) 한 대에 약 1분이 걸립니다.

1. UAVcast-Pro에서 **플리트 관리**를 열고 **Fleet Manager에 연결**을 누르세요. 8자리 **페어링 코드**가 나타납니다. 5분 후 만료됩니다.
2. Fleet Manager에서 **편대 → 장치 페어링**으로 가세요.
3. **조직 선택**을 고른 다음 **페어링 코드 입력**을 선택하세요.
4. **장치 확인** 단계에서 이름, 호스트 이름, 아키텍처, UAVcast 버전을 살펴보세요. 그래야 의도한 드론을 페어링하게 됩니다.
5. **VPN 연결**: 지상국이 조직 VPN으로 드론에 닿아야 한다면 **이 UAV에 VPN 사용**을 체크하세요. 드론이 이미 Tailscale을 쓴다면 **기존 VPN을 Fleet Manager 네트워크로 교체**를 고르면 드론이 조직 네트워크로 옮겨 갑니다.
6. **페어링 완료**를 선택하세요. UAVcast-Pro에서 **Fleet 연결** 상태가 **연결됨**으로 바뀝니다.

![Fleet Manager 페어링 마법사의 장치 확인 단계: UAV 이름, 호스트 이름, 아키텍처, UAVcast 버전 표시](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

*편대 → 장치 페어링, 장치 확인 단계.*

오류 목록과 그 의미는 [페어링 코드가 잘못되었거나 만료됨](https://docs.uavmatrix.com/ko/troubleshooting/pairing-code-invalid/)을 보세요. 전체 마법사 설명은 [첫 UAV 페어링하기](https://docs.uavmatrix.com/ko/fleet-manager/pair-uav/)에 있습니다.

## 5. 편대 점검

**편대**를 여세요. 모든 드론이 온라인으로 나열되어야 합니다. **편대 지도**에서는 비행 컨트롤러가 위치를 잡으면 각 드론이 GPS 위치에 나타납니다. **오프라인**으로 표시된 드론은 20초 동안 보고하지 않은 것입니다. [Fleet Manager에서 드론 오프라인](https://docs.uavmatrix.com/ko/troubleshooting/drone-offline-fleet-manager/)을 보세요.

## 6. 지상국 연결

1. **네트워크**로 가서, 조직 VPN이 아직 켜져 있지 않다면 **VPN 네트워크 사용**을 누르세요.
2. **장치 연결**을 누르고, **지상 관제소 (GCS)** 옵션을 고른 뒤 **GCS 연결 명령**을 복사하세요. Tailscale이 설치된 **지상국 노트북**의 터미널에서 실행하세요. UAVcast-Pro에는 붙여 넣지 마세요.
3. 노트북이 연결되면 **지상국** 아래에 나타납니다.
4. **스트림 바인딩**에서 **스트림 바인딩 추가**를 누르고, 각 드론을 그 영상을 받을 지상국에 연결하세요. 드론은 온라인 상태여야 합니다. Fleet Manager가 목적지를 드론에 보내기 때문입니다.
5. 각 바인딩은 지상국에서 자신만의 포트 묶음을 가집니다. 첫 드론은 기본값인 5600(영상)과 14550(텔레메트리)을 쓰고, 이후 드론마다 다음 빈 묶음을 씁니다. 각 바인딩에 표시된 포트로 지상국 소프트웨어를 설정하세요.

![여러 드론을 자동 할당된 포트를 가진 지상국 하나에 연결한 스트림 바인딩이 있는 Fleet Manager 네트워크 페이지](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*네트워크 → 스트림 바인딩: 각 바인딩은 지상국과 영상 및 텔레메트리 포트를 표시합니다.*

자세한 내용은 [지상국 연결](https://docs.uavmatrix.com/ko/fleet-manager/connect-gcs/)과 [스트림 바인딩](https://docs.uavmatrix.com/ko/fleet-manager/network/stream-bindings/)을 보세요.

> **듀얼 스트림과 오디오**
>
> 각 바인딩은 지상국에서 자신만의 포트 묶음을 가지며, 그 묶음에는 영상 포트 뒤에 드론의 두 번째 카메라와 오디오를 위한 자리도 있습니다. 그래서 여러 드론이 지상국 하나를 함께 쓸 수 있습니다.

## 7. 일상 운영

- **재페어링 필요**: Fleet Manager에 이 배지가 나타나면 UAVcast-Pro에서 드론을 한 번 다시 페어링하세요. 드론의 이름과 기록은 그대로 유지됩니다. [UAV 제거 또는 이전](https://docs.uavmatrix.com/ko/fleet-manager/fleet/remove-or-transfer/)을 보세요.
- **드론의 SD 카드나 보드를 교체**해도 슬롯이 저절로 풀리지는 않습니다. 같은 라이선스를 쓰는 드론 중 하나에서 **애플리케이션 → 라이선스 관리자 → 활성화된 장치**를 열어 이전 장치를 등록 해제한 다음 새 장치를 페어링하세요.
- **드론 원격 작업**: Fleet Manager의 UAV 상세 페이지에는 터미널, 로그, 재부팅 같은 작업이 있습니다. [UAV 상세](https://docs.uavmatrix.com/ko/fleet-manager/fleet/uav-details/)를 보세요.

Source: https://docs.uavmatrix.com/ko/guides/fleet-onboarding/

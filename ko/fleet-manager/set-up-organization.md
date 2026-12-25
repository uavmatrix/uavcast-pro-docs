# 조직 설정하기

> UAVmatrix 계정으로 Fleet Manager에 로그인하고, 드론과 팀이 속할 조직을 만들고, 조직을 바꾸거나 이름을 바꾸거나 삭제하세요.

Fleet Manager의 모든 것은 조직에 속합니다. 드론, 미션, VPN 네트워크, 스트림 바인딩, 팀 구성원이 여기에 해당합니다. 첫 드론을 페어링하기 전에 조직을 하나 만드세요.

## 로그인

Fleet Manager에는 별도의 비밀번호가 없습니다. [uavmatrix.com](https://uavmatrix.com/)에서 UAVcast-Pro 라이선스를 구매하고 관리할 때 쓰는 UAVmatrix 계정으로 로그인합니다.

1. [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/)에 접속해 **로그인**(또는 **시작하기**)을 선택하세요.
2. 이동한 UAVmatrix 페이지에서 로그인하세요. 계정이 없다면 그 페이지에서 만드세요.
3. Fleet Manager의 **대시보드**로 돌아옵니다.

> **라이선스를 소유한 이메일로 로그인하세요**
>
> Fleet Manager는 드론의 UAVcast-Pro 라이선스를 이메일로 대조해, 그 라이선스를 조직 구성원이 소유한 경우에만 드론을 받아들입니다. 라이선스를 구매한 계정으로 로그인하면 나중에 지원을 요청할 일이 줄어듭니다. [라이선스](https://docs.uavmatrix.com/ko/fleet-manager/licenses/)를 참고하세요.

프로필 정보(이름, 이메일, 비밀번호)는 Fleet Manager가 아니라 UAVmatrix 계정에서 관리합니다. **설정 → 프로필**에서 그곳으로 연결됩니다.

## 조직 만들기

1. 사이드바 위쪽의 조직 전환기를 열고 **조직 만들기**를 선택하세요. 아직 조직이 없으면 **편대**나 **네트워크** 같은 페이지에 **아직 조직이 없습니다**와 **조직 만들기** 버튼이 나타납니다.
2. **조직 이름**(2~50자)을 입력하세요. 예를 들어 회사 이름이나 “Survey Operations North”처럼 입력합니다. 원하면 **설명 (선택 사항)** 칸에도 입력하세요.
3. **만들기**를 선택하세요.

![조직 이름과 설명 칸이 있는 조직 만들기 대화 상자](https://docs.uavmatrix.com/img/screenshots/fleet-manager/onboarding--create-organization.webp)

*조직 만들기 대화 상자. Nordic Aerial Survey AS 같은 회사 이름이 입력되어 있습니다.*

조직을 만들면 내가 조직의 **소유자**가 됩니다. Fleet Manager는 이때 조직을 위한 비공개 VPN 네트워크도 백그라운드에서 만듭니다. 이 네트워크는 [VPN을 사용](https://docs.uavmatrix.com/ko/fleet-manager/network/)하기 전까지 꺼져 있습니다.

> **소유자 한 명당 조직은 하나입니다**
>
> 사용자는 조직을 하나만 만들(소유할) 수 있습니다. 두 번째 조직을 만들려고 하면 Fleet Manager가 **이미 소유한 조직이 있습니다**라고 답합니다. 그래도 고객사나 파트너사 등 다른 조직에서는 원하는 만큼 관리자나 뷰어로 참여할 수 있습니다.

## 조직 전환하기

여러 조직에 속해 있으면 사이드바 위쪽의 전환기에 **조직** 아래로 목록이 나옵니다. 고른 조직에 따라 **편대**, **편대 지도**, **미션**, **네트워크**와 대시보드에 나타나는 내용이 정해집니다. Fleet Manager는 이 브라우저에서 내 선택을 기억합니다.

![조직 두 개가 나열된 사이드바 조직 전환기](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard--organization-switcher.webp)

*열린 조직 전환기. Nordwind Aerial Services와 Nordwind R&D Sandbox가 보입니다.*

## 조직 이름 바꾸기 또는 삭제하기

**설정 → 조직**으로 가세요. 이 탭에는 내가 소유자나 관리자인 조직이 나옵니다.

- **이름 바꾸기 또는 설명 변경:** 소유자 또는 관리자. **이름**이나 **설명**을 편집하고 **변경 사항 저장**을 선택하세요.
- **삭제:** 소유자만 가능합니다. **조직 삭제**를 선택하고 확인하세요. 그러면 모든 드론, 텔레메트리 기록, 미션, 스트림 바인딩, 팀 구성원 자격이 제거되며, 되돌릴 수 없습니다.

![이름, 설명, 조직 삭제 버튼이 있는 설정의 조직 탭](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--organizations.webp)

*소유자가 보는 설정 → 조직. 변경 사항 저장과 조직 삭제 버튼이 있습니다.*

> **조직을 삭제하기 전에 드론 페어링을 해제하세요**
>
> 조직을 삭제해도 드론에는 알리지 않습니다. 드론마다 UAVcast-Pro에서 **Fleet 연결 해제**를 선택하기 전까지 드론은 계속 다시 연결을 시도합니다. 그러므로 먼저 각 드론의 UAV 페이지에서 드론을 제거하세요([드론 제거 또는 이전](https://docs.uavmatrix.com/ko/fleet-manager/fleet/remove-or-transfer/) 참고). 그러면 Fleet Manager가 드론의 페어링을 대신 해제합니다.

조직을 다른 사람에게 넘기려면 [소유권을 이전](https://docs.uavmatrix.com/ko/fleet-manager/team/#transfer-ownership)하세요.

## 다음 단계

- [첫 드론 추가하기](https://docs.uavmatrix.com/ko/fleet-manager/pair-uav/)
- [팀 구성원 초대](https://docs.uavmatrix.com/ko/fleet-manager/team/)

Source: https://docs.uavmatrix.com/ko/fleet-manager/set-up-organization/

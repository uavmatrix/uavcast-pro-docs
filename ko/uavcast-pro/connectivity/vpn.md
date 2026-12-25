# VPN

> 드론과 지상국을 Fleet Manager VPN 또는 직접 운영하는 Tailscale이나 ZeroTier 네트워크에 함께 두세요. 4G/LTE에서도 텔레메트리와 영상이 동작합니다.

4G/LTE에서는 드론이 이동통신사로부터 주소를 받는데, 지상국은 그 주소에 접근할 수 없습니다. VPN이 이 문제를 해결합니다. 드론과 지상국이 같은 사설 네트워크에 참여하고, 어디에 있든 어떤 네트워크를 쓰든 그 안에서 고정 주소를 받습니다. 사이드바에서 **가상 사설망 (VPN)** 페이지를 여세요.

가장 빠른 방법은 **Fleet Manager VPN**입니다. UAVcast-Pro 라이선스에 포함되어 있습니다. 이미 자체 Tailscale 테일넷이나 ZeroTier 네트워크를 운영하고 있다면, UAVcast-Pro가 대신 그쪽에 참여할 수 있습니다.

![가상 사설망 페이지: VPN 사용, Tailscale 선택, Fleet Manager 탭, VPN 정보에 연결 안 됨 표시](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Tailscale을 선택한 가상 사설망 페이지입니다. 드론이 아직 페어링되거나 로그인되지 않은 상태입니다.*

## VPN 선택 기준

|  | Fleet Manager VPN | Tailscale | ZeroTier |
| --- | --- | --- | --- |
| 계정 | 라이선스에 포함된 Fleet Manager 조직 | 자체 Tailscale 계정 | 자체 ZeroTier 네트워크(직접 관리) |
| 드론에서 설정 | 페어링 중이나 후에 클릭 한 번 | 브라우저 링크로 로그인하거나 인증 키 사용 | 네트워크 ID 붙여넣기 |
| 지상국 | Fleet Manager의 **네트워크** 페이지에서 참여, 스트림은 스트림 바인딩으로 설정 | 자신의 테일넷에 참여 | 네트워크에 참여 |
| 적합한 경우 | 대부분의 운영자와 모든 플릿 | 이미 Tailscale을 쓰는 팀 | 이미 ZeroTier를 쓰는 팀 |

이 페이지에서는 드론을 한 번에 하나의 VPN에만 연결할 수 있습니다.

> **UAVnet은 종료되는 중입니다**
>
> UAVnet(uavnet.uavmatrix.com에서 호스팅되는 UAVmatrix의 ZeroTier 컨트롤러)은 Fleet Manager로 대체되어 서비스가 종료됩니다. 드론이 UAVnet 네트워크를 사용한다면 Fleet Manager VPN으로 옮기세요. 이 페이지의 **UAVNet 컨트롤러 열기** 버튼은 UAVnet을 엽니다.

## Fleet Manager VPN

Fleet Manager VPN은 조직의 사설 네트워크로, Tailscale 클라이언트 위에서 Fleet Manager가 운영합니다. Tailscale 계정은 필요하지 않습니다.

1. Fleet Manager에서 **네트워크**를 열고, 아직 켜져 있지 않다면 **VPN 네트워크 사용**을 선택하세요. [네트워크 및 VPN](https://docs.uavmatrix.com/ko/fleet-manager/network/)을 참고하세요.
2. [드론을 페어링](https://docs.uavmatrix.com/ko/uavcast-pro/fleet-pairing/)하고, 페어링 마법사에서 **이 UAV에 VPN 사용**을 체크된 상태로 두세요. 이미 페어링된 드론은 이 페이지의 **Fleet Manager** 탭(아래 참고)에서 연결하거나, Fleet Manager의 **네트워크** 페이지에서 **드론에 전송**을 눌러 연결합니다.
3. 각 지상국을 Fleet Manager의 **네트워크** 페이지에서 네트워크에 올리세요: [지상국 연결하기](https://docs.uavmatrix.com/ko/fleet-manager/connect-gcs/).
4. 스트림은 [스트림 바인딩](https://docs.uavmatrix.com/ko/fleet-manager/network/stream-bindings/)으로 보내세요. Fleet Manager가 드론의 [지상국](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/) 페이지에 대상을 자동으로 추가합니다.

4G에서 비행하는 단계별 설정은 [4G로 가시권 밖 비행하기](https://docs.uavmatrix.com/ko/guides/bvlos-4g/)에 나와 있습니다.

## Tailscale

자체 테일넷용이나, 이미 페어링된 드론의 Fleet Manager VPN용으로 사용하세요. UAVcast-Pro가 Tailscale을 설치합니다. 세 개의 탭 중 하나에서 드론이 로그인하는 방법을 고르세요.

**웹 로그인**

1. **VPN 사용**을 **예**로 설정하고 **서비스**에서 **Tailscale**을 선택하세요.
2. **웹 로그인**에서 **로그인 URL 생성**을 선택한 다음 **이 기기 인증**을 선택하세요.
3. 새 탭에서 Tailscale에 로그인하고 기기를 승인하세요.
4. UAVcast-Pro로 돌아오면 상태가 **연결됨**으로 바뀌고 **IPv4 주소**, **호스트 이름**, **테일넷**이 표시됩니다.

**인증 키**

1. [Tailscale 관리 콘솔](https://login.tailscale.com/admin/settings/keys)에서 인증 키를 생성하세요. 사전 승인되도록 만드세요. 드론을 여러 대 설정한다면 재사용 가능하게 만드세요.
2. UAVcast-Pro에서 **Tailscale**을 선택하고, **인증 키**를 연 다음 키(`tskey-auth-…`)를 붙여넣으세요. 필요하면 **호스트 이름 (선택 사항)** 항목을 설정하세요.
3. **인증 키로 연결**을 선택하세요.

브라우저를 바로 쓸 수 없는 드론이나, 여러 대의 드론을 같은 방식으로 설정할 때 사용하세요.

**Fleet Manager**

드론이 [Fleet Manager와 페어링](https://docs.uavmatrix.com/ko/uavcast-pro/fleet-pairing/)되어 있고 조직에서 VPN을 사용하도록 설정되어 있다면 **Fleet Manager VPN에 연결**을 선택하세요. 연결에는 최대 30초가 걸릴 수 있습니다. 그러면 상태에 **Fleet Manager에 연결됨**이 표시됩니다.

아직 페어링하지 않았나요? 탭에 **Fleet Manager와 페어링되지 않음**이 표시되며, **Fleet Manager 페어링으로 이동** 링크도 나옵니다.

지상국에 Tailscale을 설치하고 같은 테일넷에 로그인한 다음, 그 Tailscale IP(`100.x.y.z`)를 지상국 페이지에서 대상으로 사용하세요.

연결된 상태에서 **인터페이스 끄기**는 로그아웃하지 않고 Tailscale 인터페이스를 끄고, **인터페이스 켜기**는 다시 켜며, **로그아웃**은 기기를 테일넷에서 제거합니다.

> **Fleet Manager VPN은 자체 Tailscale 로그인을 대체합니다**
>
> Fleet Manager VPN은 Fleet Manager 고유의 로그인 서버를 사용하는 Tailscale 위에서 동작합니다. 여기에 연결하면 드론이 자체 테일넷에서 로그아웃됩니다. SSH 세션이 그 테일넷을 통해 이어지고 있다면 끊어집니다. 이 작업은 로컬 네트워크에서 하세요.

## ZeroTier

직접 ZeroTier 네트워크를 운영한다면 이 방법을 사용하세요. 예를 들면 ZeroTier Central이나 자체 컨트롤러에서 운영하는 경우입니다.

### 드론 연결

1. UAVcast-Pro에서 **가상 사설망 (VPN)** 페이지로 가세요.
2. **VPN 사용**을 **예**로 설정하세요.
3. **서비스**에서 **ZeroTier**를 고르세요.
4. 16자리 네트워크 ID를 **네트워크 ID** 칸에 붙여넣고 **네트워크 연결**을 선택하세요.
5. 네트워크가 비공개라면 ZeroTier 컨트롤러에서 드론을 승인하세요. 그러면 **ZeroTier 네트워크** 패널에 **연결됨**과 **장치 IP**가 표시됩니다.

**ACCESS_DENIED**는 해당 구성원이 아직 승인되지 않았다는 뜻입니다.

### 지상국 연결

1. 지상국 컴퓨터에 [ZeroTier One](https://www.zerotier.com/download/)을 설치하세요.
2. 같은 네트워크 ID에 참여하세요. Windows와 macOS에서는 ZeroTier 트레이 아이콘이나 메뉴 막대 아이콘에서 **새 네트워크 참여**를 선택하고, Linux에서는 `sudo zerotier-cli join <network-id>`를 실행하세요.
3. 컨트롤러에서 지상국을 승인하고, 받은 IP 주소를 확인하세요.

[지상국](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/) 페이지에서 **대상 IP 또는 호스트**를 지상국의 **ZeroTier** IP로 설정하세요. 이제 텔레메트리와 영상이 VPN을 통해 전송됩니다.

> **Wi-Fi와 4G 사이의 전환**
>
> ZeroTier와 Tailscale은 사용 가능한 가장 좋은 네트워크를 따라갑니다. 현장에서 Wi-Fi로 시작해도, Wi-Fi 범위를 벗어나면 주소를 바꾸지 않고 링크가 모뎀으로 옮겨 갑니다.

## 설정 항목

| 설정 | 기본값 | 값 | 참고 |
| --- | --- | --- | --- |
| **VPN 사용** | **아니요** | **예**, **아니요** |  |
| **서비스** | **ZeroTier** | **ZeroTier**, **Tailscale** | VPN을 켜기 전까지 비활성화됩니다. |
| **네트워크 ID** (ZeroTier) | 비어 있음 | 16자리 ZeroTier 네트워크 ID | 자체 ZeroTier 컨트롤러에서 가져온 값입니다. |
| **인증 키** (Tailscale) | 비어 있음 | `tskey-auth-…` |  |
| **호스트 이름 (선택 사항)** (Tailscale) | 시스템 호스트 이름 | 텍스트 | Tailscale 관리 콘솔에 표시되는 이름입니다. |

## 문제 해결

| 증상 | 확인할 내용 |
| --- | --- |
| ZeroTier에 **ACCESS_DENIED**가 표시됨 | ZeroTier 컨트롤러에서 구성원을 승인하세요. |
| 연결됨, 하지만 지상국에 텔레메트리 없음 | 대상이 여전히 LAN IP를 사용합니다. 지상국의 VPN IP를 쓰고, 지상국 방화벽에서 UDP 14550과 5600을 허용하세요. |
| *사용 가능한 VPN 정보가 없습니다* | VPN이 꺼져 있거나 서비스가 실행 중이 아닙니다. **VPN 사용**과 **작업 로그**를 확인하세요. |
| Tailscale 웹 로그인에 *인증 URL 없음* 표시 | **인증 키** 탭을 대신 사용하세요. |

인터페이스는 [네트워크](https://docs.uavmatrix.com/ko/uavcast-pro/connectivity/networks/) 페이지에 `zt…` (ZeroTier) 또는 `tailscale0`으로 나타나며, **VPN**으로 표시됩니다.

그래도 해결되지 않나요? [VPN은 연결됐지만 드론에 접속할 수 없음](https://docs.uavmatrix.com/ko/troubleshooting/vpn-cant-reach-drone/)을 참고하세요.

Source: https://docs.uavmatrix.com/ko/uavcast-pro/connectivity/vpn/

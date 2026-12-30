# 동적 DNS

> UAVcast-Pro 동적 DNS(No-IP, DynDNS, DuckDNS 또는 일반 URL)로 바뀌는 드론 공인 IP에 호스트 이름을 계속 연결하고, VPN이 더 나은 경우를 설명합니다.

동적 DNS는 `mydrone.ddns.net` 같은 호스트 이름이 드론의 현재 공인 IP 주소를 가리키도록 유지합니다. UAVcast-Pro는 5분마다 공인 IP를 확인하고, 바뀌면 DNS 제공업체에 갱신합니다. 사이드바에서 **동적 DNS**를 여세요.

> **대부분의 이동통신 링크는 대신 VPN이 필요합니다**
>
> 동적 DNS는 드론의 공인 IP가 외부 연결을 받을 수 있을 때만 도움이 됩니다. 대부분의 이동통신사는 SIM을 캐리어 등급 NAT 뒤에 두므로, 공인 IP는 드론이 아니라 사업자의 것입니다. SIM에 공인 IP(흔히 “static” 또는 “M2M”이라고 부르는 IP)가 없다면 [VPN](https://docs.uavmatrix.com/ko/uavcast-pro/connectivity/vpn/)을 사용하세요.

동적 DNS는 UAVcast-Pro가 텔레메트리와 영상을 보내는 곳을 바꾸지 않습니다. 그 데이터는 항상 [지상국](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/)에 설정된 IP 주소로 갑니다. 동적 DNS는 외부에서 드론의 웹 인터페이스나 SSH에 접속하기 위한 것입니다.

## 설정 방법

1. DNS 제공업체(No-IP, DynDNS 또는 DuckDNS)에서 호스트 이름을 만드세요.
2. UAVcast-Pro에서 **동적 DNS**로 가서 **동적 DNS를 사용할까요?** 항목을 **예**로 설정하세요.
3. **DNS 시스템**을 선택하세요.
4. 계정 사용자 이름(필드 이름은 **동적 DNS 구성**입니다), **비밀번호**, 그리고 **별칭**에 넣을 호스트 이름을 입력하세요. DuckDNS라면 토큰을 사용자 이름 칸에 넣고, **비밀번호**에는 아무 값이나 넣으세요(양식에 필요하지만 DuckDNS는 무시합니다). 필드는 벗어날 때 저장됩니다.
5. **연결**을 선택해 업데이터를 시작하세요. 업데이터는 현재 IP를 바로 보내고, 그 뒤로는 5분마다 확인합니다. **연결 해제**를 선택하면 중지됩니다.

![동적 DNS 관리자: 동적 DNS 사용 안 함, 사용자 이름, 비밀번호, 별칭 칸이 비어 있고 DNS 시스템은 noip](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dynamic-dns.webp)

*동적 DNS 관리자, 아직 사용하지 않은 상태입니다.*

## 설정 항목

| 설정 | 기본값 | 값 | 참고 |
| --- | --- | --- | --- |
| **동적 DNS를 사용할까요?** | **아니요** | **예**, **아니요** |  |
| **DNS 시스템** | **No-IP** | **No-IP**, **DynDNS**, **DuckDNS**, **Generic** |  |
| **DNS URL** | 비어 있음 | 업데이트 URL | **Generic**에서만 사용합니다. 제공업체의 DynDNS 호환 업데이트 URL입니다. |
| **동적 DNS 구성** (사용자 이름) | 비어 있음 |  | DNS 계정의 사용자 이름이며, DuckDNS라면 토큰입니다. UI에는 이 필드 이름이 어색하게 적혀 있지만 실제로는 사용자 이름입니다. |
| **비밀번호** | 비어 있음 |  | DNS 계정 비밀번호입니다. 양식에 필수이며 DuckDNS에서는 무시됩니다. |
| **별칭** | 비어 있음 | 호스트 이름 | 업데이트할 호스트 이름입니다. 예: `mydrone.ddns.net` |
| 업데이트 간격 | 5분 | 고정 |  |

[대시보드](https://docs.uavmatrix.com/ko/uavcast-pro/dashboard/)의 **동적 DNS** 행에 업데이터가 실행 중인지 표시됩니다. **작업 로그**에는 각 업데이트와 제공업체의 응답이 표시됩니다.

Source: https://docs.uavmatrix.com/ko/uavcast-pro/connectivity/dynamic-dns/

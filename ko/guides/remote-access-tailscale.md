# Tailscale로 원격 접속

> Tailscale과 UAVcast-Pro로 LTE 너머의 드론에 포트 포워딩 없이 접속하세요. URL 또는 인증 키로 로그인하고, 노트북을 GCS로 추가하며, 키 만료를 끕니다.

Tailscale은 WireGuard 기반 VPN입니다. 팀이 이미 쓰고 있다면 4G로 드론에 접속하는 가장 빠른 방법입니다. 드론과 노트북이 같은 tailnet에 참여해 각자의 `100.x.y.z` 주소로 서로 통신합니다.

tailnet이 없다면, 라이선스에 포함된 Fleet Manager VPN으로 Tailscale 계정 없이 같은 일을 할 수 있습니다. [4G로 가시권 밖 비행](https://docs.uavmatrix.com/ko/guides/bvlos-4g/)과 [Fleet Manager로 드론 편대 등록하기](https://docs.uavmatrix.com/ko/guides/fleet-onboarding/)를 보세요.

**준비물:** 드론에 인터넷(Wi-Fi 또는 모뎀)이 연결된 UAVcast-Pro, Tailscale 계정, 노트북에 설치된 Tailscale 클라이언트.

## 1. 드론을 Tailscale에 로그인

1. UAVcast-Pro에서 **가상 사설망 (VPN)** 메뉴를 여세요.

2. **VPN 사용**을 **예**로, **서비스**를 **Tailscale**로 설정하세요.

3. 로그인 방법을 고르세요.

   - **Web Login**: **로그인 URL 생성**을 누르고, 열린 페이지에서 **이 기기 인증**을 누른 뒤 Tailscale 계정으로 로그인하세요.
   - **Auth Key**: Tailscale 관리 콘솔에서 인증 키를 만들고 **인증 키** 칸에 붙여 넣으세요. 필요하면 **호스트 이름 (선택 사항)** 칸에 입력한 뒤 **인증 키로 연결**을 누르세요. 다른 사람을 위해 드론을 설정하거나 여러 대를 한꺼번에 설정할 때 쓰세요.

4. **연결됨**이 나타날 때까지 기다리고, **IPv4 주소**(100.x.y.z)를 적어 두세요.

![가상 사설망 페이지: VPN 사용 예, 서비스 Tailscale, Fleet Manager·웹 로그인·인증 키 탭, 연결 안 됨으로 표시된 VPN 정보](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*서비스가 Tailscale로 설정되고 드론이 아직 로그인하지 않은 가상 사설망 페이지(연결 안 됨). 로그인하면 VPN 정보에 연결 세부 정보가 나타납니다.*

> **드론의 키 만료 끄기**
>
> Tailscale 장치 키에는 만료 기간이 있습니다. 키가 만료된 드론은 누군가 다시 로그인할 때까지 tailnet에서 연결이 끊깁니다. **만료일** 항목에서 만료 시점을 확인할 수 있습니다. Tailscale 관리 콘솔에서 배포하는 드론의 키 만료를 끄세요.

## 2. 노트북을 같은 tailnet에 연결

노트북에 Tailscale을 설치하고 같은 계정 또는 tailnet으로 로그인하세요. `tailscale status`를 실행하세요. 드론이 목록에 있어야 합니다. 그다음:

```bash
ping <drone tailscale ip>
```

`http://<drone tailscale ip>/`에서 드론의 웹 인터페이스를 여세요.

## 3. 텔레메트리와 영상을 노트북으로 보내기

1. UAVcast-Pro에서 **지상국**으로 가서 **대상 추가**를 누르세요.
2. **대상 IP 또는 호스트**에 **노트북의** Tailscale IPv4 주소를 입력하세요(노트북에서 `tailscale ip -4`를 실행).
3. **텔레메트리 사용**과 **영상 사용**을 켜세요.
4. 노트북의 방화벽에서 들어오는 UDP 14550과 5600을 허용하세요. Windows는 Tailscale 어댑터를 공용 네트워크로 취급하는 경우가 많습니다.

QGroundControl 또는 Mission Planner를 여세요. 텔레메트리는 UDP 14550으로, 영상은 UDP 5600으로 들어옵니다.

## 4. 연결 품질 확인

**가상 사설망** 페이지의 **중계** 항목에서 트래픽이 Tailscale 중계 서버를 거치는지 볼 수 있습니다. 중계 경로도 동작하지만 지연이 더 생깁니다. 일부 이동통신사는 직접 연결을 허용하지 않으므로, 비행할 때 쓰는 통신사에서 테스트하세요.

## 문제 해결

- 드론에 ping이 안 되면: [VPN은 연결됐지만 드론에 닿지 않음](https://docs.uavmatrix.com/ko/troubleshooting/vpn-cant-reach-drone/)
- ping은 되지만 텔레메트리가 없으면: [지상국에 텔레메트리가 없을 때](https://docs.uavmatrix.com/ko/troubleshooting/no-telemetry-in-gcs/)
- 나중에 드론을 Fleet Manager에 페어링하면서 **기존 VPN을 Fleet Manager 네트워크로 교체**를 선택하면, 드론은 tailnet을 떠나 조직 네트워크에 참여합니다.

Source: https://docs.uavmatrix.com/ko/guides/remote-access-tailscale/

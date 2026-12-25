# 지상국 연결하기

> Tailscale 명령 한 줄로 QGroundControl이나 Mission Planner 노트북을 조직의 VPN에 연결하고, 드론의 영상과 텔레메트리를 받는 방법.

지상국(GCS)은 파일럿이 QGroundControl, Mission Planner 같은 프로그램을 실행하는 노트북이나 PC입니다. Fleet Manager를 통해 드론의 영상과 텔레메트리를 받으려면 지상국이 조직의 비공개 VPN에 참여해야 합니다. 그다음 [스트림 바인딩](https://docs.uavmatrix.com/ko/fleet-manager/network/stream-bindings/)에서 어느 드론이 이 지상국으로 스트리밍할지 정하면 됩니다.

지상국 한 대를 연결하는 데 약 5분이 걸립니다.

## 시작하기 전에

- **소유자 또는 관리자 역할.** 뷰어는 **네트워크** 페이지를 볼 수 있지만 인증 키와 연결 명령은 볼 수 없고, VPN을 켤 수 없으며 장치도 설정할 수 없습니다. 이 경우 *이 조직의 소유자 또는 관리자에게 새 장치를 VPN에 연결해 달라고 요청하세요.*가 표시됩니다.
- **조직의 VPN 사용 설정.** **네트워크**에 **VPN 네트워크 사용**이 보이면 먼저 이것을 선택하세요. [네트워크와 VPN](https://docs.uavmatrix.com/ko/fleet-manager/network/)을 참고하세요.
- 지상국 컴퓨터의 **관리자 권한**. Tailscale을 설치하고 명령을 한 번 실행해야 합니다.
- VPN에 참여한 드론이 최소 한 대 [페어링](https://docs.uavmatrix.com/ko/fleet-manager/pair-uav/)되어 있어야 합니다.

> **Fleet Manager는 자체 VPN 서버를 운영합니다**
>
> 조직의 네트워크는 Tailscale 클라이언트를 사용하지만, 제어 서버는 tailscale.com 계정이 아니라 Fleet Manager의 자체 서버입니다. Tailscale에 가입할 필요는 없습니다. 컴퓨터가 이미 다른 Tailscale 네트워크에 있다면 아래 명령으로 조직의 네트워크로 옮겨집니다.

## VPN에 지상국 참여시키기

1. **Tailscale 설치.** 지상국에 [tailscale.com/download](https://tailscale.com/download)에서 Tailscale을 설치하세요 (Windows, macOS 또는 Linux).

2. **연결 명령 복사.** Fleet Manager에서 **네트워크**를 열고 **장치** 탭에 머무른 채 **장치 연결**을 찾으세요. **GCS 연결 명령** 아래에서 명령을 복사하세요. 명령은 다음과 같습니다:

   ```bash
   tailscale up --authkey=<your-org-key> --login-server=https://vpn-connect.uavmatrix.com
   ```

   ![장치 연결 카드. GCS 전용 컴퓨터 경고와 tailscale up 명령이 보입니다](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--connect-device.webp)

   *네트워크 → 장치 → 장치 연결. GCS 전용 컴퓨터 경고와 명령 옆의 복사 버튼이 보입니다 (인증 키는 흐리게 처리됨).*

   > **지상국 전용**
   >
   > 이 명령을 UAVcast-Pro에 붙여 넣거나 드론에서 실행하지 마세요. 드론은 페어링하는 동안 VPN에 참여하거나, 같은 페이지의 **드론에 전송**으로 참여합니다.

3. **명령을 관리자 권한으로 실행하세요.**

   - Windows: **Terminal** 또는 **PowerShell**을 **관리자 권한으로 실행**해서 열고 명령을 붙여 넣으세요.
   - macOS와 Linux: 명령 앞에 `sudo`를 붙여 터미널에 붙여 넣으세요.

   명령이 오류 없이 끝나면 컴퓨터가 네트워크에 연결된 것입니다. `tailscale status`를 실행하면 컴퓨터가 볼 수 있는 드론과 다른 장치가 나열됩니다.

4. **연결된 장치에서 컴퓨터 찾기.** Fleet Manager로 돌아가면 컴퓨터가 호스트 이름과 `100.x.y.z` 주소와 함께 **연결된 장치**에 나타납니다. 몇 초 안에 나타나지 않으면 **동기화**를 선택하세요. 새 장치는 유형이 **알 수 없음**으로 표시되고, 배너에 설정이 필요한 장치 수가 나옵니다.

5. **지상국으로 표시하세요.** **유형** 열에서 **구성**을 선택하세요. **지상 관제소 (GCS)** 항목을 고르고 **계속**을 선택한 다음 **설정 완료**를 선택하세요.

   ![장치 설정 마법사. 이 장치의 유형을 묻고 지상 관제소가 선택되어 있음](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--setup-wizard.webp)

   *구성 대화 상자. “이 장치는 어떤 유형입니까?”라는 질문과 함께 노트북 ops-laptop-03에 지상 관제소 (GCS)가 선택된 모습.*

이제 컴퓨터에 **GCS** 배지가 붙고, 스트림 바인딩을 추가할 때 **지상국** 목록에 나타납니다.

> **지상국은 담당자나 위치에 맞게 이름을 지정하세요**
>
> 장치의 작업 메뉴(**⋯** 버튼)에서 **이름 바꾸기**를 사용해 “Field laptop – Team North”처럼 이름을 붙이세요. 드론이 많으면 바인딩 목록을 훨씬 읽기 쉬워집니다.

## 드론 수신 시작하기

1. **네트워크 → 스트림 바인딩**으로 가서 **바인딩 추가**를 선택하세요.

2. **드론**과 **지상국**을 고르고 **바인딩 만들기**를 선택하세요. 드론이 온라인이어야 합니다.

3. **포트** 열에서 포트를 확인하세요. 예: `5600 / 14550`.

4. 지상 관제 소프트웨어에서 그 포트로 수신하도록 설정하세요:

   - **QGroundControl:** 텔레메트리는 UDP 14550에서 자동으로 연결됩니다. 영상은 **Application Settings → Video**를 열고(이전 버전에서는 **General** 아래), **Source**를 **UDP h.264 Video Stream**으로 설정한 다음, UDP 포트를 바인딩의 영상 포트로 지정하세요(최신 버전에서는 **UDP URL** `0.0.0.0:<port>`). 드론을 더 추가하려면 **Application Settings → Comm Links**에서 각 바인딩의 텔레메트리 포트로 UDP 링크를 추가하세요.
   - **Mission Planner:** 연결 드롭다운에서 **UDP**를 고르고 **Connect**를 선택한 다음 텔레메트리 포트를 입력하세요.

지상국 한 대에 드론 여러 대를 연결하는 방법 등 자세한 내용은 [스트림 바인딩](https://docs.uavmatrix.com/ko/fleet-manager/network/stream-bindings/)과 [여러 지상국으로 스트리밍](https://docs.uavmatrix.com/ko/guides/multiple-ground-stations/)을 참고하세요.

## 인증 키

명령에는 조직 네트워크에 쓸 수 있는 재사용 키가 들어 있습니다. 키는 90일 동안 유효하며, 지상국 몇 대에든 사용할 수 있습니다. 소유자와 관리자는 **장치 연결** 카드의 새로 고침 버튼을 선택해 새 키를 만들 수 있습니다. 이미 연결된 지상국은 계속 연결된 상태로 남습니다. 카드에 **유효한 인증 키가 없습니다. 장치를 연결하려면 새 키를 생성하세요.** 메시지가 나오면 키가 만료된 것입니다. 새 키를 만드세요.

## 지상국 제거

**네트워크 → 장치**에서 장치의 작업 메뉴를 열고 **장치 제거**를 선택하세요. 그러면 장치가 VPN에서 빠지고 스트림 바인딩도 삭제됩니다. 나중에 다시 연결하려면 연결 명령을 다시 실행하세요.

## 문제 해결

- **명령이 실패하거나 시간 초과됨:** 컴퓨터가 `https://vpn-connect.uavmatrix.com`에 접속할 수 있는지, 키가 만료되지 않았는지 확인하세요.
- **지상국은 연결됐지만 텔레메트리나 영상이 없음:** 바인딩이 있는지, **영상**과 **텔레메트리**가 켜져 있는지, 지상 관제 소프트웨어가 바인딩 포트에서 수신하고 있는지 확인하세요. Windows 방화벽은 새로 설치한 앱의 인바운드 UDP를 자주 막습니다. [지상국에서 텔레메트리가 없을 때](https://docs.uavmatrix.com/ko/troubleshooting/no-telemetry-in-gcs/)와 [지상국에서 영상이 없을 때](https://docs.uavmatrix.com/ko/troubleshooting/no-video-in-gcs/)를 참고하세요.
- **드론에 VPN으로 접속할 수 없음:** [VPN은 연결됐지만 드론에 닿지 않을 때](https://docs.uavmatrix.com/ko/troubleshooting/vpn-cant-reach-drone/)를 참고하세요.

Source: https://docs.uavmatrix.com/ko/fleet-manager/connect-gcs/

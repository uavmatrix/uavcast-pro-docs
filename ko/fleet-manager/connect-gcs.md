# 지상국 연결하기

> Fleet Manager는 페어링된 드론을 VPN 없이, 별도 설정 없이 보여 줍니다. MavCraft에서는 드론의 직접 링크로, QGroundControl이나 Mission Planner에서는 드론 자체 VPN으로 비행하세요.

[페어링](https://docs.uavmatrix.com/ko/fleet-manager/pair-uav/)된 드론은 Fleet Manager의 라이브 맵에 바로 나타나고, 텔레메트리를 보내며, 원격으로 제어할 수 있습니다. VPN도, 별도 설정도 필요 없습니다. 이 연결은 드론 자체의 암호화된 링크를 통해 이루어지므로, 대부분의 팀에게는 **여기서 더 할 일이 없습니다.** 브라우저 안의 Fleet Manager가 바로 지상국입니다.

이 페이지의 나머지 내용은 자신의 컴퓨터에서 별도의 지상 관제 소프트웨어로 드론을 비행하려는 경우에만 필요합니다.

> **Fleet Manager VPN은 종료되었습니다**
>
> Fleet Manager는 더 이상 조직을 위한 사설 VPN을 운영하지 않습니다. 드론은 자체 암호화된 연결로 Fleet Manager에 접속하며, 지상국은 아래 설명처럼 드론의 직접 링크 또는 드론 자체 VPN을 통해 연결합니다. 드론의 자체 Tailscale 또는 ZeroTier 네트워크(UAVcast-Pro에서 설정)는 계속 동작합니다.

## MavCraft로 비행하기

[MavCraft](https://docs.uavmatrix.com/ko/mavcraft/)는 Windows, macOS, Linux용 UAVmatrix 지상 관제 앱입니다. 드론의 **Direct link**로 바로 연결합니다. VPN도, 포트 포워딩도, 라우터에서 열어야 할 포트도 필요 없습니다.

1. **드론의 Connect ID 복사.** Fleet Manager 사이드바에서 **Connect GCS**를 여세요. 드론마다 직접 링크를 식별하는 코드인 **Connect ID**가 표시됩니다. 비행할 드론의 Connect ID를 복사하세요.
2. **MavCraft에 연결 추가.** MavCraft에서 연결을 추가하고 Connect ID를 붙여 넣으세요. (Fleet Manager에서 드론의 **Open in MavCraft** 카드를 열면 Connect ID가 자동으로 채워집니다.)
3. **드론에서 지상국 승인.** UAVcast-Pro를 열고 **Ground Control Stations**로 가세요. **Direct link** 아래에서 대기 중인 지상국의 **Allow**를 선택하세요. MavCraft에 표시된 6자리 코드를 확인하세요.

MavCraft는 이제 직접 링크를 통해 드론의 영상과 텔레메트리를 받습니다. 지상국은 드론마다 따로 승인되므로, 한 운영자가 다른 운영자의 드론에 접근할 수 없습니다.

## QGroundControl 또는 Mission Planner로 비행하기

QGroundControl과 Mission Planner는 직접 링크가 아니라 사설 네트워크를 통해 드론에 접속합니다. Fleet Manager는 더 이상 그 네트워크를 제공하지 않으므로, 드론의 **자체 VPN**을 사용하세요.

1. **UAVcast-Pro에서 VPN 켜기.** 드론에서 UAVcast-Pro를 열고 VPN 설정에서 **Tailscale** 또는 **ZeroTier**를 켜세요. [4G에서 VPN으로 드론 연결하기](https://docs.uavmatrix.com/ko/uavcast-pro/connectivity/vpn/)를 참고하세요.

2. **지상국을 같은 네트워크에 연결.** QGroundControl 또는 Mission Planner를 실행하는 노트북을 같은 Tailscale 테일넷이나 ZeroTier 네트워크에 참여시키세요. 그러면 드론과 사설 주소를 공유합니다.

3. **스트림 보내기.** UAVcast-Pro에서 **Ground Control Stations**를 열고 **대상 추가**를 선택한 다음, 노트북의 VPN 주소를 텔레메트리와 영상 포트와 함께 대상으로 입력하세요. [지상국으로 텔레메트리와 영상 보내기](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/)를 참고하세요.

4. **지상 관제 소프트웨어 연결.**

   - **QGroundControl:** UDP 14550의 텔레메트리는 자동으로 연결됩니다. 영상은 **Application Settings → Video**를 열고 **Source**를 **UDP h.264 Video Stream**으로, UDP 포트를 UAVcast-Pro에서 설정한 포트로 지정하세요.
   - **Mission Planner:** 연결 드롭다운에서 **UDP**를 고르고 **Connect**를 선택한 다음 텔레메트리 포트를 입력하세요.

여러 드론을 한 노트북에 연결하는 방법과 포트 배치는 [여러 지상국으로 스트리밍](https://docs.uavmatrix.com/ko/guides/multiple-ground-stations/)을 참고하세요.

Source: https://docs.uavmatrix.com/ko/fleet-manager/connect-gcs/

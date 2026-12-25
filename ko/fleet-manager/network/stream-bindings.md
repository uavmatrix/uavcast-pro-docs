# 스트림 바인딩

> VPN으로 어떤 드론의 영상과 MAVLink든 어떤 지상국으로든 보내세요. Fleet Manager가 UDP 포트를 배정하는 방식과 QGC 및 Mission Planner 설정을 설명합니다.

스트림 바인딩은 드론에게 조직의 VPN을 통해 영상과 텔레메트리를 지상국 한 곳으로 보내라고 지정하는 설정입니다. 드론 한 대는 여러 지상국으로 스트리밍할 수 있고, 지상국 하나는 여러 드론의 스트림을 받을 수 있습니다. Fleet Manager가 스트림끼리 충돌하지 않도록 포트를 배정합니다.

## 시작하기 전에

- [VPN이 켜져 있고](https://docs.uavmatrix.com/ko/fleet-manager/network/#enable-vpn) 드론이 VPN에 연결되어 있어야 합니다(**연결된 장치**에서 유형이 **UAV**).
- 지상국이 [연결되어 있고 **GCS**로 구성되어](https://docs.uavmatrix.com/ko/fleet-manager/connect-gcs/) 있어야 합니다.
- **소유자** 또는 **관리자** 역할이어야 합니다.
- 드론이 **온라인**이어야 합니다. Fleet Manager가 새 대상 정보를 UAVcast-Pro에 바로 보내고 확인 응답을 기다립니다.

## 바인딩 추가하기

1. **네트워크 → 스트림 바인딩**으로 가서 **바인딩 추가**를 선택하세요.
2. **스트림 바인딩 추가** 창에서 **드론**과 **지상국**을 고르세요.
3. **바인딩 만들기**를 선택하세요.

![드론과 지상국 선택기가 있고 포트가 자동으로 배정된다는 안내가 있는 스트림 바인딩 추가 창](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--add-binding.webp)

*드론과 지상국을 선택한 스트림 바인딩 추가 창. 포트는 자동으로 배정된다는 안내가 보입니다.*

바인딩이 표에 나타나며, **영상**과 **텔레메트리** 스위치가 켜져 있고 **포트**(영상 / 텔레메트리)가 표시됩니다. UAVcast-Pro는 몇 초 안에 전송을 시작합니다.

드론이 15초 안에 확인 응답을 보내지 않으면 Fleet Manager는 **드론에 구성을 보내지 못했습니다 - 드론이 오프라인일 수 있습니다**라는 메시지와 함께 바인딩을 취소합니다. 드론이 온라인인지 확인한 뒤 다시 시도하세요.

## 포트 배정 방식

포트는 **지상국마다** 따로 셉니다. 바인딩마다 그 지상국의 UDP 포트 묶음을 따로 받으므로 드론끼리 겹치지 않습니다:

- 카메라 1용 **영상** 포트, 그 뒤에 **카메라 2**(듀얼 스트림)와 **오디오**를 위한 자리. UAVcast-Pro는 오디오를 영상 포트 다음 포트들로 보냅니다.
- MAVLink용 **텔레메트리** 포트.

지상국에서 처음 만드는 바인딩은 기본값인 영상 **5600**과 텔레메트리 **14550**을 씁니다. 그 뒤의 바인딩은 다음 빈 묶음을 받습니다.

알아 두면 좋은 점은 다음과 같습니다:

- **지상국마다 기본값에서 시작합니다.** 같은 드론이라도 노트북마다 그 노트북이 받는 다른 스트림에 따라 포트가 달라질 수 있습니다.
- **비운 포트는 다시 씁니다.** 바인딩을 제거하면 그 묶음이 비워져 해당 노트북의 다음 새 바인딩에 쓰입니다.
- **포트는 드론을 따라다니지 않습니다.** 바인딩을 지웠다가 다시 추가하면 포트가 달라질 수 있습니다. 지상국 소프트웨어를 설정하기 전에 항상 **포트** 열을 확인하세요.
- 포트는 Fleet Manager가 배정하며, 앱에서 직접 편집할 수 없습니다.
- 드론에서 직접 설정한 **영상 포트 (카메라 2)** 값은 UAVcast-Pro 6.5.3에서는 Fleet Manager가 대상을 갱신할 때 유지됩니다. 그 이전 버전에서는 다음 갱신 때 지워집니다.

## 지상국 소프트웨어 설정

바인딩의 **포트** 열에 있는 포트를 사용하세요. 스트림은 드론의 VPN 주소에서 들어옵니다.

**QGroundControl**

- **텔레메트리:** QGroundControl은 기본적으로 UDP 14550을 듣기 때문에 첫 번째 드론은 자동으로 연결됩니다. 드론을 더 추가하려면 **Application Settings → Comm Links**를 열고, 바인딩의 텔레메트리 포트로 **UDP** 유형 링크를 추가한 뒤 연결하세요.
- **영상:** **Application Settings → Video**에서(이전 버전에서는 **General** 아래에서) **Source**를 **UDP h.264 Video Stream**으로, UDP 포트를 바인딩의 영상 포트로 설정하세요(최신 버전에서는 **UDP URL**에 `0.0.0.0:<port>`를 씁니다). QGroundControl은 영상을 한 번에 하나만 보여 줍니다. 여러 드론의 영상을 보려면 QGroundControl을 하나 더 실행하거나, 나머지 드론은 영상 플레이어로 보세요.

**Mission Planner**

- **텔레메트리:** 오른쪽 위의 연결 드롭다운에서 **UDP**를 고르고 **Connect**를 선택한 뒤 바인딩의 텔레메트리 포트를 입력하세요. 드론이 여러 대라면 포트마다 한 번씩 연결하세요. Mission Planner는 각 기체를 시스템 ID로 나열합니다.
- **영상:** HUD를 마우스 오른쪽 버튼으로 클릭하고 **Video → Set GStreamer Source**를 고른 뒤, 바인딩의 영상 포트를 듣는 파이프라인을 입력하세요. 정확한 파이프라인은 [Mission Planner](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/mission-planner/)를 참고하세요.

> **드론마다 고유한 MAVLink 시스템 ID를 주세요**
>
> 지상국 하나가 드론 여러 대를 받을 때는 비행 컨트롤러마다 고유한 `SYSID_THISMAV`(ArduPilot) 또는 `MAV_SYS_ID`(PX4)가 있어야 합니다. 그렇지 않으면 지상국이 드론을 혼동합니다.

지상국 하나에서 여러 기체를 운용하는 방법은 [여러 지상국으로 스트리밍](https://docs.uavmatrix.com/ko/guides/multiple-ground-stations/)을 참고하세요.

## 바인딩 일시정지 또는 제거

- 표에서 **영상** 또는 **텔레메트리** 스위치를 끄면, 바인딩과 포트를 잃지 않고 해당 스트림만 멈춥니다. 드론이 변경 사항을 받을 수 있도록 드론이 온라인일 때 하세요.
- 휴지통 아이콘을 선택하면 바인딩이 제거됩니다. 포트는 그 지상국의 다음 바인딩이 쓸 수 있도록 비워집니다.

검색 상자와 **영상 상태** 필터(**모든 영상**, **영상 켜짐**, **영상 꺼짐**)를 사용해 큰 플릿에서 바인딩을 찾으세요.

![드론, 지상국, 영상과 텔레메트리 스위치, 포트를 나열한 스트림 바인딩 표](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*스트림 바인딩 탭. 바인딩마다 드론, 지상국, 영상과 텔레메트리 스위치, 포트가 나열됩니다.*

## UAV 페이지의 바인딩

드론의 [UAV 페이지](https://docs.uavmatrix.com/ko/fleet-manager/fleet/uav-details/#connected-ground-stations)에서는 **연결된 지상국** 아래에 지상국이 나열되며, 같은 스위치와 **일시정지** / **재개** 버튼이 있습니다. 거기서 **GCS 추가**를 누르면, 여기의 **바인딩 추가**와 같은 방식으로 바인딩이 만들어지며 해당 지상국의 다음 빈 포트가 배정됩니다.

## 스트림이 들어오지 않나요?

[지상국에 텔레메트리가 없을 때](https://docs.uavmatrix.com/ko/troubleshooting/no-telemetry-in-gcs/)와 [지상국에 영상이 없을 때](https://docs.uavmatrix.com/ko/troubleshooting/no-video-in-gcs/)를 참고하세요. 흔한 원인은 노트북 방화벽이 들어오는 UDP를 막는 경우, 지상국 소프트웨어가 잘못된 포트를 듣는 경우, 또는 바인딩에서 스트림이 꺼진 경우입니다.

Source: https://docs.uavmatrix.com/ko/fleet-manager/network/stream-bindings/

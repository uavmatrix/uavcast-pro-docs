# MAVLink 검사기

> UAVcast-Pro MAVLink 검사기로 비행 컨트롤러의 모든 메시지를 속도, 시스템 ID, 컴포넌트 ID와 함께 확인하세요. 텔레메트리와 인젝터를 디버그할 수 있습니다.

검사기는 UAVcast-Pro가 받는 모든 MAVLink 메시지를 기체별로 묶어, 메시지 속도와 최신 필드 값과 함께 나열합니다. 비행 컨트롤러가 기대한 대로 보내는지 확인하거나, 메시지의 정확한 필드 이름을 찾거나, [인젝터](https://docs.uavmatrix.com/ko/uavcast-pro/flight-controller/injectors/)가 `NAMED_VALUE_FLOAT` 메시지를 만드는지 확인할 때 사용하세요. **비행 지도 → 검사기**를 여세요.

![MAVLink 검사기: 연결 상태와 시스템 1의 메시지 목록(메시지 이름, Hz 단위 속도, 개수)](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--inspector.webp)

*비행 지도 → 검사기 화면입니다. 비행 컨트롤러(시스템 1)의 메시지와 펼친 ATTITUDE가 보입니다.*

## 표시 내용

맨 위의 **MAVLink 연결 상태**: **연결**, **기체**, **GPS 위성**, **전체 메시지**, **SYSTEMID**.

아래의 **메시지 검사기**에는 기체마다 그룹이 있고(*기체 (SYSTEMID: 1)*), 그 안에는 메시지당 한 행씩 있습니다. 각 행에는 다음이 있습니다:

- 메시지 이름,
- **COMP**: 메시지를 보낸 컴포넌트 ID (1 = 오토파일럿, 194 = 인젝터의 기본값),
- **Hz** 단위의 속도와 받은 메시지 개수.

메시지를 열면 필드와 현재 값을 볼 수 있습니다.

## 자주 하는 확인

| 질문 | 확인할 항목 |
| --- | --- |
| GPS가 데이터를 보내고 있나요? | 2에서 10 Hz의 `GPS_RAW_INT`, 그리고 [RTK](https://docs.uavmatrix.com/ko/uavcast-pro/flight-controller/ntrip-rtk/)를 쓴다면 `GPS_RTK`. |
| 지상국의 텔레메트리가 느린 이유는? | `ATTITUDE`, `VFR_HUD`, `GLOBAL_POSITION_INT`의 속도가 낮은 경우. 비행 컨트롤러의 MAVLink 포트에서 `SRx_` 스트림 속도를 올리세요. |
| 인젝터가 작동하나요? | COMP 194(또는 설정한 compid) 아래의 `NAMED_VALUE_FLOAT`. |

목록에 *메시지를 기다리는 중...*이 표시되면 비행 컨트롤러 연결이 되어 있지 않은 것입니다. [비행 컨트롤러](https://docs.uavmatrix.com/ko/uavcast-pro/flight-controller/)를 참고하세요.

Source: https://docs.uavmatrix.com/ko/uavcast-pro/flight-map/inspector/

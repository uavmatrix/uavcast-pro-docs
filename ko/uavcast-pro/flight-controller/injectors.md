# 인젝터

> UAVcast-Pro 인젝터로 스크립트, 아두이노, LTE 모뎀의 센서 값을 HTTP, UDP 또는 시리얼로 MAVLink 스트림에 넣으면 QGC와 Mission Planner에서 값을 볼 수 있습니다.

인젝터는 Python 스크립트, 아두이노, 네트워크의 센서처럼 UAVcast-Pro 외부에서 오는 데이터를 MAVLink 스트림에 `NAMED_VALUE_FLOAT`(또는 `NAMED_VALUE_INT`) 메시지로 넣습니다. 연결된 모든 지상국은 이 값을 일반 텔레메트리처럼 받습니다. Mission Planner는 **Status** 탭에, QGroundControl은 MAVLink Inspector에 값을 보여 줍니다. 값은 [데이터 스트림](https://docs.uavmatrix.com/ko/uavcast-pro/data-streams/) 대시보드에도 자동으로 나타납니다. **비행 컨트롤러 → 인젝터**를 여세요.

일반적인 용도는 다음과 같습니다. 동반 컴퓨터에 연결한 방사선, 가스, 날씨 센서, 링크 감시용 LTE 신호 값(RSRP, SINR), 또는 직접 만든 스크립트가 계산한 값.

## 전송 방식 고르기

| 유형 | 데이터가 들어오는 방식 | 적합한 용도 |
| --- | --- | --- |
| **HTTP** | 비밀 토큰이 있는 고유 URL로 JSON을 POST | 가장 쉽습니다. HTTP 요청을 보낼 수 있는 모든 것. |
| **UDP** | 드론의 포트로 보내는 패킷, `NAME=VALUE` 줄 또는 JSON | 오버헤드가 가장 적습니다. 신뢰할 수 있는 로컬 네트워크. 인증 없음. |
| **시리얼** | `/dev/tty*` 장치에서 읽는 줄 | USB로 연결한 아두이노 같은 유선 센서. |

인젝터를 만든 뒤에는 유형을 바꿀 수 없습니다.

## 인젝터 만들기

1. **비행 컨트롤러 → 인젝터**로 가서 **인젝터 추가**를 선택하세요.
2. **이름**(UI에만 표시)을 입력하고 **입력 유형**을 고르세요.
3. **MAVLink sysid**는 `1`로 두어 값이 비행 컨트롤러와 같은 기체에 속하게 하세요. **MAVLink compid**는 `194`(사용자 페이로드)로 두세요. 다른 값이 필요하지 않다면 그대로 두면 됩니다.
4. 선택 사항: **이름 접두사**를 설정하세요. 예를 들어 `BAL_`로 설정하면 `RAD1`이 `BAL_RAD1`로 전송됩니다.
5. UDP나 시리얼이라면 수신 설정을 입력하세요. 그다음 **만들기**를 선택하세요.
6. 인젝터 카드에서 **테스트 신호 보내기**를 선택해 값을 보내고, 지상국에서 확인하세요.

![인젝터 탭: 인젝터가 없다는 안내, 일반적인 용도, HTTP, UDP, 시리얼 전송 방식, 인젝터 추가 버튼](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--injectors.webp)

*비행 컨트롤러 → 인젝터, 첫 인젝터를 만들기 전: 일반적인 용도와 세 가지 전송 방식.*

## 데이터 보내기

**HTTP**

HTTP 인젝터를 만들면 카드에 **HTTP 엔드포인트**가 표시됩니다. URL은 `http://<drone-ip>/api/inject/<token>` 형식이며, 일반 웹 인터페이스 포트를 통해 들어갑니다. **URL 복사**를 선택하면 복사됩니다.

```bash
curl -X POST http://192.168.1.50/api/inject/<token> \
  -H "Content-Type: application/json" \
  -d '{"name":"RAD1","value":0.077}'
```

```bash
curl -X POST http://192.168.1.50/api/inject/<token> \
  -H "Content-Type: application/json" \
  -d '{"samples":[{"name":"TEMP","value":21.4},{"name":"HUM","value":48}]}'
```

응답에는 처리 결과가 집계됩니다: `{"accepted":2,"rateLimited":0,"rejected":0}`. 토큰이 유일한 보호 수단입니다. 토큰이 새어 나갔다면 **토큰 교체**를 선택하고 클라이언트를 업데이트하세요.

**UDP**

인젝터는 기본적으로 **포트** `14600`과 **바인드 주소** `0.0.0.0`(모든 인터페이스)에서 듣습니다. 보내는 프로그램이 드론 자체에서 실행된다면 `127.0.0.1`을 사용하세요.

```bash
echo "RAD1=0.077" | nc -u -w1 192.168.1.50 14600
```

```python
import json, socket
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
s.sendto(json.dumps({"name": "RAD1", "value": 0.077}).encode(), ("192.168.1.50", 14600))
```

**시리얼**

인젝터는 **장치 경로**(기본값 `/dev/ttyUSB0`)에서 **전송 속도**(기본값 `115200`)로 줄바꿈으로 끝나는 줄을 읽습니다. 줄 하나가 샘플 하나입니다. Key=Value 프로토콜이면 `NAME=VALUE`, JSON이면 JSON 객체입니다. 장치가 뽑혔다가 다시 연결되면 스스로 다시 연결합니다.

```cpp
void setup() { Serial.begin(115200); }
void loop() {
  Serial.print("LIGHT=");
  Serial.println(analogRead(A0));
  delay(200);
}
```

> **MAVLink 이름은 10자입니다**
>
> `NAMED_VALUE_FLOAT` 이름은 접두사를 포함해 10자로 제한됩니다. 접두사는 짧게(최대 8자), 이름은 간결하게 유지하세요.

## 설정 참고

| 설정 | 기본값 | 값 | 참고 |
| --- | --- | --- | --- |
| **이름** | 비어 있음 | 텍스트 | UI에서만 쓰는 라벨입니다. |
| **입력 유형** | **HTTP** | **HTTP**, **UDP**, **시리얼** | 만든 뒤에는 바꿀 수 없습니다. |
| **사용** | 켬 | 켬, 끔 | 끄면 설정은 남기되 수신을 멈춥니다. |
| **MAVLink sysid** | `1` | 1–255 | 비행 컨트롤러와 같은 값이면 이 값들이 그 기체에 속합니다. |
| **MAVLink compid** | `194` | 0–255 | 194는 사용자 페이로드 센서에 흔히 쓰입니다. |
| **이름 접두사** | 비어 있음 | ASCII 문자 최대 8자 | 모든 신호 이름 앞에 붙습니다. |
| **전송 제한 (신호당 Hz)** | `10` | 초당 샘플 수 | 초과된 샘플은 버려지고 **전송 제한됨**으로 집계됩니다. 폭주하는 송신자로부터 링크를 보호합니다. |
| **프로토콜** (UDP, 시리얼) | **Key=Value (줄 단위)** | **Key=Value (줄 단위)**, **JSON** (`{name, value}`) |  |
| **포트** (UDP) | `14600` | 1–65535 |  |
| **바인드 주소** (UDP) | `0.0.0.0` | IP 주소 | `127.0.0.1`이면 로컬 송신자만 받습니다. |
| **장치 경로** (시리얼) | `/dev/ttyUSB0` | 장치 경로 | `ls /dev/tty*`를 실행해 찾을 수 있습니다. |
| **전송 속도** (시리얼) | `115200` |  | 송신자와 같아야 합니다. |

각 카드에는 **수락됨**, **전송 제한됨**, **거부됨** 카운터가 있어, 데이터가 들어오는지와 유효한지를 확인할 수 있습니다.

인젝터는 UAVcast-Pro 서비스 안에서 실행되며 부팅할 때 시작됩니다. 따라서 웹 인터페이스를 열어 두지 않아도 값이 계속 전달됩니다.

Source: https://docs.uavmatrix.com/ko/uavcast-pro/flight-controller/injectors/

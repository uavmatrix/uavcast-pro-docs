# 라이브 시작

> YouTube 스트림 키를 찾는 곳, MavCraft GCS에 붙여 넣는 곳, HUD를 얹은 영상을 라이브로 보내는 방법을 설명합니다. Twitch, Facebook, 모든 RTMP 서버와 SRT도 다룹니다.

**라이브 시작**은 드론의 영상과 그 위에 그려진 HUD를 MavCraft에서 YouTube, Twitch, Facebook, 직접 운영하는 서버 또는 방송 수신기로 바로 보냅니다. OBS나 다른 프로그램은 필요 없습니다.

오른쪽 가장자리의 **영상** 탭을 열고 **라이브 시작** 섹션을 여세요.

## YouTube로 스트리밍

YouTube에서 필요한 것은 하나뿐입니다. 바로 **스트림 키**입니다. 스트림 키는 YouTube에게 영상이 어느 채널의 것인지 알려 줍니다.

### 1. 스트림 키 복사

*YouTube Studio 그림: 1 오른쪽 위의 만들기 버튼과 메뉴의 라이브 방송 시작, 2 왼쪽 메뉴의 스트림, 3 옆에 복사 버튼이 있는 스트림 키 칸.*

*그림 YouTube 스튜디오에서 스트림 키가 있는 위치.*

1. MavCraft의 **라이브 시작** 섹션에서 **YouTube 스튜디오 열기**를 누르고, 채널에 로그인하세요.
2. 오른쪽 위의 **만들기**를 누른 다음 **Go live**를 누르세요.
3. 왼쪽 메뉴에서 **스트림**을 누르세요. 처음이라면 **스트림 만들기**를 누르고 제목을 입력하세요.
4. **스트림 키** 옆의 **복사**를 누르세요.

그 페이지에서 스트림 URL은 필요 없습니다. MavCraft는 이미 YouTube의 주소를 알고 있으며, 영상을 암호화하여 보냅니다.

> **이 채널에서 처음 하시나요?**
>
> YouTube가 라이브 스트리밍을 켜는 데 **최대 24시간**이 걸릴 수 있으며, 채널 인증도 필요합니다. 필요한 날 하루 전에 준비하세요. 자세한 내용은 YouTube 고객센터의 [라이브 스트리밍 시작하기](https://support.google.com/youtube/answer/2474026)를 보세요.

### 2. MavCraft에 붙여 넣고 시작

![라이브 시작 섹션의 다섯 개 번호 표시: 스트리밍 대상을 YouTube로 설정, 스트림 키 칸에 점으로 가린 키, 보내기는 영상 + HUD, 비트레이트, 주황색 라이브 시작 버튼](https://docs.uavmatrix.com/ko/img/mavcraft/settings/golive-youtube.webp)

1. **스트리밍 대상**을 **YouTube**로 설정하세요.
2. **스트림 키**에 키를 붙여 넣고 **Enter**를 누르세요. 키는 이 컴퓨터의 키체인에 저장되므로, 한 번만 하면 됩니다.
3. **보내기**에서 무엇을 보낼지 고르세요. **영상 + HUD**가 보통 쓰는 설정입니다.
4. 처음 시도할 때는 크기와 비트레이트를 그대로 두세요. [화질](https://docs.uavmatrix.com/ko/mavcraft/settings/go-live/#quality)을 보세요.
5. **라이브 시작**을 누르세요.

### 3. 라이브 상태 확인

![스트리밍 중인 라이브 시작 섹션 하단: 스트리밍 중지 버튼과 빨간 점이 있는 줄, 실시간, 1280×720, 30 fps, 4.1 Mbit/s, GPU 인코더, 소리 켜짐](https://docs.uavmatrix.com/ko/img/mavcraft/settings/golive-live.webp)

버튼 아래 줄은 YouTube가 영상을 받아들이면 **실시간**을 표시합니다. 몇 초 걸립니다.

빨간색 **LIVE** 칩에 방송 시간이 표시되어, 모든 페이지의 상단 바에 계속 떠 있습니다. 그래서 방송 중이라는 것을 잊을 수 없습니다. 칩을 누르면 이 설정으로 돌아갑니다.

![상단 바에 방송 시간이 표시된 LIVE 칩](data:image/webp;base64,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)

YouTube 스튜디오에는 영상이 몇 초 뒤에 나타납니다. 스트림의 **auto-start**가 꺼져 있다면 YouTube 스튜디오에서도 **Go live**를 누르세요.

끝나면 MavCraft에서 **스트리밍 중지**를 누르세요.

> **먼저 비공개로 시험하세요**
>
> 테스트 전에 YouTube 스튜디오에서 스트림을 **비공개** 또는 **일부 공개**로 설정하세요. 시청자는 HUD에 표시되는 모든 내용을 봅니다.

> **스트림 키는 비밀로 유지하세요**
>
> 누구든 키를 가지고 있으면 사용자의 채널로 스트리밍할 수 있습니다. MavCraft는 저장된 키를 절대 보여 주지 않으며, 설정 파일이나 로그에도 기록되지 않습니다. 스크린샷 등으로 키가 유출되었다면 YouTube 스튜디오에서 그 옆의 **초기화**를 누르고, 새 키를 MavCraft에 붙여 넣으세요.

## Twitch, Facebook 및 기타 RTMP 서버

![라이브 시작 섹션: 스트리밍 대상이 RTMP, 서버 주소는 rtmps://live.example.com/app으로 시작, 스트림 키는 점으로 가려져 있음](https://docs.uavmatrix.com/ko/img/mavcraft/settings/golive-rtmp.webp)

1. **스트리밍 대상**을 **RTMP**로 설정하세요.
2. 아래 표의 **서버** 주소를 입력하세요.
3. **스트림 키**를 붙여 넣고 **Enter**를 누르세요.
4. **라이브 시작**을 누르세요.

키가 끝에 붙은 긴 주소를 받았다면, 그 전체를 **서버**에 붙여 넣으세요. MavCraft가 키를 따로 분리하여 전용 칸으로 옮깁니다.

| 서비스 | 서버 | 키를 찾는 곳 |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | Creator Dashboard › Settings › Stream, **Primary Stream key** |
| Facebook | 키 옆에 표시된 **Server URL** | Live Producer › Streaming software |
| Vimeo, Wowza 및 기타 | 이벤트 설정의 RTMP 또는 RTMPS 주소 | 같은 페이지 |
| 직접 운영하는 MediaMTX 또는 nginx-rtmp 서버 | `rtmp://192.168.1.10/live` | 원하는 이름, 예를 들어 `drone` |

서비스가 제공한다면 `rtmps://`로 시작하는 주소를 고르세요. 그러면 영상이 전송 중에 암호화됩니다.

## SRT, 지휘소 또는 방송국용

SRT는 손실된 영상을 다시 보내므로, RTMP보다 불안정한 네트워크에 더 잘 대응합니다. 수신 측이 요청할 때 사용하세요.

![라이브 시작 섹션: 스트리밍 대상 SRT, 서버 203.0.113.5:9000, 스트림 ID와 패스프레이즈는 점으로 가려져 있고, 지연 시간 200 ms](https://docs.uavmatrix.com/ko/img/mavcraft/settings/golive-srt.webp)

1. **스트리밍 대상**을 **SRT**로 설정하세요.
2. **서버**에 수신 측의 호스트와 포트를 입력하세요. 예: `203.0.113.5:9000`.
3. 받은 경우 **스트림 ID**와 **패스프레이즈**를 입력하세요. 패스프레이즈는 10자에서 79자 사이이며, 스트림을 암호화합니다.
4. **지연 시간**을 설정하세요. 수신 측까지 왕복 시간의 약 네 배가 좋고, 네트워크가 나쁘면 더 크게 하세요. 200 ms가 좋은 출발점입니다.
5. **라이브 시작**을 누르세요.

SRT 주소 전체를 **서버**에 붙여 넣을 수도 있습니다. MavCraft가 그 주소로 나머지 칸을 채웁니다:

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

내 네트워크에서 [MediaMTX](https://mediamtx.org/)로 테스트하려면 서버는 `192.168.1.10:8890`, 스트림 ID는 `publish:drone`을 사용하세요. 그다음 브라우저에서 `http://192.168.1.10:8888/drone`을 열어 보세요.

## 화질

| 인터넷 연결 | 크기 | 프레임 속도 | 비트레이트 |
| --- | --- | --- | --- |
| 약한 4G, 상향 약 3 Mbit/s | 480p | 25 | 1500 kbit/s |
| 보통 4G 또는 5G, 상향 6 Mbit/s 이상 | 720p | 30 | 4000 kbit/s (기본값) |
| 빠른 연결, 상향 12 Mbit/s 이상 | 1080p | 30 | 8000 kbit/s |

이 값들은 좋은 출발점입니다. 연결은 항상 일정하지 않으므로, 상향 속도는 비트레이트의 약 1.5배 정도여야 합니다. YouTube에는 자체 [권장 비트레이트](https://support.google.com/youtube/answer/2853702) 목록이 있습니다.

- **보내기:** **영상 + HUD**는 영상 위에 계기를 그립니다. **HUD만**은 카메라 영상 없이 계기만 보냅니다. **영상만**은 카메라의 스트림을 그대로 전달하며, CPU를 거의 쓰지 않습니다.
- **HUD:** 스트림에 들어갈 계기를 **전체** 또는 **최소**로 고르세요. 내 화면에는 영향이 없습니다.
- **소리:** 메인 영상의 소리를 보냅니다. 내 스피커가 꺼져 있어도 전송됩니다. 라이브 중에도 켜고 끌 수 있습니다.

라이브 중에는 다른 설정이 잠깁니다. 바꾸려면 스트리밍을 중지하세요.

## 문제가 있을 때

| 메시지 | 해결 방법 |
| --- | --- |
| **영상 대기 중** | 메인 영상이 아직 재생되지 않았습니다. [영상 › 소스](https://docs.uavmatrix.com/ko/mavcraft/settings/video/#source)에서 시작하세요. |
| **서버가 스트림을 거부했습니다. 스트림 키를 확인하세요** | 키를 다시 복사하세요. 이 채널의 키가 맞는지, 초기화되지 않았는지 확인하세요. |
| **서버가 연결을 계속 끊습니다** | 키가 틀렸거나, 이 채널에서 라이브 스트리밍이 아직 켜지지 않았습니다. |
| **서버 이름을 찾을 수 없습니다** 또는 **서버에 연결할 수 없습니다** | 서버 주소와 이 컴퓨터의 인터넷 연결을 확인하세요. 일부 회사 네트워크는 1935번 포트(RTMP)를 막습니다. `rtmps://` 주소를 시도하세요. |
| **인터넷 연결이 따라가지 못합니다** | **비트레이트**를 낮추고, 그다음 **크기**를 낮추세요. |
| **이 컴퓨터가 스트림을 제때 처리하지 못합니다** | **크기** 또는 **프레임 속도**를 낮추거나 **영상만**을 사용하세요. |
| **수신 측이 응답하지 않습니다** (SRT) | 주소를 확인하고, 수신 측이 실행 중이며 그 UDP 포트에서 듣고 있는지 확인하세요. |
| **패스프레이즈가 틀렸거나 한쪽만 사용하고 있습니다** (SRT) | 양쪽에 같은 패스프레이즈를 입력하거나, 양쪽 모두 비워 두세요. |
| **재연결 중** | 연결이 끊겼습니다. MavCraft가 스스로 계속 다시 시도합니다. |

[데모](https://docs.uavmatrix.com/ko/mavcraft/connections/#demo)를 스트리밍하면 HUD에 **DEMO**가 찍혀, 아무도 실제 비행으로 오해하지 않습니다.

대신 내 네트워크의 프로그램으로 영상을 보내려면 [HUD 출력](https://docs.uavmatrix.com/ko/mavcraft/settings/hud-output/)을 보세요.

Source: https://docs.uavmatrix.com/ko/mavcraft/settings/go-live/

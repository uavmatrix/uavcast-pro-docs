# 공유 링크와 개인정보

> MavCraft GCS 공유 링크의 작동 방식입니다. 컴퓨터에서 하는 종단 간 암호화, 데이터를 읽을 수 없는 view.uavmatrix.com의 UAVmatrix 릴레이, 보기 전용 시청자, 링크 만료, 저장되는 것과 저장되지 않는 것(GDPR)을 설명합니다.

**공유** 패널은 지도와 고른 기체로 가는 비공개 웹 링크를 만듭니다. 링크를 받은 누구든 아무것도 설치하지 않고 브라우저, 휴대폰이나 컴퓨터에서 실시간으로 볼 수 있습니다. 보는 사람은 아무것도 제어할 수 없습니다.

이 페이지에서는 링크가 어떻게 작동하는지, 링크가 거치는 서버를 누가 운영하는지, 그리고 정확히 무엇이 저장되고 무엇이 저장되지 않는지 설명합니다.

## 링크 만들기

Fly 화면 오른쪽 가장자리의 **공유** 탭을 열고 다음을 고르세요:

- **제목:** 페이지 맨 위에 표시됩니다.
- **기체:** 나중에 연결되는 기체를 포함한 모든 기체, 또는 고른 기체만.
- **공유할 내용:** 위치와 경로, 고도와 속도, 상태, 미션과 펜스, 영상, 홈 위치. 홈은 기본적으로 꺼져 있습니다. 끈 항목은 절대 보내지 않습니다.
- **영상 품질:** 자동, 낮음, 보통 또는 높음.
- **링크 종료 시점:** 1, 4, 8 또는 24시간 뒤. 공유하는 중에 1시간씩 더할 수 있으며, 전체 합계는 24시간까지입니다.
- **동시에 보는 사람 수:** 기본값은 25명이며, 최대 100명입니다.
- **MavCraft를 다시 시작해도 공유 유지:** 링크가 컴퓨터의 키체인에 보관되며, MavCraft를 다시 시작하면 돌아옵니다. 이 옵션이 없으면 MavCraft를 닫고 약 10분 뒤에 링크가 끝납니다. 이 옵션이 있으면 약 1시간 뒤에 끝납니다.

**공유 시작**을 누른 다음, 링크를 복사하거나 QR 코드를 보여 주세요. **공유 중지**는 모든 사람에게 링크를 즉시 끝냅니다.

## 작동 방식

![MavCraft는 컴퓨터에서 화면을 암호화하고, 잠긴 데이터를 view.uavmatrix.com의 UAVmatrix 릴레이로 보냅니다. 릴레이는 링크를 연 브라우저에 데이터를 전달합니다. 키는 직접 보내는 링크 안에서만 이동합니다.](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4ODAgMzgwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idCBkIiBmb250LWZhbWlseT0ic3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBTZWdvZSBVSSwgUm9ib3RvLCBzYW5zLXNlcmlmIj4KICA8dGl0bGUgaWQ9InQiPkhvdyBhIE1hdkNyYWZ0IHNoYXJlIGxpbmsgd29ya3M8L3RpdGxlPgogIDxkZXNjIGlkPSJkIj5NYXZDcmFmdCBlbmNyeXB0cyB0aGUgdmlldyBvbiB5b3VyIGNvbXB1dGVyIGFuZCBzZW5kcyBvbmx5IGxvY2tlZCBkYXRhIHRvIHRoZSBVQVZtYXRyaXggcmVsYXkgYXQgdmlldy51YXZtYXRyaXguY29tLiBUaGUgcmVsYXkgcGFzc2VzIGl0IG9uIHRvIHRoZSBicm93c2VycyB0aGF0IG9wZW4gdGhlIGxpbmsuIFRoZSBrZXkgdHJhdmVscyBvbmx5IGluc2lkZSB0aGUgbGluayB5b3Ugc2VuZCB5b3Vyc2VsZiwgYWZ0ZXIgdGhlICMgc2lnbiwgYW5kIG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LiBWaWV3ZXJzIGNhbiBvbmx5IHNlbmQgYSBrZWVwLWFsaXZlIHBpbmcgYmFjay48L2Rlc2M+CiAgPGRlZnM+CiAgICA8bWFya2VyIGlkPSJhIiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjkiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNmOTczMTYiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9ImciIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjciIG1hcmtlckhlaWdodD0iNyIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPjxwYXRoIGQ9Ik0wIDBMMTAgNUwwIDEweiIgZmlsbD0iIzY0NzQ4YiIvPjwvbWFya2VyPgogICAgPG1hcmtlciBpZD0iayIgdmlld0JveD0iMCAwIDEwIDEwIiByZWZYPSI5IiByZWZZPSI1IiBtYXJrZXJXaWR0aD0iNyIgbWFya2VySGVpZ2h0PSI3IiBvcmllbnQ9ImF1dG8tc3RhcnQtcmV2ZXJzZSI+PHBhdGggZD0iTTAgMEwxMCA1TDAgMTB6IiBmaWxsPSIjMTZhMzRhIi8+PC9tYXJrZXI+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI4ODAiIGhlaWdodD0iMzgwIiByeD0iMTYiIGZpbGw9IiMwZjE3MmEiLz4KCiAgPCEtLSBNYXZDcmFmdCAtLT4KICA8cmVjdCB4PSIyNCIgeT0iOTYiIHdpZHRoPSIyMjAiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiMxZTI5M2IiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iMTM0IiB5PSIxMjgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmOGZhZmMiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSI3MDAiPk1hdkNyYWZ0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5vbiB5b3VyIGNvbXB1dGVyPC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTg2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5NYWtlcyB0aGUgc2VjcmV0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMjA2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5FbmNyeXB0cyBldmVyeXRoaW5nIGhlcmU8L3RleHQ+CiAgPHRleHQgeD0iMTM0IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPihBRVMtMjU2LUdDTSk8L3RleHQ+CgogIDwhLS0gUmVsYXkgLS0+CiAgPHJlY3QgeD0iMzMwIiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NDAiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+VUFWbWF0cml4IHJlbGF5PC90ZXh0PgogIDx0ZXh0IHg9IjQ0MCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj52aWV3LnVhdm1hdHJpeC5jb208L3RleHQ+CiAgPHRleHQgeD0iNDQwIiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlBhc3NlcyBvbiBsb2NrZWQgZGF0YTwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIwNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+SGFzIG5vIGtleSwgY2FuJ3QgcmVhZCBpdDwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+RW5kcyB0aGUgbGluayBvbiB0aW1lPC90ZXh0PgoKICA8IS0tIFZpZXdlcnMgLS0+CiAgPHJlY3QgeD0iNjM2IiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI3NDYiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+UGVvcGxlIHdhdGNoaW5nPC90ZXh0PgogIDx0ZXh0IHg9Ijc0NiIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5hbnkgd2ViIGJyb3dzZXI8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlVubG9jayB3aXRoIHRoZSBrZXk8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMDYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPmZyb20gdGhlIGxpbms8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlZpZXcgb25seSwgbm8gY29udHJvbHM8L3RleHQ+CgogIDwhLS0gZGF0YSBhcnJvd3MgLS0+CiAgPGxpbmUgeDE9IjI0OCIgeTE9IjE1MCIgeDI9IjMyNCIgeTI9IjE1MCIgc3Ryb2tlPSIjZjk3MzE2IiBzdHJva2Utd2lkdGg9IjMiIG1hcmtlci1lbmQ9InVybCgjYSkiLz4KICA8dGV4dCB4PSIyODYiIHk9IjE0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZkYmE3NCIgZm9udC1zaXplPSIxMiI+bG9ja2VkPC90ZXh0PgogIDxsaW5lIHgxPSI1NTQiIHkxPSIxNTAiIHgyPSI2MzAiIHkyPSIxNTAiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIzIiBtYXJrZXItZW5kPSJ1cmwoI2EpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIxNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmZGJhNzQiIGZvbnQtc2l6ZT0iMTIiPmxvY2tlZDwvdGV4dD4KICA8bGluZSB4MT0iNjMwIiB5MT0iMjAwIiB4Mj0iNTU0IiB5Mj0iMjAwIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0IiBtYXJrZXItZW5kPSJ1cmwoI2cpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIyMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTIiPnBpbmcgb25seTwvdGV4dD4KCiAgPCEtLSBrZXkgcGF0aCAtLT4KICA8cGF0aCBkPSJNMTM0IDI1MCBWMzE2IEg3NDYgVjI1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWRhc2hhcnJheT0iNyA1IiBtYXJrZXItZW5kPSJ1cmwoI2spIi8+CiAgPHJlY3QgeD0iMjUwIiB5PSIzMDAiIHdpZHRoPSIzODAiIGhlaWdodD0iMzIiIHJ4PSIxNiIgZmlsbD0iIzA1MmUxNiIgc3Ryb2tlPSIjMTZhMzRhIi8+CiAgPHRleHQgeD0iNDQwIiB5PSIzMjEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNiYmY3ZDAiIGZvbnQtc2l6ZT0iMTMiPllvdSBzZW5kIHRoZSBsaW5rIHlvdXJzZWxmOiB2aWV3LnVhdm1hdHJpeC5jb20vIzx0c3BhbiBmb250LXdlaWdodD0iNzAwIj5rZXk8L3RzcGFuPjwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjM1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk0YTNiOCIgZm9udC1zaXplPSIxMiI+QnJvd3NlcnMgbmV2ZXIgc2VuZCB0aGUgcGFydCBhZnRlciAjIHRvIGEgc2VydmVyLCBzbyB0aGUga2V5IG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LjwvdGV4dD4KCiAgPHRleHQgeD0iNDQwIiB5PSI0OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjcwMCI+SG93IGEgc2hhcmUgbGluayB3b3JrczwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5DbG91ZGZsYXJlIHNpdHMgaW4gZnJvbnQgb2YgdGhlIHJlbGF5IGFuZCwgbGlrZSB0aGUgcmVsYXksIG9ubHkgZXZlciBzZWVzIGxvY2tlZCBkYXRhLjwvdGV4dD4KPC9zdmc+Cg==)

1. **MavCraft가 컴퓨터에서 비밀을 만듭니다.** 무작위 문자 22자입니다. 이 비밀에서 MavCraft는 두 가지를 얻습니다. 릴레이에 어떤 링크인지 알려 주는 **채널 ID**와, 데이터를 잠그는 **AES-256-GCM 키**입니다.
2. **MavCraft가 컴퓨터에서 모든 것을 암호화합니다.** 기체, 미션, 펜스, 영상까지, 무엇이든 컴퓨터를 떠나기 전에 암호화됩니다.
3. **잠긴 데이터는 UAVmatrix 릴레이(`view.uavmatrix.com`)로 갑니다.** 릴레이는 그 링크를 보는 모든 사람에게 데이터를 전달합니다. 릴레이가 가진 것은 채널 ID뿐입니다. 키는 절대 갖지 않으므로, 위치, 이름, 영상이나 공유하는 그 밖의 어떤 것도 읽을 수 없습니다.
4. **링크는 직접 보냅니다.** 채팅, 이메일 또는 QR 코드로 보내세요. 링크는 `https://view.uavmatrix.com/#…`처럼 생겼습니다. 키는 `#` 뒤 부분에 있습니다. 브라우저는 그 부분을 서버로 보내지 않으므로, 키는 릴레이, Cloudflare나 그 사이의 누구에게도 닿지 않습니다.
5. **브라우저는 링크에 있는 키로 데이터의 잠금을 풀고** 지도, 기체와 영상을 보여 줍니다.

### 보기 전용

시청자의 브라우저는 한 가지만 되돌려 보낼 수 있습니다. 연결 유지 핑입니다. 공유 링크로는 명령을 보내거나, 설정을 바꾸거나, 기체에 접근할 방법이 없습니다. MavCraft 자체는 얼마나 많은 사람이 보고 있는지, 그리고 링크가 언제 끝나는지만 알 수 있습니다.

### 링크 종료

링크는 **공유 중지**를 누를 때, 시간이 다 되었을 때(최대 24시간), 또는 MavCraft가 10분 동안 실행되지 않을 때(**MavCraft를 다시 시작해도 공유 유지**를 켰다면 1시간)에 끝납니다. 그 뒤에는 페이지에 링크가 끝났다고 나옵니다. 끝난 링크는 다시 열 수 없고 누구도 되살릴 수 없으므로, 다시 공유하려면 새 링크를 만드세요.

### 릴레이 운영자

릴레이는 UAVmatrix 서비스의 일부입니다. 그 운영 주체는 **Kodea Solutions Egeland ENK**(노르웨이, 조직 번호 911 782 162)입니다. 릴레이는 **Hetzner Online GmbH**에서 임대한 서버에서 돌아가며, 공격을 막기 위해 앞단에 **Cloudflare**를 둡니다. Cloudflare와 Hetzner는 릴레이와 마찬가지로 암호화된 공유 데이터만 봅니다.

MavCraft 자체는 무료이며 오픈 소스입니다. 암호화 코드는 공개된 [MavCraft 저장소](https://github.com/uavmatrix/mavcraft)(`crates/mavcraft-share`)에 있습니다.

## 개인정보와 GDPR

우리는 공유 링크를 **우리가 무엇을 공유하는지 볼 수 없도록** 만들었습니다. 공유하는 사람이나 보는 사람에 관한 개인정보는 보관하지 않습니다. 서비스를 운영하고 악용으로부터 보호하기 위해, 릴레이는 적은 양의 기술 데이터를 다루며, 그 목록은 아래에 모두 나옵니다.

### 릴레이가 볼 수 없는 것

- 기체의 위치, 경로, 고도, 이름, 미션, 펜스, 홈 위치, 영상. 우리가 절대 갖지 않는 키로 암호화되어 있습니다.
- 링크의 키나 전체 링크.
- 공유의 제목.

### 링크가 열려 있는 동안 릴레이가 보관하는 것

- **채널 ID:** 열린 링크마다 하나입니다. MavCraft가 링크를 관리할 때 쓰는 비밀 토큰의 해시, 만든 시각, 끝나는 시각, 시청자 한도도 함께 있습니다. 릴레이가 재시작해도 열린 링크가 계속 작동하도록 서버 디스크(`shares.json`)에 저장됩니다. 키나 사용자에 관한 정보는 없습니다. 링크가 끝나면 삭제됩니다.
- **끝난 링크의 ID:** 끝난 뒤 최대 25시간 동안 보관되므로, 누구도 같은 ID로 새 링크를 만들 수 없습니다. 그 뒤에는 삭제됩니다.
- **가장 최신 암호화 프레임:** 각 종류(기체, 미션, 경로)마다 하나씩이며 메모리에만 있습니다. 그래서 링크를 여는 사람은 지도를 바로 볼 수 있습니다. 여전히 암호화되어 있으며, 링크가 끝나면 사라집니다.
- **IP 주소, 메모리에만 보관:** 한 주소가 한 시간에 만들 수 있는 링크 수와, 동시에 열 수 있는 보기 수를 제한하기 위해서입니다. 디스크나 로그에는 절대 기록되지 않으며, 보기를 닫거나 한 시간이 지나면 잊힙니다.

### 익명 사용 통계

릴레이는 **날짜별 집계**를 보관합니다. 사람, 링크 또는 IP 주소를 식별할 수 있는 정보는 없습니다. 이 수치는 기능이 얼마나 쓰이고 잘 작동하는지 보는 데 도움이 됩니다:

- 만든 링크 수, 본 링크 수, 링크를 연 횟수, 동시에 가장 많이 본 사람 수, 링크가 지속된 시간.
- 링크가 끝난 방식(중지됨, 만료됨, MavCraft 종료됨).
- 공유하는 사람의 MavCraft 버전과 운영체제(예: `0.2.30`, `windows`).
- 공유하는 사람과 각 시청자의 **국가**를 두 글자로 표시(예: `NO`). Cloudflare의 국가 헤더에서 옵니다. IP 주소 자체는 저장되지 않습니다.
- 시청자의 **기기 유형**(휴대폰, 태블릿 또는 데스크톱)과 **브라우저**(Chrome, Edge, Safari, Firefox 또는 기타). 브라우저의 User-Agent에서 읽습니다. User-Agent 자체는 저장되지 않습니다.
- 영상이 공유되고 시청되었는지, 그리고 전달된 암호화 데이터의 양.

이 집계는 **400일** 동안 보관된 뒤 삭제됩니다. 날짜별 합계일 뿐이므로, 사용자나 링크까지 거슬러 추적할 수 없습니다.

### 저장하지 않는 것

- **접속 기록이 없습니다.** `view.uavmatrix.com`의 웹 서버 접속 기록은 꺼져 있습니다.
- **쿠키와 추적 스크립트가 없습니다.** 시청 페이지에는 쿠키도 추적 스크립트도 없습니다. 브라우저에 밝은 지도와 어두운 지도 중 고른 선택만 기억합니다(로컬 저장소).
- **계정이 없습니다.** 공유하거나 보기 위해 로그인하지 않습니다.

### 관련된 다른 서비스

- **Cloudflare**는 `view.uavmatrix.com`에 대한 연결을 처리하며, Cloudflare 뒤에 있는 어떤 웹사이트와 마찬가지로 방문자의 IP 주소를 봅니다. 암호화된 공유 데이터만 봅니다. [Cloudflare 개인정보 처리방침](https://www.cloudflare.com/privacypolicy/)을 참고하세요.
- 시청 페이지의 **지도 타일**은 [OpenFreeMap](https://openfreemap.org/)에서 시청자의 브라우저가 직접 불러옵니다. 모든 지도 서비스와 마찬가지로, 시청자의 IP 주소와 보고 있는 지도 영역을 알 수 있습니다.

### 권리

위의 기술 데이터에 대한 법적 근거는, 안정적이고 안전한 서비스를 운영하려는 우리의 정당한 이익입니다(GDPR 제6조 1항 f호). 우리는 공유하는 사람이나 보는 사람에 관한 개인정보를 보관하지 않으므로, 보통 당신에 관해 조회, 정정 또는 삭제할 수 있는 것이 없습니다. 질문이 있으면 [uavmatrix@uavmatrix.com](mailto:uavmatrix@uavmatrix.com)으로 연락하거나 [UAVmatrix 개인정보 처리방침](https://uavmatrix.com/privacy-policy)을 읽어 주세요.

### 링크를 비공개로 유지하기

링크를 가진 사람은 링크가 끝날 때까지 볼 수 있으므로, 신뢰하는 사람에게만 공유하세요. 링크가 잘못된 사람에게 닿았다면 **공유 중지**를 누르고 새 링크를 만드세요.

Source: https://docs.uavmatrix.com/ko/mavcraft/share/

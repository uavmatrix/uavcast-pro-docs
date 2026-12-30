# Link de compartilhamento e privacidade

> Como funciona um link de compartilhamento do MavCraft GCS: criptografia no seu computador, o relay UAVmatrix em view.uavmatrix.com que não consegue ler seus dados, espectadores somente de visualização, expiração do link e exatamente o que é e o que não é armazenado (GDPR).

A gaveta **Compartilhar** cria um link web privado para o seu mapa e para os veículos que você escolher. Quem receber o link pode acompanhar ao vivo em um navegador, em um celular ou em um computador, sem instalar nada. Quem estiver assistindo não consegue controlar nada.

Esta página explica como o link funciona, quem opera o servidor pelo qual ele passa, e exatamente o que é e o que não é armazenado.

## Criar um link

Abra a aba **Compartilhar** na borda direita da visão de voo e escolha:

- **Título:** mostrado no topo da página.
- **Veículos:** todos os veículos, incluindo os que se conectarem depois, ou somente os que você escolher.
- **O que compartilhar:** posição e trajeto, altitude e velocidade, status, missão e cerca, vídeo e posição da casa. A casa fica desligada por padrão. Tudo o que você deixar de fora nunca é enviado.
- **Qualidade do vídeo:** Auto, Baixa, Média ou Alta.
- **O link termina após:** 1, 4, 8 ou 24 horas. Você pode adicionar uma hora durante o compartilhamento, até 24 horas no total.
- **Pessoas assistindo ao mesmo tempo:** 25 por padrão, no máximo 100.
- **Continuar compartilhando após reiniciar o MavCraft:** o link fica guardado no chaveiro do seu computador e volta quando o MavCraft inicia de novo. Sem isso, o link termina cerca de 10 minutos depois que o MavCraft fecha. Com isso, cerca de 1 hora.

Pressione **Iniciar compartilhamento**, depois copie o link ou mostre o código QR dele. **Parar compartilhamento** encerra o link na hora, para todos.

## Como funciona

![O MavCraft criptografa a visão no seu computador e envia os dados bloqueados ao relay UAVmatrix em view.uavmatrix.com. O relay os repassa aos navegadores que abrem o link. A chave viaja somente dentro do link que você envia por conta própria.](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4ODAgMzgwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idCBkIiBmb250LWZhbWlseT0ic3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBTZWdvZSBVSSwgUm9ib3RvLCBzYW5zLXNlcmlmIj4KICA8dGl0bGUgaWQ9InQiPkhvdyBhIE1hdkNyYWZ0IHNoYXJlIGxpbmsgd29ya3M8L3RpdGxlPgogIDxkZXNjIGlkPSJkIj5NYXZDcmFmdCBlbmNyeXB0cyB0aGUgdmlldyBvbiB5b3VyIGNvbXB1dGVyIGFuZCBzZW5kcyBvbmx5IGxvY2tlZCBkYXRhIHRvIHRoZSBVQVZtYXRyaXggcmVsYXkgYXQgdmlldy51YXZtYXRyaXguY29tLiBUaGUgcmVsYXkgcGFzc2VzIGl0IG9uIHRvIHRoZSBicm93c2VycyB0aGF0IG9wZW4gdGhlIGxpbmsuIFRoZSBrZXkgdHJhdmVscyBvbmx5IGluc2lkZSB0aGUgbGluayB5b3Ugc2VuZCB5b3Vyc2VsZiwgYWZ0ZXIgdGhlICMgc2lnbiwgYW5kIG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LiBWaWV3ZXJzIGNhbiBvbmx5IHNlbmQgYSBrZWVwLWFsaXZlIHBpbmcgYmFjay48L2Rlc2M+CiAgPGRlZnM+CiAgICA8bWFya2VyIGlkPSJhIiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjkiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNmOTczMTYiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9ImciIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjciIG1hcmtlckhlaWdodD0iNyIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPjxwYXRoIGQ9Ik0wIDBMMTAgNUwwIDEweiIgZmlsbD0iIzY0NzQ4YiIvPjwvbWFya2VyPgogICAgPG1hcmtlciBpZD0iayIgdmlld0JveD0iMCAwIDEwIDEwIiByZWZYPSI5IiByZWZZPSI1IiBtYXJrZXJXaWR0aD0iNyIgbWFya2VySGVpZ2h0PSI3IiBvcmllbnQ9ImF1dG8tc3RhcnQtcmV2ZXJzZSI+PHBhdGggZD0iTTAgMEwxMCA1TDAgMTB6IiBmaWxsPSIjMTZhMzRhIi8+PC9tYXJrZXI+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI4ODAiIGhlaWdodD0iMzgwIiByeD0iMTYiIGZpbGw9IiMwZjE3MmEiLz4KCiAgPCEtLSBNYXZDcmFmdCAtLT4KICA8cmVjdCB4PSIyNCIgeT0iOTYiIHdpZHRoPSIyMjAiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiMxZTI5M2IiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iMTM0IiB5PSIxMjgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmOGZhZmMiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSI3MDAiPk1hdkNyYWZ0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5vbiB5b3VyIGNvbXB1dGVyPC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTg2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5NYWtlcyB0aGUgc2VjcmV0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMjA2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5FbmNyeXB0cyBldmVyeXRoaW5nIGhlcmU8L3RleHQ+CiAgPHRleHQgeD0iMTM0IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPihBRVMtMjU2LUdDTSk8L3RleHQ+CgogIDwhLS0gUmVsYXkgLS0+CiAgPHJlY3QgeD0iMzMwIiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NDAiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+VUFWbWF0cml4IHJlbGF5PC90ZXh0PgogIDx0ZXh0IHg9IjQ0MCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj52aWV3LnVhdm1hdHJpeC5jb208L3RleHQ+CiAgPHRleHQgeD0iNDQwIiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlBhc3NlcyBvbiBsb2NrZWQgZGF0YTwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIwNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+SGFzIG5vIGtleSwgY2FuJ3QgcmVhZCBpdDwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+RW5kcyB0aGUgbGluayBvbiB0aW1lPC90ZXh0PgoKICA8IS0tIFZpZXdlcnMgLS0+CiAgPHJlY3QgeD0iNjM2IiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI3NDYiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+UGVvcGxlIHdhdGNoaW5nPC90ZXh0PgogIDx0ZXh0IHg9Ijc0NiIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5hbnkgd2ViIGJyb3dzZXI8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlVubG9jayB3aXRoIHRoZSBrZXk8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMDYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPmZyb20gdGhlIGxpbms8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlZpZXcgb25seSwgbm8gY29udHJvbHM8L3RleHQ+CgogIDwhLS0gZGF0YSBhcnJvd3MgLS0+CiAgPGxpbmUgeDE9IjI0OCIgeTE9IjE1MCIgeDI9IjMyNCIgeTI9IjE1MCIgc3Ryb2tlPSIjZjk3MzE2IiBzdHJva2Utd2lkdGg9IjMiIG1hcmtlci1lbmQ9InVybCgjYSkiLz4KICA8dGV4dCB4PSIyODYiIHk9IjE0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZkYmE3NCIgZm9udC1zaXplPSIxMiI+bG9ja2VkPC90ZXh0PgogIDxsaW5lIHgxPSI1NTQiIHkxPSIxNTAiIHgyPSI2MzAiIHkyPSIxNTAiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIzIiBtYXJrZXItZW5kPSJ1cmwoI2EpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIxNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmZGJhNzQiIGZvbnQtc2l6ZT0iMTIiPmxvY2tlZDwvdGV4dD4KICA8bGluZSB4MT0iNjMwIiB5MT0iMjAwIiB4Mj0iNTU0IiB5Mj0iMjAwIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0IiBtYXJrZXItZW5kPSJ1cmwoI2cpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIyMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTIiPnBpbmcgb25seTwvdGV4dD4KCiAgPCEtLSBrZXkgcGF0aCAtLT4KICA8cGF0aCBkPSJNMTM0IDI1MCBWMzE2IEg3NDYgVjI1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWRhc2hhcnJheT0iNyA1IiBtYXJrZXItZW5kPSJ1cmwoI2spIi8+CiAgPHJlY3QgeD0iMjUwIiB5PSIzMDAiIHdpZHRoPSIzODAiIGhlaWdodD0iMzIiIHJ4PSIxNiIgZmlsbD0iIzA1MmUxNiIgc3Ryb2tlPSIjMTZhMzRhIi8+CiAgPHRleHQgeD0iNDQwIiB5PSIzMjEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNiYmY3ZDAiIGZvbnQtc2l6ZT0iMTMiPllvdSBzZW5kIHRoZSBsaW5rIHlvdXJzZWxmOiB2aWV3LnVhdm1hdHJpeC5jb20vIzx0c3BhbiBmb250LXdlaWdodD0iNzAwIj5rZXk8L3RzcGFuPjwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjM1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk0YTNiOCIgZm9udC1zaXplPSIxMiI+QnJvd3NlcnMgbmV2ZXIgc2VuZCB0aGUgcGFydCBhZnRlciAjIHRvIGEgc2VydmVyLCBzbyB0aGUga2V5IG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LjwvdGV4dD4KCiAgPHRleHQgeD0iNDQwIiB5PSI0OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjcwMCI+SG93IGEgc2hhcmUgbGluayB3b3JrczwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5DbG91ZGZsYXJlIHNpdHMgaW4gZnJvbnQgb2YgdGhlIHJlbGF5IGFuZCwgbGlrZSB0aGUgcmVsYXksIG9ubHkgZXZlciBzZWVzIGxvY2tlZCBkYXRhLjwvdGV4dD4KPC9zdmc+Cg==)

1. **O MavCraft cria um segredo** no seu computador: 22 caracteres aleatórios. A partir dele, o MavCraft deriva duas coisas: um **ID de canal**, que informa ao relay qual link é este, e uma **chave AES-256-GCM**, que bloqueia os dados.
2. **O MavCraft criptografa tudo no seu computador**: os veículos, a missão, as cercas e o vídeo, antes que qualquer coisa saia dele.
3. **Os dados bloqueados vão para o relay UAVmatrix** em `view.uavmatrix.com`, que os repassa a todos que assistem àquele link. O relay só tem o ID de canal. Ele nunca tem a chave, então não consegue ler posições, nomes, vídeo ou qualquer outra coisa que você compartilhe.
4. **Você envia o link por conta própria**, por chat, e-mail ou código QR. Ele tem a forma `https://view.uavmatrix.com/#…`. A chave fica na parte depois do `#`. Os navegadores nunca enviam essa parte a um servidor, então a chave nunca chega ao relay, à Cloudflare nem a ninguém no meio do caminho.
5. **O navegador desbloqueia os dados** com a chave do link e mostra o mapa, os veículos e o vídeo.

### Somente visualização

O navegador de quem assiste só consegue enviar uma coisa de volta: um ping de manutenção de conexão. Não há como enviar comandos, mudar configurações ou alcançar o veículo por um link de compartilhamento. O próprio MavCraft só fica sabendo quantas pessoas estão assistindo e quando o link termina.

### Links terminam

Um link termina quando você pressiona **Parar compartilhamento**, quando o tempo dele acaba (24 horas no máximo), ou quando o MavCraft ficou fora do ar por 10 minutos (1 hora com **Continuar compartilhando após reiniciar o MavCraft**). Depois disso, a página informa que o link terminou. Um link encerrado não pode ser aberto de novo nem reativado por ninguém, então crie um novo se quiser compartilhar outra vez.

### Quem opera o relay

O relay é operado pela **UAVmatrix**, que é mantida pela **Kodea Solutions Egeland ENK** (Noruega, org. nr. 911 782 162). Ele roda em um servidor alugado da **Hetzner Online GmbH**, com a **Cloudflare** na frente para proteção contra ataques. A Cloudflare e a Hetzner veem somente dados de compartilhamento criptografados, da mesma forma que o relay.

O relay faz parte do serviço UAVmatrix. O próprio MavCraft é gratuito e de código aberto, e o código de criptografia está no [repositório público do MavCraft](https://github.com/uavmatrix/mavcraft) (`crates/mavcraft-share`).

## Privacidade e GDPR

Criamos o link de compartilhamento de forma que **não podemos ver o que você compartilha**. Não guardamos nenhum dado pessoal sobre quem compartilha nem sobre quem assiste. Para operar o serviço e protegê-lo contra abusos, o relay trata uma pequena quantidade de dados técnicos, listados aqui por completo.

### O que o relay não consegue ver

- Posições dos veículos, trajetos, altitudes, nomes, missões, cercas, posição da casa ou vídeo. Tudo isso é criptografado com uma chave que nunca temos.
- A chave do link, nem o link completo.
- O título do compartilhamento.

### O que o relay guarda enquanto um link está aberto

- **O ID de canal** de cada link aberto, um hash do token secreto que o MavCraft usa para gerenciá-lo, quando foi criado, quando termina e o limite de espectadores. Isso é salvo no disco do servidor (`shares.json`) somente para que os links abertos continuem funcionando se o relay reiniciar. Não contém nenhuma chave nem nada sobre você. É removido quando o link termina.
- **O ID de um link encerrado** por até 25 horas depois que ele termina, para que ninguém consiga criar um link novo com o mesmo ID. Depois, é excluído.
- **O dado criptografado mais recente** de cada tipo (veículos, missão, trajetos), somente na memória, para que quem abrir o link veja o mapa de imediato. Continua criptografado, e some quando o link termina.
- **Endereços IP, somente na memória,** para limitar quantos links um endereço pode criar por hora e quantas visualizações um endereço pode ter abertas. Nunca são gravados em disco nem em logs, e são esquecidos quando a visualização é fechada ou depois de uma hora.

### Contagens anônimas de uso

O relay guarda **contadores por dia**, sem nada que identifique uma pessoa, um link ou um endereço IP. Eles nos ajudam a ver se o recurso é usado e se funciona bem:

- Links criados, links assistidos, vezes em que um link foi aberto, o maior número de pessoas assistindo ao mesmo tempo e quanto tempo os links duraram.
- Como os links terminaram (parados, expirados ou com o MavCraft fora do ar).
- A versão do MavCraft e o sistema operacional de quem compartilha (por exemplo `0.2.30`, `windows`).
- **País** de quem compartilha e de cada espectador, em duas letras (por exemplo `NO`). Vem do cabeçalho de país da Cloudflare. O próprio endereço IP não é armazenado.
- O **tipo de dispositivo** do espectador (celular, tablet ou computador) e o **navegador** (Chrome, Edge, Safari, Firefox ou outro), lidos do User-Agent do navegador. O próprio User-Agent não é armazenado.
- Se o vídeo foi compartilhado e assistido, e quanto dado criptografado foi repassado.

Esses contadores são mantidos por **400 dias** e depois excluídos. Como são apenas totais por dia, não podem ser rastreados até você nem até um link.

### O que não é armazenado

- **Sem registros de acesso.** O registro de acesso do servidor web está desligado para `view.uavmatrix.com`.
- **Sem cookies e sem scripts de rastreamento** na página do espectador. Ela só guarda, no próprio navegador, sua escolha entre mapa claro ou escuro (armazenamento local).
- **Sem conta.** Você não precisa entrar para compartilhar nem para assistir.

### Outros serviços envolvidos

- A **Cloudflare** cuida da conexão com `view.uavmatrix.com` e vê o endereço IP do visitante, como em qualquer site atrás da Cloudflare. Ela só vê dados de compartilhamento criptografados. Veja a [política de privacidade da Cloudflare](https://www.cloudflare.com/privacypolicy/).
- Os **tiles do mapa** na página do espectador são carregados do [OpenFreeMap](https://openfreemap.org/), diretamente pelo navegador do espectador. Como qualquer serviço de mapas, ele vê o endereço IP do espectador e a área do mapa exibida.

### Seus direitos

A base legal para os dados técnicos acima é o nosso interesse legítimo em manter um serviço funcionando e seguro (artigo 6(1)(f) do GDPR). Como não guardamos dados pessoais sobre quem compartilha ou assiste, normalmente não há nada que possamos consultar, corrigir ou excluir sobre você. Se tiver dúvidas, fale conosco em [uavmatrix@uavmatrix.com](mailto:uavmatrix@uavmatrix.com) ou leia a [política de privacidade da UAVmatrix](https://uavmatrix.com/privacy-policy).

### Mantenha seu link privado

Qualquer pessoa que tenha o link pode assistir até que ele termine, então compartilhe-o somente com pessoas em quem você confia. Se um link chegar à pessoa errada, pressione **Parar compartilhamento** e crie outro.

Source: https://docs.uavmatrix.com/pt/mavcraft/share/

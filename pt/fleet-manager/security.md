# Segurança e privacidade

> Como o Fleet Manager protege os drones com certificados TLS por drone, aplica funções por organização e armazena dados.

Esta página é para as pessoas que precisam aprovar o Fleet Manager: responsáveis por segurança, gerentes de TI e de operações.

## Conexão do drone

- **Certificados de cliente por drone.** No pareamento, o Fleet Manager emite a cada drone o seu próprio certificado de cliente TLS. O drone o usa para se conectar ao broker MQTT do Fleet Manager na porta **8883**, o único listener público do broker. Não há senha compartilhada.
- **Cada drone só pode usar os seus próprios tópicos.** A identidade do certificado é o ID do dispositivo do drone, e o broker só permite que um drone publique e assine tópicos sob os seus próprios tópicos. Um drone comprometido não consegue ler nem comandar outro.
- **Somente saída.** Os drones se conectam para fora, em direção ao Fleet Manager. Você não abre portas de entrada no drone nem na sua rede.
- **Janela de pareamento curta.** Os códigos de pareamento têm 8 dígitos aleatórios, são válidos por 5 minutos e podem ser usados uma única vez. As verificações de código têm limite de taxa (10 verificações e 5 tentativas de pareamento por usuário por minuto). O certificado do drone só é entregue até que ele se conecte pela primeira vez, e nunca mais de 15 minutos após o código expirar.
- **Atualizações de certificado.** Quando o Fleet Manager reforça o esquema de certificados, os drones mais antigos são marcados como **Re-pair required**, em vez de serem confiados silenciosamente.

## Como alcançar drones a partir de uma estação de controle terrestre

- O Fleet Manager não executa mais a sua própria VPN. Uma estação de controle terrestre alcança um drone pelo link direto do drone ou pela VPN própria do drone. Veja [Conectar uma estação de controle terrestre](https://docs.uavmatrix.com/pt/fleet-manager/connect-gcs/).
- O link direto é aprovado por drone, no próprio drone, no UAVcast-Pro, de modo que a estação de controle terrestre de uma organização nunca alcança o drone de outra organização.

## Controle de acesso

- O login é feito pela sua conta UAVmatrix. O Fleet Manager não armazena senhas.
- Três funções por organização (Owner, Admin, Viewer), aplicadas no servidor para cada ação. Consulte [Funções e permissões](https://docs.uavmatrix.com/pt/fleet-manager/team/roles-and-permissions/).
- O terminal SSH e o acesso remoto ao UAVcast-Pro são limitados a Owners e Admins.
- Os links de convite são criptografados, podem ser usados uma única vez e expiram após 7 dias.
- A UAVmatrix pode suspender contas ou organizações que violem os termos. Usuários suspensos veem **Account Suspended** ou **Organization Suspended**, com o motivo e um contato de suporte.

## Dados armazenados pelo Fleet Manager

| Dados | Retenção |
| --- | --- |
| Telemetria (posição, altitude, velocidade, rumo, bateria, modo, estado de armado, GPS, estado dos serviços), uma vez por segundo | Conforme a configuração de retenção da organização: de 7 dias a 1 ano (padrão de 1 ano). Compactada após 7 dias. Excluída quando o drone é removido. |
| Nomes e intervalos de tempo de voos salvos | Até serem excluídos, ou até o drone ser removido |
| Comandos enviados aos drones, com quem os enviou | Até o drone ser removido |
| Registro de atividades (quem pareou, removeu, convidou ou alterou funções) | Mantido quando drones ou membros são removidos |
| Missões | Até serem excluídas, ou até a organização ser excluída |
| Tickets de suporte e suas capturas de tela | Mantidos para o suporte |

O Fleet Manager não armazena vídeo. O vídeo e o MAVLink para as estações de controle terrestre trafegam diretamente entre os seus dispositivos, pelo link direto do drone ou pela VPN própria do drone, e o Fleet Manager não os grava.

O terminal e o proxy remoto do UAVcast-Pro passam pela conexão criptografada do Fleet Manager até o drone; o conteúdo deles não é armazenado.

## Terceiros

- **Mapas:** os tiles do mapa vêm da Esri; a camada de espaço aéreo, da OpenAIP por meio do Fleet Manager.
- **FleetBot:** as mensagens do chat são enviadas à Anthropic para gerar as respostas. Nada mais da sua organização é enviado. Consulte [Suporte e FleetBot](https://docs.uavmatrix.com/pt/fleet-manager/support/#ask-fleetbot).
- **Análises de produto e relatórios de erros:** o Fleet Manager usa o PostHog para análises de uso, como quais páginas são abertas e quais botões são usados, e para relatar erros do aplicativo.

Source: https://docs.uavmatrix.com/pt/fleet-manager/security/

# Integre uma frota de drones com o Fleet Manager

> Planeje as licenças e depois nomeie, pareie e conecte mais de 20 drones UAVcast-Pro ao Fleet Manager da UAVmatrix, com funções de equipe e estações de controle terrestre.

Este guia mostra como trazer uma frota de, digamos, 20 drones para o [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/pt/fleet-manager/) de uma só vez: licenças, nomes, pareamento e a conexão das estações de controle terrestre aos drones. Ele pressupõe que cada drone já execute o UAVcast-Pro com o controlador de voo conectado e acesso à internet.

## 1. Planeje as licenças

Duas regras determinam se um drone pode ser pareado:

- **Todo drone precisa de uma licença ativa do UAVcast-Pro** no dispositivo. Uma licença pode cobrir vários drones: a contagem de **Dispositivos Permitidos** é o número de vagas. Para 20 drones, você precisa de 20 vagas no total, distribuídas em uma ou mais licenças.
- **A licença deve pertencer a um membro da organização** na qual você faz o pareamento. O Fleet Manager compara o endereço de e-mail da conta da loja que comprou a licença com os endereços de e-mail dos membros. Se a compra foi feita com outra conta, convide essa conta para a organização ou peça ao suporte para adicionar o e-mail da compra ao seu usuário.

Verifique isso antes do dia do pareamento: um drone cuja licença pertence a alguém de fora é recusado com **License is not owned by any member of this organization**.

## 2. Configure a organização e a equipe

1. Entre em [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) com sua conta uavmatrix.com e crie a organização. Veja [Configure uma organização](https://docs.uavmatrix.com/pt/fleet-manager/set-up-organization/).
2. Em **Team**, convide seus colegas. Owners e Admins podem parear, controlar e remover drones; Viewers só podem acompanhar. Veja [Funções e permissões](https://docs.uavmatrix.com/pt/fleet-manager/team/roles-and-permissions/).
3. Divida o trabalho de pareamento entre dois ou três Admins se tiver muitos drones. Cada usuário pode concluir 5 pareamentos por minuto; o limite impede tentativas de adivinhação por força bruta e também desacelera uma pessoa que pareie 20 drones em sequência.

## 3. Nomeie cada drone antes do pareamento

O nome que um drone tem no UAVcast-Pro se torna seu nome no Fleet Manager. Combine um padrão, por exemplo `SURVEY-01` … `SURVEY-20`, e identifique as aeronaves de acordo.

Em cada drone, abra UAVcast-Pro → **Fleet Management** e preencha **Device Name**. Sem um nome, o drone aparece com seu hostname. Você pode renomeá-lo depois no Fleet Manager.

## 4. Pareie cada drone

Repita para cada drone. Com duas janelas do navegador lado a lado (o UAVcast-Pro do drone e o Fleet Manager), cada pareamento leva cerca de um minuto.

1. No UAVcast-Pro, abra **Fleet Management** e clique em **Connect to Fleet Manager**. Um **Pairing Code** de 8 dígitos aparece. Ele expira após 5 minutos.
2. No Fleet Manager, acesse **Fleet → Connect a drone**.
3. **Select Organization**, depois **Enter Pairing Code**.
4. **Confirm Device**: confira o nome, o hostname, a arquitetura e a versão do UAVcast, para ter certeza de que está pareando o drone que você pretende parear.
5. **Complete Pairing**. No UAVcast-Pro, **Fleet Connection** muda para **Conectado**.

![Assistente de pareamento do Fleet Manager na etapa Confirm Device, mostrando o nome do UAV, o hostname, a arquitetura e a versão do UAVcast](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

*Fleet → Connect a drone, etapa Confirm Device.*

Erros e seus significados: [Código de pareamento inválido ou expirado](https://docs.uavmatrix.com/pt/troubleshooting/pairing-code-invalid/). O assistente completo é descrito em [Pareie seu primeiro UAV](https://docs.uavmatrix.com/pt/fleet-manager/pair-uav/).

## 5. Verifique a frota

Abra **Fleet**. Todo drone deve aparecer como online. Em **Fleet Map**, cada drone aparece na sua posição GPS assim que o controlador de voo tiver uma fixação. Um drone que mostra **Offline** não informa há 20 segundos: veja [Drone offline no Fleet Manager](https://docs.uavmatrix.com/pt/troubleshooting/drone-offline-fleet-manager/).

## 6. Conecte as estações de controle terrestre

O Fleet Manager já mostra cada drone no mapa ao vivo, com telemetria e controle, sem VPN e sem nada para configurar. Para voar com um drone a partir de um software de controle terrestre no computador de um operador:

- **MavCraft:** copie o **Connect ID** do drone em **Connect GCS**, no Fleet Manager, e cole-o no MavCraft. O operador aprova a conexão no drone, no UAVcast-Pro, em **Ground Control Stations → Direct link**. Sem VPN e sem redirecionamento de portas.
- **QGroundControl ou Mission Planner:** configure a VPN própria do drone (Tailscale ou ZeroTier) no UAVcast-Pro, coloque o notebook na mesma rede e adicione-o como destino na página **Ground Control Stations** do drone, com as próprias portas.

Detalhes: [Conecte uma estação de controle terrestre](https://docs.uavmatrix.com/pt/fleet-manager/connect-gcs/).

## 7. Rotina diária

- **Re-pair required**: quando o Fleet Manager mostrar este selo, pareie o drone novamente uma vez pelo UAVcast-Pro. Ele mantém o nome e o histórico. Veja [Remova ou transfira um UAV](https://docs.uavmatrix.com/pt/fleet-manager/fleet/remove-or-transfer/).
- **Trocar o cartão SD ou a placa de um drone** não libera nada por si só: cancele o registro do dispositivo antigo em **Aplicação → Gerenciador de Licença → Dispositivos Ativados** em qualquer drone que use a mesma licença e depois pareie o novo.
- **Trabalho remoto em um drone**: a página de detalhes do UAV no Fleet Manager tem um terminal, registros e ações como reiniciar. Veja [Detalhes do UAV](https://docs.uavmatrix.com/pt/fleet-manager/fleet/uav-details/).

Source: https://docs.uavmatrix.com/pt/guides/fleet-onboarding/

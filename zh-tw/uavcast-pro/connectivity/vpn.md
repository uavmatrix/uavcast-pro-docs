# VPN

> 將無人機與地面站置於您自己的 Tailscale 或 ZeroTier 私有網路中，讓遙測與視訊可透過 4G/LTE 運作。

在 4G/LTE 下，無人機會從行動電信業者取得一個地面站無法連到的位址。VPN 可以解決此問題：無人機與地面站會加入同一個私有網路，並在其中取得固定位址，無論它們位於何處、使用何種網路。請在側邊欄開啟 **Virtual Private Network**。

UAVcast-Pro 會將無人機加入您自己的 **Tailscale** tailnet 或 **ZeroTier** 網路。請選擇您已在使用的那一個，或對團隊而言最容易設定的那一個。

![Virtual Private Network 頁面，已啟用 VPN、選取 Tailscale，且 VPN 資訊顯示未連接](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*選取 Tailscale 的 Virtual Private Network，無人機尚未登入。*

> **Fleet Manager 已不再運行自己的 VPN**
>
> Fleet Manager 會在即時地圖上顯示您的無人機，並透過每架無人機自己的加密連線進行控制，無需設定任何 VPN。本頁的 VPN 僅用於將遙測與視訊直接傳送到 QGroundControl 或 Mission Planner 等地面站。若要從地面站飛行已配對的無人機，請參閱[連接地面站](https://docs.uavmatrix.com/zh-tw/fleet-manager/connect-gcs/)。

## 應該使用哪一種？

|  | Tailscale | ZeroTier |
| --- | --- | --- |
| 帳戶 | 您自己的 Tailscale 帳戶 | 您自己的 ZeroTier 網路（自行管理） |
| 在無人機上設定 | 以瀏覽器連結或驗證金鑰登入 | 貼上網路 ID |
| 地面站 | 加入您的 tailnet | 加入您的網路 |
| 最適合 | 已在使用 Tailscale 的團隊 | 已在使用 ZeroTier 的團隊 |

透過此頁面，無人機一次只能加入一個 VPN。

> **UAVnet 即將停止服務**
>
> UAVnet 是 UAVmatrix 託管於 uavnet.uavmatrix.com 的 ZeroTier 控制器，即將停止服務。若您的無人機使用 UAVnet 網路，請將其移至您自己的 Tailscale 或 ZeroTier 網路。本頁的 **Open UAVNet Controller** 按鈕會開啟 UAVnet。

## Tailscale

UAVcast-Pro 會安裝 Tailscale。請在其中一個分頁中選擇無人機的登入方式。

**網頁登入**

1. 將 **Enable VPN**（啟用 VPN）設為 **是**，並在 **Services**（服務）中選擇 **Tailscale**。
2. 在 **Web Login**（網頁登入）中，選擇 **生成登入 URL**，然後選擇 **認證此裝置**。
3. 在新開啟的分頁中登入 Tailscale，並核准此裝置。
4. 返回 UAVcast-Pro，狀態會變為 **已連接**，並顯示 **IPv4 位址**、**主機名** 和 **Tailnet**。

**認證金鑰**

1. 在 [Tailscale 管理控制台](https://login.tailscale.com/admin/settings/keys)中產生驗證金鑰。請設為預先核准；若要設定多架無人機，請設為可重複使用。
2. 在 UAVcast-Pro 中選擇 **Tailscale**，開啟 **Auth Key**，貼上金鑰（`tskey-auth-…`），並可選擇設定 **Hostname (Optional)**。
3. 選擇 **Connect with Auth Key**。

適用於手邊沒有瀏覽器的無人機，或需要以相同方式設定多架無人機時。

在地面站上安裝 Tailscale，登入同一個 tailnet，並將其 Tailscale IP（`100.x.y.z`）設為 [Ground Control Stations](https://docs.uavmatrix.com/zh-tw/uavcast-pro/ground-stations/) 中的目的地。

連線後，**Interface Down** 會關閉 Tailscale 介面但不登出，**Interface Up** 會將其恢復，**Logout** 則會將裝置從 tailnet 移除。

## ZeroTier

如果您自行營運 ZeroTier 網路，例如在 ZeroTier Central 或您自己的控制器上，請使用此方式。

### 加入無人機

1. 在 UAVcast-Pro 中前往 **Virtual Private Network**。
2. 將 **Enable VPN** 設為 **是**。
3. 在 **Services** 中，選擇 **ZeroTier**。
4. 將您的 16 個字元的網路 ID 貼到 **Network ID**，然後選擇 **Join Network**。
5. 若網路為私有網路，請在您的 ZeroTier 控制器中授權無人機。之後 **ZeroTier Network** 面板會顯示 **已連接** 與 **Device IP**。

**ACCESS_DENIED** 表示該成員尚未獲得授權。

### 加入地面站

1. 在地面站電腦上安裝 [ZeroTier One](https://www.zerotier.com/download/)。
2. 加入相同的網路 ID：在 Windows 與 macOS 上，從 ZeroTier 系統匣或選單列圖示選擇 **Join New Network**；在 Linux 上執行 `sudo zerotier-cli join <network-id>`。
3. 在控制器中授權該地面站，並記下其取得的 IP 位址。

在 [地面控制站](https://docs.uavmatrix.com/zh-tw/uavcast-pro/ground-stations/) 中，將 **Destination IP or Host** 設為地面站的 **ZeroTier** IP。遙測與視訊現在會透過 VPN 傳輸。

> **Wi-Fi 與 4G 之間切換**
>
> ZeroTier 與 Tailscale 會沿用最佳的可用網路。您可以在現場先使用 Wi-Fi，當 Wi-Fi 超出範圍時，連線會切換到數據機，且無需變更任何位址。

## 設定參考

| 設定 | 預設值 | 值 | 備註 |
| --- | --- | --- | --- |
| **Enable VPN** | **否** | **是**、**否** |  |
| **Services**（服務） | **ZeroTier** | **ZeroTier**、**Tailscale** | 在啟用 VPN 之前會停用。 |
| **Network ID**（ZeroTier） | 空白 | 16 個字元的 ZeroTier 網路 ID | 來自您自己的 ZeroTier 控制器。 |
| **Auth Key**（Tailscale） | 空白 | `tskey-auth-…` |  |
| **Hostname (Optional)**（Tailscale） | 系統主機名 | 文字 | 在 Tailscale 管理控制台中顯示的名稱。 |

## 疑難排解

| 症狀 | 檢查項目 |
| --- | --- |
| ZeroTier 顯示 **ACCESS_DENIED** | 請在 ZeroTier 控制器中授權該成員。 |
| 已連線，但地面站沒有遙測 | 目的地仍使用區域網路 IP。請改用地面站的 VPN IP，並在其防火牆中允許 UDP 14550 和 5600。 |
| *無可用的 VPN 資訊* | VPN 已停用，或服務未執行。請檢查 **Enable VPN** 及**操作日誌**。 |
| Tailscale 網頁登入顯示*無認證 URL* | 請改用 **認證金鑰** 分頁。 |

這些介面會以 `zt…`（ZeroTier）或 `tailscale0` 的形式出現在[網路](https://docs.uavmatrix.com/zh-tw/uavcast-pro/connectivity/networks/)頁面中，並標示為 **VPN**。

仍無法解決？請參閱 [VPN 已連線但無法連到無人機](https://docs.uavmatrix.com/zh-tw/troubleshooting/vpn-cant-reach-drone/)。

Source: https://docs.uavmatrix.com/zh-tw/uavcast-pro/connectivity/vpn/

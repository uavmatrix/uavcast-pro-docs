# 模擬器

> 從 MavCraft GCS 在您自己的電腦上啟動真正的 ArduPilot 或 PX4 自駕儀，搭配模擬的多旋翼、固定翼、VTOL、地面車或潛航器，並在實際飛行前測試任務。

**模擬器** 抽屜會在您的電腦上執行真正的 ArduPilot 或 PX4 程式，並搭配模擬的飛行器。您可以用它來學習，也可以在實際飛行前測試任務或安全設定。

在沒有連接任何飛行器時，按一下頂端列的 **模擬器**；或在飛行視圖的地圖上按右鍵，然後選擇 **在此模擬**。

## 啟動模擬飛行器

![模擬器抽屜：起飛點位置、ArduPilot 或 PX4、飛行器類型、機型、韌體、航向、模擬速度、載具數量，以及啟動並連線按鈕](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/sim-drawer.webp)

1. **起飛點：** 將地圖上的橘色圖釘拖曳到飛行器應該起始的位置。
2. 選擇 **ArduPilot** 或 **PX4**、飛行器類型與 **機型**。
3. 選擇 **韌體** 版本。通常使用 **穩定版**。
4. 按一下 **啟動並連線**。

首次使用時會下載模擬器，檔案約數 MB。之後即使離線也能運作。飛行器的行為與實體飛行器一樣：您可以解鎖、切換模式，並上傳任務。

- **模擬速度** 可讓時間加快，例如用來測試很長的任務。
- **載具數量** 可啟動群飛。每架飛行器都會有自己的 ID，彼此相距 5 公尺。
- **清除參數** 會從預設設定開始，而不是沿用上次的設定。
- **執行中** 會列出飛行器，並提供 **重新啟動** 與 **停止** 按鈕。

若要測試規劃，請開啟[規劃](https://docs.uavmatrix.com/zh-tw/mavcraft/plan/)並選擇 **在模擬器中飛行**。系統會為您上傳任務。

> **Windows 與 PX4**
>
> 在 Windows 上，PX4 會在 WSL 中執行。若尚未安裝 WSL，請以系統管理員身分在 PowerShell 中執行一次以下指令，然後重新啟動 Windows：
>
> ```powershell
> wsl --install
> ```

## 進階

![進階區段：額外命令列參數的欄位（範例為 --rate 400），以及使用我自行建置的 SITL](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/sim-advanced.webp)

- **額外命令列參數：** 傳遞給模擬器的選項。使用 PX4 時，請以 `NAME=VALUE` 的格式輸入參數。
- **使用我自行建置的 SITL：** 執行您自己建置的程式。在 macOS 上需要此功能，或用於您修改過的韌體。

```bash
git clone --recurse-submodules https://github.com/ArduPilot/ardupilot
cd ardupilot
./waf configure --board sitl
./waf copter
# 然後選擇 build/sitl/bin/arducopter
```

若想不需任何設定就快速體驗，請改用[示範](https://docs.uavmatrix.com/zh-tw/mavcraft/connections/#demo)。

Source: https://docs.uavmatrix.com/zh-tw/mavcraft/simulator/

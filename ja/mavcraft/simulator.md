# シミュレーター

> MavCraft GCS から、ご自身のコンピューター上で本物の ArduPilot または PX4 のオートパイロットを、シミュレーションのコプター、飛行機、VTOL、ローバー、潜水艇とともに起動し、飛行前にミッションを試す方法。

**シミュレーター**ドロワーは、ご自身のコンピューターで、本物の ArduPilot または PX4 のコードを、シミュレーションの機体とともに動かします。学習や、実機を飛ばす前のミッションや安全設定のテストに使います。

機体が接続されていないときに上部バーの**シミュレーター**をクリックするか、飛行ビューの地図を右クリックして**ここでシミュレート**を選びます。

## シミュレーションの機体を起動する

![シミュレーターのドロワー。ホームの位置、ArduPilot または PX4、機体の種類、モデル、ファームウェア、方位、シミュレーション速度、機体数、開始して接続ボタン](https://docs.uavmatrix.com/ja/img/mavcraft/settings/sim-drawer.webp)

1. **ホーム：** 地図上のオレンジ色のピンを、機体の開始位置までドラッグします。
2. **ArduPilot** または **PX4**、機体の種類、**モデル**を選びます。
3. **ファームウェア**のバージョンを選びます。通常は**安定版**を選びます。
4. **開始して接続**をクリックします。

シミュレーターは、初回に数 MB ダウンロードされます。その後は、オフラインで動作します。機体は実機と同じように動きます。アームしたり、モードを変えたり、ミッションをアップロードしたりできます。

- **シミュレーション速度**は、時間を速く進めます。例えば、長いミッションをテストするときに使います。
- **機体数**を指定すると、群れを起動します。各機体には独自の ID が付き、5 m ずつ離れて並びます。
- **パラメータを初期化**を使うと、前回の設定ではなく初期設定から始まります。
- **実行中**には機体が一覧表示され、**再起動**と**停止**があります。

プランをテストするには、[計画](https://docs.uavmatrix.com/ja/mavcraft/plan/)を開いて**シミュレーターで飛行**を選びます。プランは自動的にアップロードされます。

> **Windows と PX4**
>
> Windows では、PX4 は WSL 上で動作します。WSL がない場合は、管理者として PowerShell で次のコマンドを一度実行し、Windows を再起動してください。
>
> ```powershell
> wsl --install
> ```

## 詳細設定

![詳細設定のセクション。追加のコマンドラインの欄（例：--rate 400）と、独自の SITL ビルドを使う](https://docs.uavmatrix.com/ja/img/mavcraft/settings/sim-advanced.webp)

- **追加のコマンドライン：** シミュレーターに渡すオプションです。PX4 では、パラメーターを `NAME=VALUE` の形式で入力します。
- **独自の SITL ビルドを使う：** ご自身でビルドしたプログラムを実行します。macOS の場合や、変更したファームウェアを使う場合に必要です。

```bash
git clone --recurse-submodules https://github.com/ArduPilot/ardupilot
cd ardupilot
./waf configure --board sitl
./waf copter
# その後、build/sitl/bin/arducopter を選びます
```

設定なしで手早く試すには、代わりに[デモ](https://docs.uavmatrix.com/ja/mavcraft/connections/#demo)を使ってください。

Source: https://docs.uavmatrix.com/ja/mavcraft/simulator/

# Fleet Manager の組織を設定する

> UAVmatrix アカウントで Fleet Manager にサインインし、ドローンとチームが所属する組織を作成して、切り替え、名前の変更、削除を行う方法です。

Fleet Manager のすべては組織に属します。ドローン、ミッション、VPN ネットワーク、ストリームバインディング、チームメンバーがこれにあたります。最初のドローンをペアリングする前に、組織を作成してください。

## サインイン

Fleet Manager には別のパスワードはありません。UAVmatrix アカウントでサインインします。このアカウントは、[uavmatrix.com](https://uavmatrix.com/) で UAVcast-Pro のライセンスを購入・管理するときに使うものと同じです。

1. [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) を開き、**サインイン**（または **始める**）を選択します。
2. 移動先の UAVmatrix のページでサインインします。アカウントがまだない場合は、そこで作成してください。
3. Fleet Manager の **ダッシュボード** に戻ります。

> **ライセンスを所有するメールアドレスでサインインする**
>
> Fleet Manager は、ドローンの UAVcast-Pro のライセンスが組織のメンバーによって所有されている場合にだけ、そのドローンを受け入れます。照合はメールアドレスで行われます。ライセンスを購入したアカウントでサインインすると、後でサポートに依頼する必要がなくなります。[ライセンス](https://docs.uavmatrix.com/ja/fleet-manager/licenses/) を参照してください。

プロフィールの詳細（名前、メールアドレス、パスワード）は、Fleet Manager ではなく、UAVmatrix アカウントで管理されます。**設定 → プロフィール** からそこへリンクしています。

## 組織を作成する

1. サイドバーの上部にある組織の切り替えメニューを開き、**組織を作成** を選択します。まだ組織がない場合は、**フリート** や **ネットワーク** などのページに、**組織がまだありません** と **組織を作成** ボタンが表示されます。
2. **組織名**（2 〜 50 文字）を入力します。たとえば、会社名や「Survey Operations North」などです。必要に応じて **説明（任意）** を追加します。
3. **作成** を選択します。

![組織名と説明の欄がある「組織を作成」ダイアログ](https://docs.uavmatrix.com/img/screenshots/fleet-manager/onboarding--create-organization.webp)

*「組織を作成」ダイアログ。Nordic Aerial Survey AS のような会社名を入力した状態。*

あなたは、その組織の **オーナー** になります。Fleet Manager は、裏側で組織用のプライベート VPN ネットワークも作成します。このネットワークは、[VPN を有効にする](https://docs.uavmatrix.com/ja/fleet-manager/network/) まで無効のままです。

> **1 ユーザーが所有できる組織は 1 つです**
>
> 各ユーザーが作成（所有）できる組織は 1 つです。2 つ目を作成しようとすると、Fleet Manager は **すでに組織を所有しています** と応答します。ただし、ほかの任意の数の組織では、顧客やパートナーの組織などで管理者または閲覧者として参加できます。

## 組織を切り替える

複数の組織に所属している場合は、サイドバーの上部にある切り替えメニューに、**組織** の下で一覧が表示されます。選んだ組織によって、**フリート**、**フリート地図**、**ミッション**、**ネットワーク**、ダッシュボードの表示内容が決まります。Fleet Manager は、この選択をブラウザに記憶します。

![2 つの組織が並んだ、開いたサイドバーの組織の切り替えメニュー](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard--organization-switcher.webp)

*組織の切り替えメニューを開いたところ。「Nordwind Aerial Services」と「Nordwind R&D Sandbox」が表示されています。*

## 組織の名前変更または削除

**設定 → 組織** に移動します。このタブには、あなたがオーナーまたは管理者である組織が一覧表示されます。

- **名前の変更、または説明の変更：** オーナーまたは管理者。**名前** または **説明** を編集し、**変更を保存** を選択します。
- **削除：** オーナーのみ。**組織を削除** を選択して確定します。これにより、すべてのドローン、そのテレメトリ履歴、ミッション、ストリームバインディング、チームのメンバーシップが削除されます。元に戻すことはできません。

![名前、説明、組織を削除ボタンがある、設定の「組織」タブ](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--organizations.webp)

*オーナー向けの「設定 → 組織」タブ。「変更を保存」と「組織を削除」を表示。*

> **組織を削除する前に、ドローンのペアリングを解除する**
>
> 組織を削除しても、ドローンには通知されません。ドローンは、各ドローンの UAVcast-Pro で **Fleet から切断** を選択するまで、再接続を試み続けます。先に各ドローンの UAV ページからドローンを削除してください（[ドローンの削除または移行](https://docs.uavmatrix.com/ja/fleet-manager/fleet/remove-or-transfer/) を参照）。そうすれば、Fleet Manager がペアリングを解除します。

組織を別の人に譲る場合は、代わりに[オーナーシップを移譲](https://docs.uavmatrix.com/ja/fleet-manager/team/#transfer-ownership) してください。

## 次のステップ

- [最初のドローンを追加する](https://docs.uavmatrix.com/ja/fleet-manager/pair-uav/)
- [チームを招待する](https://docs.uavmatrix.com/ja/fleet-manager/team/)

Source: https://docs.uavmatrix.com/ja/fleet-manager/set-up-organization/

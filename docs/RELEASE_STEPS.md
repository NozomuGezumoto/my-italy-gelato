# このプロジェクトで必要だった手順（App Store まで）

## 前提

- **Apple Developer Program** に登録済み（有料）
- **Expo アカウント** がある（[expo.dev](https://expo.dev)）
- Node で `npm install` 済み

---

## 1. EAS の設定

- プロジェクトに **eas.json** を用意（build / submit の profile）
- **app.json** の iOS 設定：
  - `ios.bundleIdentifier`: `com.myitalygelato.app`
  - `ios.infoPlist`: カメラ・フォトの利用説明文（expo-image-picker 用）、`ITSAppUsesNonExemptEncryption: false`（審査用）

## 2. プロジェクトを EAS に紐づける

```bash
eas init
```

- 「Create a project?」→ **yes**
- 作成された **Project ID** が app.json の `extra.eas.projectId` に書き込まれる

## 3. Apple Developer で App ID（バンドルID）を登録

1. [Apple Developer](https://developer.apple.com/account) にログイン
2. **Certificates, Identifiers & Profiles** → **Identifiers**
3. **+** → **App IDs** → **App** を選択
4. **Description**: 例）My Italy Gelato  
   **Bundle ID**: **Explicit** → `com.myitalygelato.app`
5. **Register**

※ 既に同じ Bundle ID が一覧にあれば新規作成しない（重複しない）

## 4. App Store Connect でアプリを作成

1. [App Store Connect](https://appstoreconnect.apple.com/) にログイン
2. **マイ App** → **+** → **新規 App**
3. プラットフォーム **iOS**、名前・主言語・**Bundle ID**（上で登録した `com.myitalygelato.app` を選択）、**SKU**（例: `my-italy-gelato`）を入力して作成
4. 作成したアプリの **App 情報** → **一般** の **Apple ID**（数字だけ）をコピー

## 5. eas.json に ascAppId を書く

```json
"submit": {
  "production": {
    "ios": { "ascAppId": "ここにコピーした数字" }
  }
}
```

※ 空の `"ascAppId": ""` は EAS がエラーにするので、未設定のときは `"ios": {}` にしておき、設定時に数字を入れる

## 6. アセット画像を用意する

**app.json** で参照している以下が実ファイルとして存在すること：

- `./assets/images/icon.png`
- `./assets/images/splash-icon.png`
- `./assets/images/favicon.png`（Web 用）

ないと **prebuild** で `ENOENT` になりビルド失敗する。  
プレースホルダーでも可（後から差し替え可能）。

## 7. ビルド

```bash
eas build --platform ios --profile production
```

- 初回は **Apple ID** でログインを求められたら従う（証明書は EAS が自動作成）
- ビルドは 10〜20 分程度かかることが多い

## 8. 提出（TestFlight / App Store）

ビルドが成功したら：

```bash
eas submit --platform ios --latest --profile production
```

（または `npm run submit:ios`）

- **--auto-submit** でビルドと提出をまとめる場合は  
  `eas build --platform ios --profile production --auto-submit`

## 9. App Store Connect 側の作業

- 提出したビルドが「処理中」→「準備完了」になるまで待つ
- **App Store** タブでバージョン情報・スクリーンショット・説明などを入力
- **審査に提出**

---

## このプロジェクトでやらなかったこと

- **Ruby / Fastlane** は使わない（アプリは Node のみ）
- **appVersionSource** は現在の EAS CLI では未対応のため指定しない
- **expo-build-properties** は未導入（prebuild 失敗の原因はアセット不足だったため）

---

## よく使うコマンド

| 目的           | コマンド |
|----------------|----------|
| ビルドのみ     | `eas build --platform ios --profile production` |
| 提出のみ       | `eas submit --platform ios --latest --profile production` または `npm run submit:ios` |
| ビルド＋提出   | `eas build --platform ios --profile production --auto-submit` |
| ローカルで prebuild 確認 | `npx expo prebuild --no-install --platform ios` |

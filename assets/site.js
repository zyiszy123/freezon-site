(() => {
  const supported = ["zh-Hans", "zh-Hant", "en", "ja", "ko", "es-419", "pt-BR", "de", "fr", "it"];
  const aliases = { de: "de", fr: "fr", it: "it", "zh-cn": "zh-Hans", "zh-sg": "zh-Hans", "zh-hans": "zh-Hans", "zh-tw": "zh-Hant", "zh-hk": "zh-Hant", "zh-hant": "zh-Hant", en: "en", ja: "ja", ko: "ko", es: "es-419", "es-419": "es-419", pt: "pt-BR", "pt-br": "pt-BR" };
  const locales = { de: "de_DE", fr: "fr_FR", it: "it_IT", "zh-Hans": "zh_CN", "zh-Hant": "zh_TW", en: "en_US", ja: "ja_JP", ko: "ko_KR", "es-419": "es_MX", "pt-BR": "pt_BR" };
  const pagePaths = {
    home: "/",
    "home-banner": "/freezon-banner/",
    support: "/support/freezon/",
    privacy: "/privacy/freezon/",
    "support-banner": "/support/freezon-banner/",
    "privacy-banner": "/privacy/freezon-banner/",
    "home-live": "/freezon-live/",
    "support-live": "/support/freezon-live/",
    "privacy-live": "/privacy/freezon-live/"
  };
  const englishProductRoutes = { "/": "/en/", "/freezon-banner/": "/en/freezon-banner/", "/freezon-live/": "/en/freezon-live/" };
  const vaultProductRoutes = { en: "/en/", de: "/de/", fr: "/fr/", it: "/it/" };
  const imageAlts = { "zh-Hans": "Freezon / 定格 App 图标", "zh-Hant": "Freezon / 定格 App 圖示", en: "Freezon app icon", ja: "FreezonのAppアイコン", ko: "Freezon 앱 아이콘", "es-419": "Ícono de Freezon", "pt-BR": "Ícone do Freezon" };
  const liveImageAlts = { "zh-Hans": "定格实况 / Freezon Live App 图标", "zh-Hant": "定格實況 / Freezon Live App 圖示", en: "Freezon Live app icon", ja: "Freezon Live アプリアイコン", ko: "Freezon Live 앱 아이콘", "es-419": "Ícono de Freezon Live", "pt-BR": "Ícone do Freezon Live", de: "Freezon Live App-Symbol", fr: "Icône de Freezon Live", it: "Icona di Freezon Live" };
  const bannerImageAlts = { "zh-Hans": "定格手持弹幕 App 图标", "zh-Hant": "定格手持彈幕 App 圖示", en: "Handheld Banner app icon", ja: "定格手持弹幕 App アイコン", ko: "Freezon Banner 앱 아이콘" };
  const pageContent = {
    home: {
      de: ["Freezon: Privater Fototresor für iPhone und iPad","Bewahre Fotos und Videos auf iPhone, iPhone Duo und iPad verschlüsselt auf. Zwei Alben mit eigenen Passwörtern, lokale Verschlüsselung und verschlüsselte Backups.","Zwei getrennte Alben, Verschlüsselung auf deinem Gerät und verschlüsselte Backups. Ohne Konto und Werbung."],
      fr: ["Freezon : coffre photo privé pour iPhone et iPad","Gardez vos photos et vidéos chiffrées sur iPhone, iPhone Duo et iPad. Deux albums avec leurs propres mots de passe, chiffrement local et sauvegardes chiffrées.","Deux albums séparés, chiffrement sur votre appareil et sauvegardes chiffrées. Sans compte ni publicité."],
      it: ["Freezon: cassaforte per foto private su iPhone e iPad","Conserva foto e video crittografati su iPhone, iPhone Duo e iPad. Due album con password indipendenti, crittografia locale e backup crittografati.","Due album separati, crittografia sul dispositivo e backup crittografati. Senza account né pubblicità."],

      "ko": ["Freezon - iPhone, iPhone Duo, iPad용 암호화 사진 앨범","Freezon은 iPhone과 iPad에서 사진과 비디오를 암호화하며 iPhone Duo의 접힌 화면과 펼친 화면도 지원합니다. 앨범별 비밀번호와 암호화 백업 및 복원을 제공하며 계정 가입은 필요 없습니다.","iPhone, iPhone Duo, iPad에서 두 앨범을 별도의 비밀번호로 보호하세요. 기기 내 암호화와 백업 및 복원, 광고와 계정 가입 없이."],
      "es-419": ["Freezon - Álbumes cifrados para iPhone, iPhone Duo y iPad","Freezon cifra fotos y videos en iPhone y iPad, con soporte para iPhone Duo abierto o cerrado. Contraseñas separadas por álbum, respaldo cifrado y restauración. Sin crear una cuenta.","Para iPhone, iPhone Duo y iPad. Contraseñas separadas, cifrado en el dispositivo, respaldo y restauración. Sin cuenta ni anuncios."],
      "pt-BR": ["Freezon - Álbuns criptografados para iPhone, iPhone Duo e iPad","O Freezon criptografa fotos e vídeos no iPhone e iPad, com suporte ao iPhone Duo aberto ou fechado. Senhas separadas por álbum, backup criptografado e restauração. Sem criar conta.","Para iPhone, iPhone Duo e iPad. Senhas separadas, criptografia no dispositivo, backup e restauração. Sem conta nem anúncios."],
      "zh-Hans": ["定格 - iPhone、iPhone Duo 与 iPad 本机加密相册", "定格适用于 iPhone 和 iPad，现已适配 iPhone Duo 折叠屏。日常相册与私密相册分别使用独立密码，照片和视频在本机加密保存，支持加密备份与恢复，无需注册账号。", "支持 iPhone、iPhone Duo 和 iPad。两个独立相册，本机加密，支持加密备份与恢复。无需注册账号，没有广告。"],
      "zh-Hant": ["定格 - iPhone、iPhone Duo 與 iPad 本機加密相簿", "定格適用於 iPhone 和 iPad，現已適配 iPhone Duo 摺疊螢幕。日常相簿與私密相簿分別使用獨立密碼，照片與影片在本機加密儲存，支援加密備份與復原，無須註冊帳號。", "支援 iPhone、iPhone Duo 和 iPad。兩個獨立相簿，本機加密，支援加密備份與復原。無須註冊帳號，沒有廣告。"],
      en: ["Freezon - Encrypted photo albums for iPhone, iPhone Duo and iPad", "Freezon encrypts photos and videos on iPhone and iPad, now with iPhone Duo foldable support. Separate album passwords, encrypted backup and restore. No account required.", "For iPhone, iPhone Duo and iPad. Separate album passwords, on-device encryption, and encrypted backup and restore. No account or ads."],
      ja: ["Freezon - iPhone、iPhone Duo、iPadの端末内暗号化アルバム", "FreezonはiPhoneとiPadに加え、折りたたみ式のiPhone Duoにも対応。日常用とプライベートの専用パスワードで写真やビデオを端末内に暗号化保存。暗号化バックアップと復元に対応し、アカウント登録は不要です。", "iPhone、iPhone Duo、iPadに対応。独立したパスワード、端末内暗号化、暗号化バックアップと復元。アカウント登録も広告もありません。"]
    },
    "home-banner": {
      ko: ["Freezon Banner - 휴대폰을 현장 전광판으로", "iPhone과 iPad에서 큰 고정 문구와 스크롤 문구를 만드세요. 방향, 속도, 글꼴, 효과와 색상을 조절할 수 있으며 편집과 전체 화면 표시는 오프라인에서도 사용할 수 있습니다.", "큰 글자, 스크롤 문구, 네온 효과와 LED 도트로 iPhone이나 iPad를 현장 전광판으로 바꿔 보세요.", "Freezon Banner 홍보 이미지: 사람들이 iPhone과 iPad 전광판을 들고 있는 모습"],
      "zh-Hans": ["定格手持弹幕 - 把手机变成现场灯牌", "在 iPhone 与 iPad 上制作静态大字和滚动字幕。自由调整方向、速度、字体、效果与颜色，编辑和全屏展示无需联网。", "静态大字、滚动字幕、霓虹文字和复古点阵，把 iPhone 或 iPad 变成现场灯牌。", "定格手持弹幕宣传图：人物手持 iPhone 和 iPad 灯牌"],
      "zh-Hant": ["定格手持彈幕 - 把手機變成現場燈牌", "在 iPhone 與 iPad 上製作靜態大字和捲動字幕。自由調整方向、速度、字型、效果與顏色，編輯和全螢幕展示無需連線。", "靜態大字、捲動字幕、霓虹文字和復古點陣，把 iPhone 或 iPad 變成現場燈牌。", "定格手持彈幕宣傳圖：人物手持 iPhone 和 iPad 燈牌"],
      en: ["Freezon Banner - Turn your screen into a live banner", "Create big static text and scrolling messages on iPhone and iPad. Adjust direction, speed, fonts, effects, and colors, with offline editing and full-screen display.", "Big text, scrolling messages, neon effects, and an LED matrix turn your iPhone or iPad into a banner for live events.", "Freezon Banner campaign artwork with characters holding iPhone and iPad banners"],
      ja: ["Freezon Banner - スマホを会場のバナーに", "iPhoneとiPadで大きな文字やスクロール表示を作成。方向、速度、フォント、効果、色を調整し、編集と全画面表示はオフラインで使えます。", "大きな文字、スクロール、ネオン効果、LEDドットで、iPhoneやiPadを会場のバナーに。", "Freezon Bannerのキャンペーンアート：人物がiPhoneとiPadのバナーを持つ様子"]
    },
    support: {
      de: ["Support - Freezon","Antworten zu Geräten, Passwörtern, Import, verschlüsselten Backups und Wiederherstellung.","Antworten zu Geräten, Passwörtern, Import, verschlüsselten Backups und Wiederherstellung."],
      fr: ["Assistance - Freezon","Retrouvez les réponses sur les appareils, les mots de passe, l’importation et les sauvegardes chiffrées.","Retrouvez les réponses sur les appareils, les mots de passe, l’importation et les sauvegardes chiffrées."],
      it: ["Assistenza - Freezon","Risposte su dispositivi, password, importazione, backup crittografati e ripristino.","Risposte su dispositivi, password, importazione, backup crittografati e ripristino."],
      "ko": ["지원 - Freezon","Freezon의 지원 기기, 비밀번호, 복구 코드, 가져오기, 백업과 복원에 관한 도움말입니다.","Freezon의 비밀번호, 백업, 복원, 가져오기 및 진단 정보에 관한 도움말입니다."],
      "es-419": ["Soporte - Freezon","Ayuda de Freezon sobre dispositivos, contraseñas, códigos de recuperación, importación, respaldos y diagnóstico.","Consulta cómo importar, respaldar y recuperar tus fotos, o cómo enviar un diagnóstico a soporte."],
      "pt-BR": ["Suporte - Freezon","Ajuda do Freezon sobre dispositivos, senhas, códigos de recuperação, importação, backup e diagnóstico.","Saiba como importar, fazer backup e recuperar suas fotos, ou enviar um diagnóstico ao suporte."],
      "zh-Hans": ["支持 - Freezon / 定格", "Freezon / 定格的密码、安全恢复码、备份、导入和诊断支持信息。", "获取 Freezon / 定格的密码、备份、恢复、导入和诊断帮助。"],
      "zh-Hant": ["支援 - Freezon / 定格", "Freezon / 定格的密碼、安全復原碼、備份、匯入與診斷支援資訊。", "取得 Freezon / 定格的密碼、備份、復原、匯入與診斷協助。"],
      en: ["Support - Freezon", "Support information for Freezon passwords, Recovery Codes, backups, importing, and diagnostics.", "Get help with Freezon passwords, backups, restore, importing, and diagnostics."],
      ja: ["サポート - Freezon", "Freezonのパスワード、リカバリーコード、バックアップ、読み込み、診断情報に関するサポート。", "Freezonのパスワード、バックアップ、復元、読み込み、診断情報についてご案内します。"]
    },
    privacy: {
      de: ["Datenschutzerklärung - Freezon","Diese Erklärung gilt für Freezon auf iPhone und iPad. Sie beschreibt die Daten auf deinem Gerät, die Nutzung von Systemdiensten und welche Informationen beim Kontakt mit dem Support übertragen werden.","Freezon betreibt keinen Server für Albuminhalte. Fotos, Videos, Albumdatenbanken, Passwörter, Schlüssel und Backups werden nicht an den Entwickler übertragen."],
      fr: ["Politique de confidentialité - Freezon","Cette politique s’applique à Freezon sur iPhone et iPad. Elle décrit les données conservées sur l’appareil, les services système utilisés et les informations envoyées à l’assistance.","Freezon n’héberge pas le contenu de vos albums. Les photos, vidéos, bases de données d’albums, mots de passe, clés et sauvegardes ne sont pas envoyés au développeur."],
      it: ["Informativa sulla privacy - Freezon","Questa informativa riguarda Freezon su iPhone e iPad. Spiega quali dati restano sul dispositivo, quali servizi di sistema vengono usati e quali informazioni invii quando contatti l’assistenza.","Freezon non ospita su server il contenuto degli album. Foto, video, database degli album, password, chiavi e backup non vengono inviati allo sviluppatore."],
      "ko": ["개인정보 처리방침 - Freezon","Freezon 개인정보 처리방침. 기기에 보관되는 데이터와 사용자가 확인 후 전송하는 정보를 설명합니다.","Freezon의 기기 내 데이터, 선택적 진단 정보 및 지원 정보 처리 방법입니다."],
      "es-419": ["Política de privacidad - Freezon","Política de privacidad de Freezon: qué datos se guardan en tu dispositivo y qué información se envía solo cuando tú lo confirmas.","Cómo Freezon trata los datos locales, los diagnósticos opcionales y la información que envías a soporte."],
      "pt-BR": ["Política de privacidade - Freezon","Política de privacidade do Freezon: quais dados ficam no dispositivo e quais informações só são enviadas após sua confirmação.","Como o Freezon trata os dados locais, os diagnósticos opcionais e as informações que você envia ao suporte."],
      "zh-Hans": ["隐私政策 - Freezon / 定格", "Freezon / 定格隐私政策：了解哪些数据保存在设备上，以及哪些信息只会在你确认后发送。", "Freezon / 定格说明设备本地数据、可选诊断与支持信息的处理方式。"],
      "zh-Hant": ["隱私權政策 - Freezon / 定格", "Freezon / 定格隱私權政策：瞭解哪些資料保存在裝置上，以及哪些資訊只會在你確認後傳送。", "Freezon / 定格說明裝置本機資料、選用診斷與支援資訊的處理方式。"],
      en: ["Privacy Policy - Freezon", "Freezon Privacy Policy: learn what stays on your device and what is sent only after you confirm.", "Freezon explains how on-device data, optional diagnostics, and support information are handled."],
      ja: ["プライバシーポリシー - Freezon", "Freezonのプライバシーポリシーです。端末内に保存されるデータと、確認後にのみ送信される情報について説明します。", "Freezonにおける端末内データ、任意の診断情報、サポート情報の取り扱いについて説明します。"]
    },
    "support-banner": {
      ko: ["지원 - Freezon Banner", "Freezon Banner 지원: 시작하기, 전체 화면 표시, 최근 기록과 즐겨찾기, 지원 문의 안내입니다.", "Freezon Banner 편집, 전체 화면 표시와 사용 방법에 관한 도움말입니다."],
      "zh-Hans": ["支持 - 定格手持弹幕", "定格手持弹幕支持：开始使用、全屏展示、最近使用与收藏及联系支持信息。", "获取定格手持弹幕的使用指南、全屏展示与支持帮助。"],
      "zh-Hant": ["支援 - 定格手持彈幕", "定格手持彈幕支援：開始使用、全螢幕展示、最近使用與收藏及聯絡支援資訊。", "取得定格手持彈幕的使用指南、全螢幕展示與支援協助。"],
      en: ["Support - Handheld Banner", "Handheld Banner support: get started, full-screen display, recent items, favorites, and contact support.", "Get help with Handheld Banner editing, full-screen display, and support."],
      ja: ["サポート - 定格手持弹幕", "定格手持弹幕サポート：使い始める、全画面表示、最近使った項目とお気に入り、お問い合わせ。", "定格手持弹幕の利用ガイド、全画面表示、サポート情報についてご案内します。"]
    },
    "privacy-banner": {
      ko: ["개인정보 처리방침 - Freezon Banner", "Freezon Banner 개인정보 처리방침: 기기에 저장되는 데이터와 자동으로 수집하지 않는 정보에 대해 설명합니다.", "Freezon Banner의 기기 내 데이터, 삭제 및 지원 정보 처리 방법입니다."],
      "zh-Hans": ["隐私政策 - 定格手持弹幕", "定格手持弹幕隐私政策：了解哪些数据保存在设备上，以及我们不自动收集数据的原则。", "定格手持弹幕说明设备本机数据、删除与支持信息的处理方式。"],
      "zh-Hant": ["隱私權政策 - 定格手持彈幕", "定格手持彈幕隱私權政策：瞭解哪些資料儲存在裝置上，以及我們不自動收集資料的原則。", "定格手持彈幕說明裝置本機資料、刪除與支援資訊的處理方式。"],
      en: ["Privacy Policy - Handheld Banner", "Handheld Banner Privacy Policy: learn what stays on your device and our no-automatic-collection commitment.", "Handheld Banner explains on-device data handling, deletion, and support contact."],
      ja: ["プライバシーポリシー - 定格手持弹幕", "定格手持弹幕プライバシーポリシー：端末内に保存されるデータと、自動収集を行わない方針について説明します。", "定格手持弹幕における端末内データ、削除、サポートに関する取り扱いについて説明します。"]
    }
  };
  const liveMeta = {
    "zh-Hans": ["定格实况 / Freezon Live - 把视频和照片做成 Live Photo", "在 iPhone 和 iPad 上把视频、GIF、照片和已有实况做成新的 Live Photo，并支持动态拼图与多种导出。", "把视频和照片做成会动的 Live Photo。"],
    "zh-Hant": ["定格實況 / Freezon Live - 把影片和照片做成 Live Photo", "在 iPhone 和 iPad 上把影片、GIF、照片和已有實況做成新的 Live Photo，並支援動態拼圖與多種輸出。", "把影片和照片做成會動的 Live Photo。"],
    en: ["Freezon Live - Make Live Photos from video and photos", "Turn videos, GIFs, photos, and existing Live Photos into new works on iPhone and iPad, with moving collages and flexible exports.", "Make the moment move again."],
    ja: ["Freezon Live - 写真と動画をLive Photoに", "iPhoneとiPadで動画、GIF、写真、既存のLive Photoから新しい作品を作り、動くコラージュや複数の形式で書き出せます。", "瞬間をもう一度動かす。"],
    ko: ["Freezon Live - 사진과 동영상을 Live Photo로", "iPhone과 iPad에서 동영상, GIF, 사진과 기존 Live Photo로 새로운 작품을 만들고 동적 콜라주와 다양한 형식으로 내보냅니다.", "순간을 다시 움직이게."]
  };
  const liveFallback = {
    "support-live": {
      "zh-Hans": ["支持 - 定格实况", "定格实况支持：导入照片、视频和 GIF，制作动态拼图，导出 Live Photo、GIF、MP4 或静音副本。", "获取定格实况的制作、导出和联系支持帮助。"],
      "zh-Hant": ["支援 - 定格實況", "定格實況支援：匯入照片、影片和 GIF，製作動態拼圖，輸出 Live Photo、GIF、MP4 或靜音副本。", "取得定格實況的製作、輸出和聯絡支援協助。"],
      en: ["Support - Freezon Live", "Support for importing media, creating moving collages, and exporting Live Photo, GIF, MP4, or silent copies.", "Get help with Freezon Live creation and exports."]
    },
    "privacy-live": {
      "zh-Hans": ["隐私政策 - 定格实况", "定格实况隐私政策：了解用于创作的媒体如何在设备上处理，以及你主动联系支持时发送的信息。", "定格实况说明本机创作数据、支持信息和静态网站的处理方式。"],
      "zh-Hant": ["隱私權政策 - 定格實況", "定格實況隱私權政策：瞭解用於創作的媒體如何在裝置上處理，以及你主動聯絡支援時傳送的資訊。", "定格實況說明本機創作資料、支援資訊和靜態網站的處理方式。"],
      en: ["Privacy Policy - Freezon Live", "Freezon Live Privacy Policy: how creation media is handled on your device and what you choose to send when contacting support.", "Freezon Live explains on-device creation data, support information, and this static website."]
    }
  };
  pageContent["home-live"] = Object.fromEntries(supported.map(lang => [lang, liveMeta[lang] || liveMeta.en]));
  pageContent["support-live"] = Object.fromEntries(supported.map(lang => [lang, liveFallback["support-live"][lang] || liveFallback["support-live"].en]));
  pageContent["privacy-live"] = Object.fromEntries(supported.map(lang => [lang, liveFallback["privacy-live"][lang] || liveFallback["privacy-live"].en]));
  const interfaceLabels = {
    de: {"primary":"Hauptnavigation","mobile":"Mobile Navigation","language":"Sprache auswählen","open":"Menü öffnen","close":"Menü schließen","previous":"Vorheriges Bild","next":"Nächstes Bild","carousel":"App-Ansichten","pause":"Automatische Wiedergabe pausieren","play":"Automatische Wiedergabe fortsetzen","docs":["Support","Datenschutz"]},
    fr: {"primary":"Navigation principale","mobile":"Navigation mobile","language":"Choisir la langue","open":"Ouvrir le menu","close":"Fermer le menu","previous":"Image précédente","next":"Image suivante","carousel":"Écrans de l’app","pause":"Suspendre le défilement automatique","play":"Reprendre le défilement automatique","docs":["Assistance","Confidentialité"]},
    it: {"primary":"Navigazione principale","mobile":"Menu mobile","language":"Scegli la lingua","open":"Apri il menu","close":"Chiudi il menu","previous":"Immagine precedente","next":"Immagine successiva","carousel":"Schermate dell’app","pause":"Pausa scorrimento automatico","play":"Riprendi scorrimento automatico","docs":["Assistenza","Privacy"]},

    "ko": {"primary":"주 메뉴","mobile":"모바일 메뉴","language":"언어","open":"메뉴 열기","close":"메뉴 닫기","previous":"이전 화면","next":"다음 화면","carousel":"앱 화면","pause":"자동 재생 일시 정지","play":"자동 재생 계속","docs":["지원","개인정보 처리방침"]},
    "es-419": {"primary":"Navegación principal","mobile":"Menú móvil","language":"Idioma","open":"Abrir menú","close":"Cerrar menú","previous":"Pantalla anterior","next":"Pantalla siguiente","carousel":"Pantallas de la app","pause":"Pausar reproducción automática","play":"Reanudar reproducción automática","docs":["Soporte","Privacidad"]},
    "pt-BR": {"primary":"Navegação principal","mobile":"Menu móvel","language":"Idioma","open":"Abrir menu","close":"Fechar menu","previous":"Tela anterior","next":"Próxima tela","carousel":"Telas do app","pause":"Pausar reprodução automática","play":"Retomar reprodução automática","docs":["Suporte","Privacidade"]},
    "zh-Hans": { primary: "主导航", mobile: "移动导航", language: "语言选择", open: "打开导航", close: "关闭导航", previous: "上一张", next: "下一张", carousel: "产品界面轮播", pause: "暂停自动播放", play: "继续自动播放", docs: ["支持", "隐私政策"] },
    "zh-Hant": { primary: "主要導覽", mobile: "行動版導覽", language: "語言選擇", open: "開啟導覽", close: "關閉導覽", previous: "上一張", next: "下一張", carousel: "產品介面輪播", pause: "暫停自動播放", play: "繼續自動播放", docs: ["支援", "隱私權政策"] },
    en: { primary: "Primary navigation", mobile: "Mobile navigation", language: "Language selector", open: "Open navigation", close: "Close navigation", previous: "Previous screen", next: "Next screen", carousel: "Product screen carousel", pause: "Pause autoplay", play: "Resume autoplay", docs: ["Support", "Privacy"] },
    ja: { primary: "メインナビゲーション", mobile: "モバイルナビゲーション", language: "言語選択", open: "ナビゲーションを開く", close: "ナビゲーションを閉じる", previous: "前の画面", next: "次の画面", carousel: "製品画面カルーセル", pause: "自動再生を一時停止", play: "自動再生を再開", docs: ["サポート", "プライバシー"] }
  };

  const normalizeLanguage = (value) => {
    if (!value) return null;
    if (supported.includes(value)) return value;
    const lower = value.toLowerCase();
    return aliases[lower] || aliases[lower.split("-")[0]] || null;
  };

  const initialLanguage = () => {
    if (document.documentElement.dataset.fixedLanguage) return document.documentElement.lang;
    const query = normalizeLanguage(new URLSearchParams(window.location.search).get("lang"));
    // Product URLs without a language parameter have a stable default.
    if (isProductHome()) return query || "zh-Hans";
    let saved = null;
    try { saved = normalizeLanguage(window.localStorage.getItem("freezon-language")); } catch (error) {}
    return query || saved || normalizeLanguage(navigator.languages?.[0] || navigator.language) || "zh-Hans";
  };

  const pageName = () => {
    if (document.body.classList.contains("home-page")) return "home";
    if (document.body.classList.contains("banner-home-page")) return "home-banner";
    if (document.body.classList.contains("live-home-page")) return "home-live";
    const isLive = window.location.pathname.includes("freezon-live") || document.body.dataset.product === "freezon-live";
    const isBanner = window.location.pathname.includes("freezon-banner") || document.body.dataset.product === "freezon-banner";
    if (window.location.pathname.includes("privacy")) return isLive ? "privacy-live" : isBanner ? "privacy-banner" : "privacy";
    return isLive ? "support-live" : isBanner ? "support-banner" : "support";
  };
  const isProductHome = () => ["home", "home-banner", "home-live"].includes(pageName());

  const updateMetadata = (lang) => {
    if (document.documentElement.dataset.fixedLanguage) return;
    const key = pageName();
    const content = pageContent[key]?.[lang];
    if (!content) return;
    document.title = content[0];
    document.querySelector('meta[name="description"]')?.setAttribute("content", content[1]);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", content[0]);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", content[2]);
    document.querySelector('meta[property="og:locale"]')?.setAttribute("content", locales[lang]);
    const alts = key.includes("-live") ? liveImageAlts : key.endsWith("-banner") ? bannerImageAlts : imageAlts;
    document.querySelector('meta[property="og:image:alt"]')?.setAttribute("content", content[3] || alts[lang] || "Freezon");
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", content[0]);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", content[2]);
    const canonicalURL = `https://freezonapp.com${pagePaths[key]}${isProductHome() && lang === "zh-Hans" ? "" : `?lang=${lang}`}`;
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonicalURL);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", canonicalURL);
    if (key === "home" || key === "home-live") {
      const schemaElement = document.querySelector('script[type="application/ld+json"]');
      if (schemaElement) {
        const schema = JSON.parse(schemaElement.textContent);
        schema.name = key === "home-live" ? "Freezon Live" : lang.startsWith("zh") ? "定格" : "Freezon";
        schema.description = content[1];
        schemaElement.textContent = JSON.stringify(schema);
      }
    }
    if (key === "home-banner") {
      const shareImage = `https://freezonapp.com/assets/banner/${lang}/ipad/01-banner.webp`;
      document.querySelector('meta[property="og:image"]')?.setAttribute("content", shareImage);
      document.querySelector('meta[name="twitter:image"]')?.setAttribute("content", shareImage);
    }
  };

  const updateInterfaceLabels = (lang) => {
    const labels = interfaceLabels[lang] || interfaceLabels.en;
    document.querySelectorAll("[data-language-select]").forEach(select => { select.value = lang; select.setAttribute("aria-label", labels.language); });
    document.querySelector(".desktop-nav, .primary-nav")?.setAttribute("aria-label", labels.primary);
    document.querySelector(".mobile-menu")?.setAttribute("aria-label", labels.mobile);
    document.querySelectorAll(".language-switcher, .mobile-language-switcher").forEach((element) => element.setAttribute("aria-label", labels.language));
    const toggle = document.querySelector("[data-menu-toggle]");
    if (toggle) toggle.setAttribute("aria-label", toggle.getAttribute("aria-expanded") === "true" ? labels.close : labels.open);
    document.querySelectorAll(".primary-nav a").forEach((link, index) => { if (labels.docs[index]) link.textContent = labels.docs[index]; });
  };

  const setLanguage = (lang, persist = true) => {
    if (!supported.includes(lang)) return;
    if (!pageContent[pageName()]?.[lang]) lang = "en";
    const productHome = isProductHome();
    const fixedLanguage = document.documentElement.dataset.fixedLanguage;
    const location = new URL(window.location.href);
    const standaloneRoute = pageName() === "home" ? vaultProductRoutes[lang] : lang === "en" ? englishProductRoutes[pagePaths[pageName()]] : null;
    if (productHome && (standaloneRoute || fixedLanguage)) {
      const base = pagePaths[pageName()];
      const route = standaloneRoute || base;
      location.pathname = route;
      location.searchParams.delete("lang");
      if (!standaloneRoute && lang !== "zh-Hans") location.searchParams.set("lang", lang);
      if (!fixedLanguage || lang !== fixedLanguage) {
        if (persist) {
          try { window.localStorage.setItem("freezon-language", lang); } catch (error) {}
          window.location.assign(location);
        } else {
          window.location.replace(location);
        }
        return false;
      }
    }
    document.documentElement.lang = lang;
    if (persist) { try { window.localStorage.setItem("freezon-language", lang); } catch (error) {} }
    if (!fixedLanguage) {
      if (productHome && lang === "zh-Hans") location.searchParams.delete("lang");
      else location.searchParams.set("lang", lang);
      if (location.href !== window.location.href) window.history.replaceState(null, "", location);
    }
    document.querySelectorAll("[data-language-choice]").forEach((choice) => {
      choice.setAttribute("aria-current", choice.dataset.languageChoice === lang ? "true" : "false");
    });
    document.querySelectorAll("[data-language-panel]").forEach((panel) => {
      panel.classList.toggle("is-active", panel.dataset.languagePanel === lang);
    });
    document.querySelectorAll("[data-localized-link]").forEach((link) => {
      const raw = link.getAttribute("href");
      if (!raw || raw.startsWith("#")) return;
      try {
        const destination = new URL(raw, window.location.href);
        const productPath = destination.pathname.replace(/^\/(?:en|de|fr|it)\//, "/");
        const extraVaultLanguage = ["de", "fr", "it"].includes(lang);
        if (productPath === "/") {
          destination.pathname = vaultProductRoutes[lang] || "/";
          if (vaultProductRoutes[lang] || lang === "zh-Hans") destination.searchParams.delete("lang");
          else destination.searchParams.set("lang", lang);
        } else if (productPath === "/freezon-banner/") {
          const targetLanguage = extraVaultLanguage ? "en" : lang;
          destination.pathname = targetLanguage === "en" ? "/en/freezon-banner/" : productPath;
          if (targetLanguage === "en" || targetLanguage === "zh-Hans") destination.searchParams.delete("lang");
          else destination.searchParams.set("lang", targetLanguage);
        } else if (productPath === "/freezon-live/") {
          destination.pathname = lang === "en" ? "/en/freezon-live/" : productPath;
          if (lang === "en" || lang === "zh-Hans") destination.searchParams.delete("lang");
          else destination.searchParams.set("lang", lang);
        } else {
          const isBannerDocument = [pagePaths["support-banner"], pagePaths["privacy-banner"]].includes(productPath);
          destination.searchParams.set("lang", extraVaultLanguage && isBannerDocument ? "en" : lang);
        }
        link.setAttribute("href", `${destination.pathname}${destination.search}${destination.hash}`);
      } catch (error) {}
    });
    const menuLabels = {
      de: ["Zwei Alben","Funktionen","Banner","Datenschutz","Support"],
      fr: ["Deux albums","Fonctionnalités","Banner","Confidentialité","Assistance"],
      it: ["Due album","Funzionalità","Banner","Privacy","Assistenza"],

      "ko": ["두 앨범","주요 기능","배너","개인정보","지원"],
      "es-419": ["Dos álbumes","Funciones","Banner","Privacidad","Soporte"],
      "pt-BR": ["Dois álbuns","Recursos","Banner","Privacidade","Suporte"],
      "zh-Hans": ["双层相册", "核心功能", "手持弹幕", "隐私", "支持"],
      "zh-Hant": ["雙層相簿", "核心功能", "手持彈幕", "隱私", "支援"],
      en: ["Two albums", "Core features", "Banner", "Privacy", "Support"],
      ja: ["2つのアルバム", "主な機能", "手持ち灯牌", "プライバシー", "サポート"]
    };
    if (pageName() === "home") {
      document.querySelectorAll("#mobile-menu > a").forEach((link, index) => { if (menuLabels[lang]?.[index]) link.textContent = menuLabels[lang][index]; });
      const guideLabels = { de: "Anleitungen", fr: "Guides", it: "Guide", en: "Guides", "zh-Hans": "使用指南", "zh-Hant": "使用指南", ja: "ガイド", ko: "가이드", "es-419": "Guías", "pt-BR": "Guias" };
      document.querySelectorAll('a[href="./guides/"], [data-guide-link]').forEach(link => {
        link.dataset.guideLink = "";
        link.href = lang === "en" ? "/guides/photo-vault/" : `/guides/${lang}/photo-vault/`;
        link.lang = lang;
        link.hreflang = lang;
        link.textContent = guideLabels[lang];
      });
    }
    const footerLabels = { de: ["Support","Datenschutzerklärung"], fr: ["Assistance","Politique de confidentialité"], it: ["Assistenza","Informativa sulla privacy"], "ko": ["지원","개인정보 처리방침"], "es-419": ["Soporte","Política de privacidad"], "pt-BR": ["Suporte","Política de privacidade"], "zh-Hans": ["支持", "隐私政策"], "zh-Hant": ["支援", "隱私權政策"], en: ["Support", "Privacy policy"], ja: ["サポート", "プライバシー"] };
    document.querySelectorAll(".footer-links a").forEach((link, index) => { if (footerLabels[lang]?.[index]) link.textContent = footerLabels[lang][index]; });
    updateMetadata(lang);
    updateInterfaceLabels(lang);
    if (window.lucide) window.lucide.createIcons();
    document.dispatchEvent(new CustomEvent("freezon:languagechange", { detail: { lang } }));
  };

  window.showToast = (message, duration = 3000) => {
    const toast = document.getElementById("toast-notification");
    const text = document.getElementById("toast-message");
    if (!toast || !text) return;
    text.textContent = message;
    toast.classList.add("show");
    clearTimeout(window._freezonToast);
    window._freezonToast = setTimeout(() => toast.classList.remove("show"), duration);
  };

  window.copyEmail = (email = "freezonapp@163.com") => {
    const fallback = () => { window.location.href = `mailto:${email}`; };
    if (!navigator.clipboard?.writeText) return fallback();
    navigator.clipboard.writeText(email).then(() => {
      const messages = { de: "Support-E-Mail kopiert", fr: "Adresse d’assistance copiée", it: "Indirizzo email di assistenza copiato", "zh-Hans": "支持邮箱已复制到剪贴板", "zh-Hant": "支援信箱已複製至剪貼簿", en: "Support email copied", ja: "サポートメールをコピーしました", ko: "지원 이메일 주소를 복사했습니다", "es-419": "Correo de soporte copiado", "pt-BR": "E-mail de suporte copiado" };
      window.showToast(messages[document.documentElement.lang] || messages["zh-Hans"]);
    }).catch(fallback);
  };

  window.toggleAccordion = (button) => {
    const item = button?.closest(".accordion-item");
    if (!item) return;
    item.classList.toggle("is-open");
    button.setAttribute("aria-expanded", item.classList.contains("is-open") ? "true" : "false");
  };

  const setMenuState = (open, focusTarget = false) => {
    const menu = document.getElementById("mobile-menu");
    const toggle = document.querySelector("[data-menu-toggle]");
    if (!menu || !toggle) return;
    menu.hidden = !open;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    updateInterfaceLabels(document.documentElement.lang);
    if (open && focusTarget) menu.querySelector("a")?.focus();
    if (!open && focusTarget) toggle.focus();
  };

  const initAmbientCanvas = () => {
    const canvas = document.getElementById("ambient-canvas");
    if (!canvas) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = 1;
    let height = 1;
    let particles = [];
    const pointer = { x: -10000, y: -10000, active: false };

    const colors = [
      "rgba(255, 255, 255, 0.20)",
      "rgba(155, 200, 209, 0.18)",
      "rgba(255, 255, 255, 0.11)",
      "rgba(155, 200, 209, 0.08)"
    ];

    const getCount = () => {
      const isCoarse = window.matchMedia?.("(pointer: coarse)")?.matches;
      const density = isCoarse ? 0.4 : 0.8;
      const base = Math.floor((width * height) / 9000 * density);
      return Math.min(Math.max(base, 40), isCoarse ? 60 : 130);
    };

    const createParticle = (i) => {
      const seed = i * 13.579;
      const rand = (s) => (Math.sin(s) * 10000) % 1;
      const r1 = Math.abs(rand(seed));
      const r2 = Math.abs(rand(seed + 1));
      return {
        x: r1 * width,
        y: r2 * height,
        vx: 0,
        vy: 0,
        seed: Math.abs(rand(seed + 2)) * 1000,
        color: colors[i % colors.length],
        size: 0.85 + Math.abs(rand(seed + 3)) * 0.35
      };
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(2, Math.max(1, window.devicePixelRatio || 1));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = Array.from({ length: getCount() }, (_, i) => createParticle(i));
    };

    window.addEventListener("pointermove", (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    }, { passive: true });

    window.addEventListener("blur", () => { pointer.active = false; pointer.x = -10000; pointer.y = -10000; });
    window.addEventListener("resize", resize, { passive: true });
    resize();

    let lastTime = performance.now();
    let isRunning = false;
    let animId = null;

    const loop = (now) => {
      if (!isRunning) return;
      const dt = Math.min(Math.max((now - lastTime) / 16, 0.5), 2.5);
      lastTime = now;

      ctx.save();
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0, 0, 0, 0.10)";
      ctx.fillRect(0, 0, width, height);
      ctx.restore();

      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      const influenceRadius = 240;
      const swirlStrength = 0.85;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const oldX = p.x;
        const oldY = p.y;

        const timeVal = now * 0.00035;
        const angle = (
          Math.sin(p.x * 0.0016 + timeVal + p.seed * 0.01) +
          Math.cos(p.y * 0.0016 - timeVal + p.seed * 0.01) +
          Math.sin((p.x + p.y) * 0.0010 + timeVal)
        ) * Math.PI;

        const accel = 0.06;
        p.vx = p.vx * 0.92 + Math.cos(angle) * accel;
        p.vy = p.vy * 0.92 + Math.sin(angle) * accel;

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          if (dist < influenceRadius) {
            const factor = (1 - dist / influenceRadius) * swirlStrength;
            p.vx += (-dy / dist) * factor;
            p.vy += (dx / dist) * factor;
          }
        }

        const newX = oldX + p.vx * dt;
        const newY = oldY + p.vy * dt;
        p.x = newX;
        p.y = newY;

        // Delicate fine stream line
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.size;
        ctx.beginPath();
        ctx.moveTo(oldX, oldY);
        ctx.lineTo(newX, newY);
        ctx.stroke();

        if (newX < -30 || newX > width + 30 || newY < -30 || newY > height + 30) {
          p.x = Math.random() * width;
          p.y = Math.random() * height;
          p.vx = 0;
          p.vy = 0;
        }
      }

      ctx.restore();
      animId = window.requestAnimationFrame(loop);
    };

    const syncAnimationState = () => {
      const shouldRun = !document.hidden && !reducedMotion.matches && !navigator.connection?.saveData;
      if (shouldRun === isRunning) return;
      isRunning = shouldRun;
      if (isRunning) {
        lastTime = performance.now();
        animId = window.requestAnimationFrame(loop);
      } else {
        window.cancelAnimationFrame(animId);
        animId = null;
        pointer.active = false;
        ctx.clearRect(0, 0, width, height);
      }
    };

    document.documentElement.addEventListener("pointerleave", () => { pointer.active = false; });
    document.addEventListener("visibilitychange", syncAnimationState);
    reducedMotion.addEventListener("change", syncAnimationState);
    navigator.connection?.addEventListener("change", syncAnimationState);
    syncAnimationState();
  };

  // Resolve the product locale before its gallery assigns image URLs.
  const productReady = isProductHome() ? setLanguage(initialLanguage(), false) : null;

  document.addEventListener("DOMContentLoaded", () => {
    if (productReady === false) return;
    if (!isProductHome()) setLanguage(initialLanguage(), false);
    initAmbientCanvas();
    document.querySelectorAll("[data-language-select]").forEach(select => select.addEventListener("change", () => {
      setLanguage(select.value);
      if (select.closest("#mobile-menu")) setMenuState(false);
    }));
    document.querySelectorAll("[data-language-choice]").forEach((choice) => {
      choice.addEventListener("click", () => {
        setLanguage(choice.dataset.languageChoice);
        if (choice.closest(".mobile-language-switcher")) setMenuState(false);
      });
    });
    document.querySelector("[data-menu-toggle]")?.addEventListener("click", () => {
      const menu = document.getElementById("mobile-menu");
      setMenuState(Boolean(menu?.hidden), true);
    });
    document.querySelectorAll("#mobile-menu > a").forEach((link) => link.addEventListener("click", () => setMenuState(false)));
    document.addEventListener("keydown", (event) => {
      const menu = document.getElementById("mobile-menu");
      if (event.key === "Escape" && menu && !menu.hidden) setMenuState(false, true);
    });
    if (window.lucide) window.lucide.createIcons();
  });
})();

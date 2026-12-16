(() => {
  const gallery = document.querySelector('[data-vault-gallery]');
  if (!gallery) return;
  const names = ["01_dual_vault", "02_pure_experience", "03_lossless_media", "04_icloud_backup", "05_photo_editing", "06_cross_vault_migration", "07_safe_cleanup", "08_encrypted_backup"];
  const copy = {
  "de": {
    "device": "Gerät",
    "topics": "Funktionen",
    "previous": "Vorheriges Bild",
    "next": "Nächstes Bild",
    "open": "Bild vergrößern",
    "close": "Vorschau schließen",
    "preview": "Bildvorschau",
    "titles": [
      "Zwei getrennte Alben",
      "Keine Werbeunterbrechungen",
      "Fotos und Videos in Originalqualität",
      "Verschlüsseltes iCloud-Backup",
      "Fotobearbeitung nach deinem Geschmack",
      "Fotos zwischen Alben verschieben",
      "Originale in Fotos verwalten",
      "Verschlüsselte Backups und Wiederherstellung"
    ],
    "labels": [
      "Zwei Alben",
      "Ohne Werbung",
      "Originalqualität",
      "iCloud-Backup",
      "Fotos bearbeiten",
      "Fotos verschieben",
      "Originale verwalten",
      "Backups"
    ],
    "descriptions": [
      "Alltagsalbum und privates Album haben eigene Passwörter, Schlüssel und Wiederherstellungscodes. Fotos und Videos werden auf deinem Gerät verschlüsselt.",
      "Ohne Konto, Werbung oder Tracking. Sieh dir deine Fotos an und organisiere sie, ohne dass Werbung dazwischenkommt.",
      "Für Fotos, Videos, Live Photos und GIFs. Freezon bewahrt die Originaldateien aus Fotos auf, ohne sie erneut zu komprimieren.",
      "Mit Freezon Pro speicherst du ein verschlüsseltes Backup in deinem persönlichen iCloud-Speicher. Stelle dein Album auf einem neuen Gerät mit dem zugehörigen Wiederherstellungscode wieder her.",
      "Schneide Fotos zu, drehe sie, probiere Filter aus oder füge Text und Sticker hinzu. Verpixele Bildbereiche oder decke sie mit einer einfarbigen Fläche ab. Änderungen kannst du rückgängig machen und wiederholen. Speichere danach eine Kopie, ersetze das Foto oder teile es.",
      "Verschiebe ausgewählte Fotos und Videos ins Alltagsalbum oder ins private Album. Bestätige die Auswahl und das Ziel mit beiden Album-Passwörtern. Deine Inhalte bleiben verschlüsselt.",
      "Behalte die Originale in Fotos oder entferne sie später. Freezon prüft die gespeicherten Kopien, bevor du das Löschen bestätigst. Entfernte Originale findest du zunächst unter Zuletzt gelöscht.",
      "Sichere jedes Album separat an einem Ort deiner Wahl in Dateien. Aktualisiere ein vorhandenes Backup oder setze ein unterbrochenes fort. Nach einem Gerätewechsel oder einer Neuinstallation stellst du das Album mit dem passenden Wiederherstellungscode wieder her."
    ],
    "pause": "Automatische Wiedergabe pausieren",
    "play": "Automatische Wiedergabe fortsetzen",
    "photoUI": "Fotos",
    "albumUI": "Alben"
  },
  "fr": {
    "device": "Appareil",
    "topics": "Fonctionnalités",
    "previous": "Image précédente",
    "next": "Image suivante",
    "open": "Agrandir l’image",
    "close": "Fermer l’aperçu",
    "preview": "Aperçu de l’image",
    "titles": [
      "Deux albums séparés",
      "Sans interruption publicitaire",
      "Gardez vos photos en qualité d’origine",
      "Sauvegarde chiffrée sur iCloud",
      "Retouchez vos photos à votre goût",
      "Déplacez vos photos entre les albums",
      "Gérez les originaux dans Photos",
      "Sauvegarde chiffrée et restauration"
    ],
    "labels": [
      "Deux albums",
      "Sans publicité",
      "Qualité d’origine",
      "Sauvegarde iCloud",
      "Retouche photo",
      "Déplacer",
      "Gérer les originaux",
      "Sauvegarde chiffrée"
    ],
    "descriptions": [
      "L’album quotidien et l’album privé possèdent chacun leur mot de passe, leurs clés et leur code de récupération. Les photos et vidéos sont chiffrées sur votre appareil.",
      "Sans compte, sans publicité et sans suivi de votre utilisation. Regardez et organisez vos photos sans être interrompu par une publicité.",
      "Photos, vidéos, Live Photos et GIF sont pris en charge. Freezon conserve les fichiers d’origine de Photos sans les compresser à nouveau.",
      "Avec Freezon Pro, gardez une sauvegarde chiffrée dans votre espace iCloud personnel. Sur un nouvel appareil, restaurez votre album avec le code de récupération correspondant.",
      "Recadrez, faites pivoter, essayez un filtre ou ajoutez du texte et des autocollants. Masquez une partie de l’image avec un effet mosaïque ou un aplat de couleur. Annulez et rétablissez vos modifications au fil de la retouche. Puis enregistrez une copie, remplacez la photo ou partagez-la.",
      "Déplacez les photos et vidéos choisies vers l’album quotidien ou privé. Confirmez votre sélection et la destination avec les deux mots de passe. Vos fichiers restent chiffrés.",
      "Gardez les originaux dans Photos ou supprimez-les plus tard. Freezon vérifie les copies enregistrées avant de vous demander confirmation. Les originaux supprimés se retrouvent d’abord dans Suppressions récentes.",
      "Sauvegardez chaque album séparément où vous voulez dans Fichiers. Mettez à jour une sauvegarde existante ou reprenez-en une qui a été interrompue. Après une réinstallation ou un changement d’appareil, retrouvez votre album avec le code de récupération correspondant."
    ],
    "pause": "Suspendre le défilement automatique",
    "play": "Reprendre le défilement automatique",
    "photoUI": "Photos",
    "albumUI": "Albums"
  },
  "it": {
    "device": "Dispositivo",
    "topics": "Funzionalità",
    "previous": "Immagine precedente",
    "next": "Immagine successiva",
    "open": "Ingrandisci immagine",
    "close": "Chiudi anteprima",
    "preview": "Anteprima immagine",
    "titles": [
      "Due album separati",
      "Nessuna interruzione pubblicitaria",
      "Conserva i contenuti originali",
      "Backup crittografato su iCloud",
      "Modifica le foto come piacciono a te",
      "Sposta le foto tra gli album",
      "Gestisci gli originali in Foto",
      "Backup crittografato e ripristino"
    ],
    "labels": [
      "Due album",
      "Senza pubblicità",
      "Qualità originale",
      "Backup iCloud",
      "Modifica foto",
      "Sposta foto",
      "Gestisci originali",
      "Backup crittografato"
    ],
    "descriptions": [
      "L’album quotidiano e l’album privato hanno password, chiavi e codici di recupero indipendenti. Foto e video sono crittografati sul dispositivo.",
      "Nessun account, nessuna pubblicità e nessun tracciamento del tuo utilizzo. Guarda e organizza le tue foto senza interruzioni pubblicitarie.",
      "Supporta foto, video, Live Photos e GIF. Freezon conserva i file originali di Foto senza comprimerli di nuovo.",
      "Con Freezon Pro, conserva un backup crittografato nel tuo spazio iCloud personale. Ripristina l’album su un nuovo dispositivo con il relativo codice di recupero.",
      "Ritaglia, ruota, prova un filtro o aggiungi testo e adesivi. Usa il mosaico o una copertura a tinta unita per nascondere una parte dell’immagine. Puoi annullare e ripetere le modifiche. Al termine, salva una copia, sostituisci la foto o condividila.",
      "Sposta le foto e i video selezionati nell’album quotidiano o privato. Conferma la selezione e la destinazione con le password dei due album. I tuoi file restano crittografati.",
      "Conserva gli originali in Foto o rimuovili in seguito. Freezon controlla le copie salvate prima di chiederti conferma. Gli originali eliminati passano prima in Eliminati di recente.",
      "Salva il backup di ogni album separatamente dove preferisci in File. Aggiorna un backup esistente o riprendine uno interrotto. Dopo una reinstallazione o un cambio di dispositivo, ritrovi l’album con il relativo codice di recupero."
    ],
    "pause": "Pausa scorrimento automatico",
    "play": "Riprendi scorrimento automatico",
    "photoUI": "Foto",
    "albumUI": "Album"
  },
  "ko": {
    "device": "표시 기기",
    "topics": "기능 목록",
    "previous": "이전 이미지",
    "next": "다음 이미지",
    "open": "이미지 확대",
    "close": "미리보기 닫기",
    "preview": "홍보 이미지 미리보기",
    "titles": [
      "서로 독립된 두 앨범",
      "광고 없이 사진에 집중",
      "원본 미디어 그대로",
      "iCloud 암호화 백업",
      "사진 편집, 원하는 모습으로",
      "앨범 사이에서 이동",
      "삭제 전에 원본 확인",
      "암호화 백업과 복원"
    ],
    "labels": [
      "두 앨범",
      "광고 없음",
      "원본 화질",
      "iCloud 백업",
      "사진 편집",
      "앨범 간 이동",
      "원본 정리",
      "암호화 백업"
    ],
    "descriptions": [
      "일상 앨범과 비공개 앨범은 각각 별도의 비밀번호, 암호화 키, 복구 코드를 사용합니다. 사진과 비디오는 기기 안에서 암호화해 보관합니다.",
      "계정을 만들지 않아도 됩니다. 시작 화면 광고, 팝업 광고, 분석 및 추적 SDK 없이 사진을 보고 정리하세요.",
      "사진, 비디오, Live Photo, GIF를 지원합니다. 사진 앱이 제공하는 원본 리소스를 의도적으로 압축하거나 바꾸지 않고 저장합니다.",
      "Freezon Pro로 개인 iCloud 저장 공간에 암호화된 백업을 보관하세요. 기기를 바꾼 뒤 해당 복구 코드로 앨범을 복원할 수 있습니다.",
      "사진을 자르고 회전하거나 필터, 텍스트, 스티커를 더해 보세요. 가리고 싶은 부분에는 모자이크나 단색 덮개를 사용할 수 있습니다. 실행 취소와 다시 실행을 지원합니다. 편집을 마치면 사본 저장, 사진 대체 또는 공유를 선택하세요.",
      "선택한 항목을 일상 앨범이나 비공개 앨범으로 옮길 수 있습니다. 이동할 항목과 앨범을 확인하고 두 비밀번호를 검증한 뒤, 이동한 앨범의 키로 보호합니다.",
      "사진 앱의 원본을 그대로 두거나 나중에 정리할 수 있습니다. 삭제를 요청하기 전에 앱 내 사본, 백업 상태, 선택 항목을 다시 확인하고 동의를 받습니다. 삭제한 원본은 보통 최근 삭제된 항목으로 이동합니다.",
      "파일 앱에서 선택한 위치에 앨범별로 암호화 백업을 저장합니다. 증분 백업과 중단 후 재개를 지원하며, 재설치하거나 다른 iPhone 또는 iPad로 바꾼 뒤 해당 복구 코드로 복원할 수 있습니다."
    ],
    "pause": "자동 재생 일시 정지",
    "play": "자동 재생 계속",
    "photoUI": "사진",
    "albumUI": "앨범"
  },
  "es-419": {
    "device": "Dispositivo",
    "topics": "Funciones",
    "previous": "Imagen anterior",
    "next": "Imagen siguiente",
    "open": "Ampliar imagen",
    "close": "Cerrar vista previa",
    "preview": "Vista previa",
    "titles": [
      "Dos álbumes independientes",
      "Tus fotos, sin anuncios",
      "Conserva los archivos originales",
      "Respaldo cifrado en iCloud",
      "Edita tus fotos a tu gusto",
      "Mueve entre álbumes",
      "Revisa antes de borrar",
      "Respaldo cifrado y restauración"
    ],
    "labels": [
      "Dos álbumes",
      "Sin anuncios",
      "Calidad original",
      "Respaldo en iCloud",
      "Editar fotos",
      "Mover fotos",
      "Revisar originales",
      "Respaldo cifrado"
    ],
    "descriptions": [
      "El Álbum diario y el Álbum privado tienen contraseñas, claves y códigos de recuperación separados. Tus fotos y videos se guardan cifrados en el dispositivo.",
      "No necesitas una cuenta. Sin anuncios al abrir la app, ventanas publicitarias ni SDK de análisis o seguimiento. Mira y organiza tus fotos sin interrupciones.",
      "Admite fotos, videos, Live Photos y GIFs. Guarda los recursos originales de Fotos sin comprimirlos ni sustituirlos de forma intencional.",
      "Con Freezon Pro, guarda un respaldo cifrado en tu espacio personal de iCloud. Restaura el álbum en un dispositivo nuevo con su código de recuperación.",
      "Recorta, gira, prueba un filtro o agrega texto y stickers. Usa un efecto de mosaico o una cobertura de color sólido para ocultar parte de la imagen. Deshaz y rehace mientras editas. Al terminar, guarda una copia, reemplaza la foto o compártela.",
      "Mueve los elementos seleccionados al Álbum diario o al Álbum privado. Freezon confirma el destino y los elementos, verifica ambas contraseñas y protege los archivos con las claves del álbum de destino.",
      "Puedes conservar los originales en Fotos o revisarlos más adelante. Antes de pedir que se borren, Freezon comprueba la copia de la app, el estado del respaldo y los elementos seleccionados, y te pide confirmación. Los originales borrados normalmente pasan a Eliminado recientemente.",
      "Respalda cada álbum por separado en la ubicación que elijas en Archivos. Los respaldos son incrementales y se pueden reanudar. Después de reinstalar o cambiar de iPhone o iPad, restaura con el código de recuperación correspondiente."
    ],
    "pause": "Pausar reproducción automática",
    "play": "Reanudar reproducción automática",
    "photoUI": "Fotos",
    "albumUI": "Álbumes"
  },
  "pt-BR": {
    "device": "Dispositivo",
    "topics": "Recursos",
    "previous": "Imagem anterior",
    "next": "Próxima imagem",
    "open": "Ampliar imagem",
    "close": "Fechar prévia",
    "preview": "Prévia",
    "titles": [
      "Dois álbuns independentes",
      "Suas fotos, sem anúncios",
      "Mídia original preservada",
      "Backup criptografado no iCloud",
      "Edite suas fotos do seu jeito",
      "Mova entre álbuns",
      "Confira antes de apagar",
      "Backup criptografado e restauração"
    ],
    "labels": [
      "Dois álbuns",
      "Sem anúncios",
      "Qualidade original",
      "Backup no iCloud",
      "Editar fotos",
      "Mover fotos",
      "Revisar originais",
      "Backup criptografado"
    ],
    "descriptions": [
      "O Álbum do dia a dia e o Álbum privado usam senhas, chaves e códigos de recuperação separados. As fotos e os vídeos ficam criptografados no dispositivo.",
      "Não é preciso criar uma conta. Sem anúncios na abertura, pop-ups de publicidade ou SDKs de análise e rastreamento. Veja e organize suas fotos sem interrupções.",
      "Compatível com fotos, vídeos, Live Photos e GIFs. Salva os recursos originais do app Fotos sem comprimir ou substituir intencionalmente.",
      "Com o Freezon Pro, guarde um backup criptografado no seu espaço pessoal do iCloud. Restaure o álbum em um novo dispositivo com o código de recuperação correspondente.",
      "Recorte, gire, experimente um filtro ou adicione texto e adesivos. Use mosaico ou uma cobertura de cor sólida para ocultar parte da imagem. Desfaça e refaça enquanto edita. Ao terminar, salve uma cópia, substitua a foto ou compartilhe.",
      "Mova os itens selecionados para o Álbum do dia a dia ou para o Álbum privado. O Freezon confirma o destino e os itens, verifica as duas senhas e protege os arquivos com as chaves do álbum de destino.",
      "Você pode manter os originais no app Fotos ou revisá-los depois. Antes de solicitar a exclusão, o Freezon confere a cópia no app, o estado do backup e os itens selecionados, e pede sua confirmação. Os originais apagados normalmente vão para Apagados.",
      "Faça backup de cada álbum separadamente no local que escolher no app Arquivos. Os backups são incrementais e podem ser retomados. Depois de reinstalar ou trocar de iPhone ou iPad, restaure com o código de recuperação correspondente."
    ],
    "pause": "Pausar reprodução automática",
    "play": "Retomar reprodução automática",
    "photoUI": "Fotos",
    "albumUI": "Álbuns"
  },
  "zh-Hans": {
    "device": "展示设备",
    "topics": "功能主题",
    "previous": "上一张宣传图",
    "next": "下一张宣传图",
    "open": "放大宣传图",
    "close": "关闭预览",
    "preview": "宣传图预览",
    "titles": [
      "两个独立相册",
      "没有广告打扰",
      "保留原始媒体",
      "iCloud 加密备份",
      "照片编辑，让画面更合心意",
      "在相册之间移动",
      "逐项确认原片清理",
      "加密备份与恢复"
    ],
    "labels": [
      "独立相册",
      "无广告",
      "原始画质",
      "iCloud 备份",
      "照片编辑",
      "相册互移",
      "原片清理",
      "加密备份"
    ],
    "descriptions": [
      "日常相册与私密相册分别使用独立密码、密钥和安全恢复码，照片和视频在本机加密保存。",
      "无需注册账号，没有开屏广告、广告弹窗、分析或用户跟踪 SDK。浏览和整理照片时不受广告打扰。",
      "支持照片、视频、Live Photo 和 GIF，保存系统“照片”提供的原始资源，不主动压缩或替换。",
      "Freezon Pro 可将加密备份存入你的个人 iCloud 空间。换机后，用对应的安全恢复码恢复相册。",
      "裁剪、旋转、调整滤镜，添加文字或贴纸。需要遮住画面中的一部分时，可以使用马赛克或实色遮挡。 支持撤销与重做。编辑完成后，可以另存副本、替换照片，或直接分享。",
      "可将选中内容移到日常相册或私密相册。确认目标和所选内容、验证两个相册的密码后，使用目标相册的密钥保护。",
      "可保留系统相册原件，也可稍后选择清理。申请删除前重新检查 App 内副本、备份状态和所选内容，再由你确认。系统原件通常先进入“最近删除”。",
      "每个相册可独立备份到系统“文件”中选择的位置，支持增量备份与中断后继续。重新安装或更换 iPhone、iPad 后，用对应安全恢复码恢复。"
    ],
    "pause": "暂停自动播放",
    "play": "继续自动播放",
    "photoUI": "照片",
    "albumUI": "相册"
  },
  "zh-Hant": {
    "device": "展示裝置",
    "topics": "功能主題",
    "previous": "上一張宣傳圖",
    "next": "下一張宣傳圖",
    "open": "放大宣傳圖",
    "close": "關閉預覽",
    "preview": "宣傳圖預覽",
    "titles": [
      "兩個獨立相簿",
      "沒有廣告打擾",
      "保留原始媒體",
      "iCloud 加密備份",
      "照片編輯，讓畫面更合心意",
      "在相簿之間移動",
      "逐項確認原始檔清理",
      "加密備份與復原"
    ],
    "labels": [
      "獨立相簿",
      "無廣告",
      "原始畫質",
      "iCloud 備份",
      "照片編輯",
      "相簿互移",
      "原始檔清理",
      "加密備份"
    ],
    "descriptions": [
      "日常相簿與私密相簿分別使用獨立密碼、金鑰與安全復原碼，照片與影片在本機加密儲存。",
      "無須註冊帳號，沒有開屏廣告、廣告彈出視窗、分析或使用者追蹤 SDK。瀏覽與整理照片時不受廣告打擾。",
      "支援照片、影片、Live Photo 與 GIF，儲存系統「照片」提供的原始資源，不主動壓縮或取代。",
      "Freezon Pro 可將加密備份存入你的個人 iCloud 空間。更換裝置後，使用對應的安全復原碼還原相簿。",
      "裁切、旋轉、調整濾鏡，加入文字或貼圖。需要遮住畫面中的一部分時，可以使用馬賽克或實色遮擋。 支援復原與重做。編輯完成後，可以另存副本、取代照片，或直接分享。",
      "可將所選內容移至日常相簿或私密相簿。確認目的地與所選內容、驗證兩個相簿的密碼後，使用目的地相簿的金鑰保護。",
      "可保留系統「照片」原始檔，也可稍後選擇清理。要求刪除前重新檢查 App 內副本、備份狀態與所選內容，再由你確認。原始檔通常先進入「最近刪除」。",
      "每個相簿可獨立備份至系統「檔案」中選擇的位置，支援增量備份與中斷後繼續。重新安裝或更換 iPhone、iPad 後，以對應安全復原碼復原。"
    ],
    "pause": "暫停自動播放",
    "play": "繼續自動播放",
    "photoUI": "照片",
    "albumUI": "相簿"
  },
  "en": {
    "device": "Display device",
    "topics": "Feature topics",
    "previous": "Previous poster",
    "next": "Next poster",
    "open": "Enlarge poster",
    "close": "Close preview",
    "preview": "Poster preview",
    "titles": [
      "Two separate albums",
      "No advertising interruptions",
      "Keep original media",
      "Encrypted iCloud backup",
      "Photo editing, your way",
      "Move between albums",
      "Review originals before removal",
      "Encrypted backup and restore"
    ],
    "labels": [
      "Separate albums",
      "No ads",
      "Original quality",
      "iCloud backup",
      "Photo editing",
      "Move photos",
      "Review originals",
      "Encrypted backup"
    ],
    "descriptions": [
      "The Everyday and Private Albums each use separate passwords, keys, and Recovery Codes. Photos and videos are encrypted on your device.",
      "No account, splash-screen ads, ad pop-ups, analytics, or tracking SDKs. Browse and organize photos without advertising interruptions.",
      "Supports photos, videos, Live Photos, and GIFs. Saves original resources from Photos without intentionally compressing or replacing them.",
      "With Freezon Pro, keep an encrypted backup in your personal iCloud storage. Restore your album on a new device with its Recovery Code.",
      "Crop, rotate, try a filter, or add text and stickers. Use mosaic or a solid cover to hide part of an image. Undo and redo as you go. When you’re done, save a copy, replace the photo, or share it.",
      "Move selected items to the Everyday or Private Album. Freezon confirms the destination and items, verifies both passwords, then protects the moved items with the destination album’s keys.",
      "Keep originals in Photos or select them for removal later. Freezon rechecks the in-app copy, backup status, and selected items before asking you to confirm. Removed originals normally go to Recently Deleted.",
      "Back up each album separately to a location you choose in Files, with incremental backups and resume support. Restore after reinstalling or moving to another iPhone or iPad with the matching Recovery Code."
    ],
    "pause": "Pause autoplay",
    "play": "Resume autoplay",
    "photoUI": "Photos",
    "albumUI": "Albums"
  },
  "ja": {
    "device": "表示デバイス",
    "topics": "機能の一覧",
    "previous": "前のポスター",
    "next": "次のポスター",
    "open": "ポスターを拡大",
    "close": "プレビューを閉じる",
    "preview": "ポスターのプレビュー",
    "titles": [
      "独立した2つのアルバム",
      "広告による中断なし",
      "オリジナルのメディアを保存",
      "iCloud に暗号化バックアップ",
      "写真編集で、思いどおりの一枚に",
      "アルバム間で移動",
      "削除前にオリジナルを確認",
      "暗号化バックアップと復元"
    ],
    "labels": [
      "独立アルバム",
      "広告なし",
      "元の画質",
      "iCloud バックアップ",
      "写真編集",
      "アルバム間移動",
      "オリジナルの整理",
      "暗号化バックアップ"
    ],
    "descriptions": [
      "日常用とプライベート、それぞれに専用のパスワード、暗号鍵、リカバリーコードがあります。写真とビデオは端末内で暗号化して保存します。",
      "アカウント登録不要。起動画面の広告や広告ポップアップ、分析・追跡SDKはありません。写真の閲覧や整理を広告に中断されずに行えます。",
      "写真、ビデオ、Live Photos、GIFに対応。「写真」から取得できるオリジナルを意図的に圧縮・置換せずに保存します。",
      "Freezon Pro では、個人の iCloud ストレージに暗号化バックアップを保存できます。機種変更後は、対応するリカバリーコードでアルバムを復元できます。",
      "トリミング、回転、フィルタの調整や、文字・ステッカーの追加ができます。隠したい部分には、モザイクや塗りつぶしを使えます。 取り消し・やり直しにも対応。編集後はコピーを保存、写真を置き換え、または共有できます。",
      "選択した項目を日常用またはプライベートアルバムへ移動できます。移動先と項目を確認し、両方のパスワードを検証して、移動先の暗号鍵で保護します。",
      "「写真」のオリジナルは残すことも、後から整理することもできます。削除の前にアプリ内のコピー、バックアップ状態、選択内容を再確認し、同意を求めます。削除後は通常「最近削除した項目」に移ります。",
      "「ファイル」で選択した保存先にアルバムごとにバックアップ。増分バックアップと中断後の再開に対応。再インストールや別のiPhone・iPadへの移行後、対応するリカバリーコードで復元できます。"
    ],
    "pause": "自動再生を一時停止",
    "play": "自動再生を再開",
    "photoUI": "写真",
    "albumUI": "アルバム"
  }
};
  const narrow = matchMedia('(max-width: 600px)');
  const devices = {
    iphone: { name: 'iPhone', widths: [660, 1320], size: [1320, 2868] },
    ipad: { name: 'iPad', widths: [1100, 2752], size: [2752, 2064] },
    duo: { name: 'iPhone Duo', widths: [1100, 2853], size: [2853, 2007] }
  };
  let device = narrow.matches ? 'iphone' : 'duo';
  let chosenDevice = false;
  let index = 0;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let autoplay = !reducedMotion.matches;
  let inView = false;
  let pointerOver = false;
  const autoplayButton = document.querySelector('[data-vault-autoplay]');
  const poster = document.querySelector('[data-vault-poster]');
  const dialog = document.querySelector('[data-vault-dialog]');
  const full = document.querySelector('[data-vault-full]');
  const topics = document.querySelector('[data-vault-topics]');
  const topicButtons = names.map((_, position) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.addEventListener('click', () => { index = position; render(); });
    topics.append(button);
    return button;
  });
  const asset = (lang, target, name, width) => `/assets/vault-campaign/${lang}/${target}/${name}-${width}.webp?v=20261216-seabreeze`;
  const render = () => {
    const lang = document.documentElement.lang;
    const text = copy[lang] || copy['zh-Hans'];
    autoplayButton.setAttribute('aria-label', autoplay ? text.pause : text.play);
    autoplayButton.title = autoplay ? text.pause : text.play;
    autoplayButton.setAttribute('aria-pressed', String(autoplay));
    document.querySelector('[data-vault-count]').setAttribute('aria-live', autoplay ? 'off' : 'polite');
    const spec = devices[device];
    const widths = spec.widths;
    const alt = `${lang.startsWith('zh') ? '定格' : 'Freezon'} / ${spec.name} / ${text.titles[index]}`;
    gallery.dataset.device = device;
    document.querySelectorAll('[data-vault-device]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.vaultDevice === device)));
    document.querySelector('.vault-device-switch').setAttribute('aria-label', text.device);
    topics.setAttribute('aria-label', text.topics);
    document.querySelectorAll('[data-vault-count], [data-vault-dialog-count]').forEach(counter => { counter.textContent = `${index + 1} / ${names.length}`; });
    poster.width = spec.size[0];
    poster.height = spec.size[1];
    poster.sizes = device === 'iphone' ? '(max-width: 600px) 280px, 340px' : '(max-width: 600px) calc(100vw - 36px), (max-width: 1188px) calc(100vw - 48px), 1140px';
    poster.srcset = widths.map(width => `${asset(lang, device, names[index], width)} ${width}w`).join(', ');
    poster.src = asset(lang, device, names[index], widths[0]);
    poster.alt = alt;
    document.querySelector('[data-vault-caption]').textContent = text.titles[index];
    document.querySelector('[data-vault-description]').textContent = text.descriptions[index];
    topicButtons.forEach((button, position) => {
      button.textContent = text.labels[position];
      button.setAttribute('aria-pressed', String(position === index));
    });
    document.querySelectorAll('[data-vault-prev]').forEach(button => { button.setAttribute('aria-label', text.previous); button.title = text.previous; });
    document.querySelectorAll('[data-vault-next]').forEach(button => { button.setAttribute('aria-label', text.next); button.title = text.next; });
    const opener = document.querySelector('[data-vault-open]');
    opener.setAttribute('aria-label', `${text.open}: ${text.titles[index]}`);
    opener.title = text.open;
    const closer = document.querySelector('[data-vault-close]');
    closer.setAttribute('aria-label', text.close);
    closer.title = text.close;
    dialog.setAttribute('aria-label', text.preview);
    document.querySelector('[data-vault-lightbox-title]').textContent = alt;
    if (dialog.open) { full.src = asset(lang, device, names[index], widths[1]); full.alt = alt; }
    document.querySelectorAll('[data-vault-ui]').forEach(image => {
      const name = image.dataset.vaultUi;
      const source = width => `/assets/vault-ui/${lang}/${name}-${width}.webp?v=20261216-seabreeze`;
      image.srcset = [480, 800].map(width => `${source(width)} ${width}w`).join(', ');
      image.src = source(480);
      image.alt = `${lang.startsWith('zh') ? '定格' : 'Freezon'} · ${name === 'photos' ? text.photoUI : text.albumUI}`;
    });
    const shareImage = `https://freezonapp.com/assets/vault-campaign/${lang}/duo/01_dual_vault-1100.webp?v=20261216-seabreeze`;
    document.querySelector('meta[property="og:image"]').content = shareImage;
    document.querySelector('meta[property="og:image:alt"]').content = `${lang.startsWith('zh') ? '定格' : 'Freezon'} / iPhone Duo / ${text.titles[0]}`;
    document.querySelector('meta[name="twitter:image"]').content = shareImage;
    const localeNote = document.querySelector('.vault-locale-note');
    localeNote.hidden = !(['de', 'fr', 'it'].includes(lang) && device === 'duo' && ![3, 4].includes(index));
    const countries = { de: 'de', fr: 'fr', it: 'it', 'zh-Hans': 'cn', 'zh-Hant': 'tw', en: 'us', ja: 'jp', ko: 'kr', 'es-419': 'mx', 'pt-BR': 'br' };
    document.querySelector('[data-vault-download]').href = `https://apps.apple.com/${countries[lang]}/app/id6810494416`;
  };
  const move = step => { index = (index + step + names.length) % names.length; render(); };
  document.querySelectorAll('[data-vault-device]').forEach(button => button.addEventListener('click', () => { device = button.dataset.vaultDevice; chosenDevice = true; render(); }));
  document.querySelectorAll('[data-vault-prev]').forEach(button => button.addEventListener('click', () => move(-1)));
  document.querySelectorAll('[data-vault-next]').forEach(button => button.addEventListener('click', () => move(1)));
  let swiped = false;
  const opener = document.querySelector('[data-vault-open]');
  opener.addEventListener('click', event => {
    if (swiped) { event.preventDefault(); swiped = false; return; }
    dialog.showModal(); render();
  });
  let touchStart = null;
  opener.addEventListener('touchstart', event => {
    swiped = false;
    touchStart = event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null;
  }, { passive: true });
  opener.addEventListener('touchend', event => {
    if (!touchStart || !event.changedTouches.length) return;
    const dx = event.changedTouches[0].clientX - touchStart.x;
    const dy = event.changedTouches[0].clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) { swiped = true; move(dx < 0 ? 1 : -1); }
  }, { passive: true });
  opener.addEventListener('touchcancel', () => { touchStart = null; }, { passive: true });
  document.querySelector('[data-vault-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    full.removeAttribute('src');
    document.querySelector('[data-vault-open]').focus({ preventScroll: true });
  });
  const keyboard = event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1); }
  };
  gallery.addEventListener('keydown', keyboard);
  dialog.addEventListener('keydown', keyboard);
  document.addEventListener('freezon:languagechange', render);
  narrow.addEventListener('change', () => { if (!chosenDevice) device = narrow.matches ? 'iphone' : 'duo'; render(); });
  autoplayButton.addEventListener('click', () => { autoplay = !autoplay; render(); });
  reducedMotion.addEventListener('change', () => { autoplay = !reducedMotion.matches; render(); });
  gallery.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') pointerOver = true; });
  gallery.addEventListener('pointerleave', () => { pointerOver = false; });
  new IntersectionObserver(entries => { inView = entries[0].isIntersecting; }, { threshold: 0.35 }).observe(poster);
  window.setInterval(() => {
    if (autoplay && inView && !pointerOver && !document.hidden && !dialog.open && !gallery.contains(document.activeElement)) move(1);
  }, 4000);
  render();
})();

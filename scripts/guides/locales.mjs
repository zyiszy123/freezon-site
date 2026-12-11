export const vaultOnlyLanguages = ['de', 'fr', 'it'];

export const locales = {
  en: ['English', 'us', 'Guides', 'Freezon Guides', 'Practical guides for the Freezon apps.', 'Photo Vault', 'Support', 'Privacy policy', 'Skip to content', 'Choose a language'],
  'zh-Hans': ['简体中文', 'cn', '使用指南', '定格使用指南', '了解定格系列 App 的实用技巧。', '私密相册', '支持', '隐私政策', '跳到主要内容', '选择语言'],
  'zh-Hant': ['繁體中文', 'tw', '使用指南', '定格使用指南', '了解定格系列 App 的實用技巧。', '私密相簿', '支援', '隱私權政策', '跳到主要內容', '選擇語言'],
  ja: ['日本語', 'jp', 'ガイド', 'Freezon ガイド', 'Freezon アプリを使いこなすためのガイドです。', 'プライベートアルバム', 'サポート', 'プライバシーポリシー', '本文へ移動', '言語を選択'],
  ko: ['한국어', 'kr', '가이드', 'Freezon 가이드', 'Freezon 앱을 활용하는 실용적인 방법을 알아보세요.', '비공개 앨범', '지원', '개인정보 처리방침', '본문으로 건너뛰기', '언어 선택'],
  'es-419': ['Español (Latinoamérica)', 'mx', 'Guías', 'Guías de Freezon', 'Guías prácticas para usar las apps de Freezon.', 'Bóveda de fotos', 'Soporte', 'Política de privacidad', 'Saltar al contenido', 'Elegir idioma'],
  'pt-BR': ['Português (Brasil)', 'br', 'Guias', 'Guias do Freezon', 'Guias práticos para usar os apps Freezon.', 'Cofre de fotos', 'Suporte', 'Política de privacidade', 'Ir para o conteúdo', 'Escolher idioma'],
  de: ['Deutsch', 'de', 'Ratgeber', 'Freezon-Ratgeber', 'Tipps zum privaten Speichern und Schützen von Fotos auf iPhone und iPad.', 'Privater Fototresor', 'Support', 'Datenschutzerklärung', 'Zum Inhalt springen', 'Sprache auswählen'],
  fr: ['Français', 'fr', 'Guides', 'Guides Freezon', 'Des conseils pour protéger vos photos privées sur iPhone et iPad.', 'Coffre-fort photo', 'Assistance', 'Politique de confidentialité', 'Aller au contenu', 'Choisir la langue'],
  it: ['Italiano', 'it', 'Guide', 'Guide di Freezon', 'Consigli per proteggere le tue foto private su iPhone e iPad.', 'Cassaforte per foto', 'Assistenza', 'Informativa sulla privacy', 'Vai al contenuto', 'Scegli la lingua'],
};

export const guideLanguages = product => Object.keys(locales).filter(lang => product !== 'banner' || !vaultOnlyLanguages.includes(lang));

export const guideActionLabels = {
  en: { features: 'View features', scan: 'Scan to download' },
  'zh-Hans': { features: '查看功能', scan: '扫码下载' },
  'zh-Hant': { features: '查看功能', scan: '掃碼下載' },
  ja: { features: '機能を見る', scan: 'QRコードでダウンロード' },
  ko: { features: '기능 보기', scan: 'QR 코드로 다운로드' },
  'es-419': { features: 'Ver funciones', scan: 'Escanea para descargar' },
  'pt-BR': { features: 'Ver recursos', scan: 'Escaneie para baixar' },
  de: { features: 'Funktionen ansehen', scan: 'Zum Laden scannen' },
  fr: { features: 'Voir les fonctionnalités', scan: 'Scannez pour télécharger' },
  it: { features: 'Scopri le funzioni', scan: 'Scansiona per scaricare' },
};

export const guidePagerLabels = {
  en: ['Continue reading', 'Previous', 'Next'],
  'zh-Hans': ['继续阅读', '上一篇', '下一篇'],
  'zh-Hant': ['繼續閱讀', '上一篇', '下一篇'],
  ja: ['続けて読む', '前の記事', '次の記事'],
  ko: ['이어서 읽기', '이전 글', '다음 글'],
  'es-419': ['Sigue leyendo', 'Anterior', 'Siguiente'],
  'pt-BR': ['Continue lendo', 'Anterior', 'Próximo'],
  de: ['Weiterlesen', 'Vorheriger Artikel', 'Nächster Artikel'],
  fr: ['Poursuivre la lecture', 'Article précédent', 'Article suivant'],
  it: ['Continua a leggere', 'Articolo precedente', 'Articolo successivo'],
};

export const guideHubCopy = {
  en: { deck: 'Choose the app you need help with.', allGuides: 'All product guides', guideCount: count => `${count} guides` },
  'zh-Hans': { deck: '选择要查看的产品指南。', allGuides: '所有产品指南', guideCount: count => `${count} 篇指南` },
  'zh-Hant': { deck: '選擇要查看的產品指南。', allGuides: '所有產品指南', guideCount: count => `${count} 篇指南` },
  ja: { deck: '使いたいアプリのガイドを選んでください。', allGuides: 'すべての製品ガイド', guideCount: count => `${count} 件のガイド` },
  ko: { deck: '도움이 필요한 앱의 가이드를 선택하세요.', allGuides: '전체 제품 가이드', guideCount: count => `가이드 ${count}개` },
  'es-419': { deck: 'Elige la guía de la app que quieres usar.', allGuides: 'Todas las guías de productos', guideCount: count => `${count} guías` },
  'pt-BR': { deck: 'Escolha o guia do app que você quer usar.', allGuides: 'Todos os guias de produtos', guideCount: count => `${count} guias` },
  de: { deck: 'Wähle die Anleitung für die App, die du verwenden möchtest.', allGuides: 'Alle Produktanleitungen', guideCount: count => `${count} Anleitungen` },
  fr: { deck: 'Choisissez les guides de l’app que vous utilisez.', allGuides: 'Tous les guides produits', guideCount: count => `${count} guides` },
  it: { deck: 'Scegli il guide per l’app che vuoi usare.', allGuides: 'Tutte le guide ai prodotti', guideCount: count => `${count} guide` },
};

export const guideProductLabels = {
  en: { vault: ['Photo Vault', 'Hide, lock, back up, and transfer private photos on iPhone and iPad.', 'Photo Vault guides'], banner: ['Banner', 'Make hand-drawn signs, concert signs, scrolling text, and full-screen LED displays.', 'Banner guides'] },
  'zh-Hans': { vault: ['私密相册', '在 iPhone 和 iPad 上隐藏、加锁、备份与转移私密照片。', '私密相册指南'], banner: ['手持弹幕', '制作手绘灯牌、应援牌、滚动字幕和全屏 LED 灯牌。', '手持弹幕指南'] },
  'zh-Hant': { vault: ['私密相簿', '在 iPhone 和 iPad 上隱藏、上鎖、備份與移轉私密照片。', '私密相簿指南'], banner: ['手持彈幕', '製作手繪燈牌、應援牌、捲動字幕和全螢幕 LED 燈牌。', '手持彈幕指南'] },
  ja: { vault: ['プライベートアルバム', 'iPhone と iPad でプライベート写真を隠し、ロックし、バックアップして移行する方法。', 'プライベートアルバム ガイド'], banner: ['手持ち灯牌', '手描きサイン、応援ボード、スクロール文字、全画面 LED 表示を作る方法。', '手持ち灯牌ガイド'] },
  ko: { vault: ['비공개 앨범', 'iPhone과 iPad에서 비공개 사진을 숨기고 잠그고 백업하고 옮기는 방법.', '비공개 앨범 가이드'], banner: ['배너', '손으로 그린 사인, 응원 보드, 스크롤 텍스트, 전체 화면 LED 표시를 만드는 방법.', '배너 가이드'] },
  'es-419': { vault: ['Bóveda de fotos', 'Oculta, bloquea, respalda y transfiere fotos privadas en iPhone y iPad.', 'Guías de la bóveda de fotos'], banner: ['Banner', 'Crea letreros dibujados a mano, carteles para conciertos, texto desplazable y letreros LED a pantalla completa.', 'Guías de Banner'] },
  'pt-BR': { vault: ['Cofre de fotos', 'Oculte, bloqueie, faça backup e transfira fotos privadas no iPhone e iPad.', 'Guias do cofre de fotos'], banner: ['Banner', 'Crie letreiros desenhados à mão, cartazes para shows, texto rolante e displays LED em tela cheia.', 'Guias do Banner'] },
  de: { vault: ['Privater Fototresor', 'Private Fotos auf iPhone und iPad ausblenden, sperren, sichern und übertragen.', 'Anleitungen für den privaten Fototresor'], banner: ['Banner', 'Erstelle handgezeichnete Schilder, Konzertschilder, Lauftext und LED-Anzeigen im Vollbild.', 'Banner-Anleitungen'] },
  fr: { vault: ['Coffre-fort photo', 'Masquer, verrouiller, sauvegarder et transférer vos photos privées sur iPhone et iPad.', 'Guides du coffre-fort photo'], banner: ['Banner', 'Créez des pancartes dessinées à la main, des pancartes de concert, du texte défilant et des affichages LED plein écran.', 'Guides Banner'] },
  it: { vault: ['Cassaforte per foto', 'Nascondi, blocca, esegui il backup e trasferisci le foto private su iPhone e iPad.', 'Guide della cassaforte per foto'], banner: ['Banner', 'Crea cartelli disegnati a mano, cartelli per concerti, testo scorrevole e display LED a schermo intero.', 'Guide Banner'] },
};

export const englishScreenshotNotes = {
  en: 'Screenshots show the English interface. The app supports multiple languages.',
  'zh-Hans': '本文截图使用英文界面。App 支持多种语言。',
  'zh-Hant': '本文截圖使用英文介面。App 支援多種語言。',
  ja: 'スクリーンショットは英語表示です。アプリは複数の言語に対応しています。',
  ko: '이 글의 스크린샷은 영어 화면입니다. 앱은 여러 언어를 지원합니다.',
  'es-419': 'Las capturas muestran la interfaz en inglés. La app está disponible en varios idiomas.',
  'pt-BR': 'As capturas de tela mostram a interface em inglês. O app está disponível em vários idiomas.',
  de: 'Die Screenshots zeigen die englische Oberfläche. Die App ist auch auf Deutsch verfügbar.',
  fr: 'Les captures montrent l’interface en anglais. L’app est aussi disponible en français.',
  it: 'Le schermate mostrano l’interfaccia in inglese. L’app è disponibile anche in italiano.',
};

export const englishRenderNotes = {
  en: 'Interface illustrations show the app in English. The app supports multiple languages.',
  'zh-Hans': '本文配图为英文界面示意。App 支持多种语言。',
  'zh-Hant': '本文配圖為英文介面示意。App 支援多種語言。',
  ja: '図は英語表示の画面例です。アプリは複数の言語に対応しています。',
  ko: '그림은 영어 화면 예시입니다. 앱은 여러 언어를 지원합니다.',
  'es-419': 'Las ilustraciones muestran la interfaz en inglés. La app está disponible en varios idiomas.',
  'pt-BR': 'As ilustrações mostram a interface em inglês. O app está disponível em vários idiomas.',
  de: 'Die Abbildungen zeigen die englische Oberfläche. Die App ist auch auf Deutsch verfügbar.',
  fr: 'Les illustrations montrent l’interface en anglais. L’app est aussi disponible en français.',
  it: 'Le illustrazioni mostrano l’interfaccia in inglese. L’app è disponibile anche in italiano.',
};

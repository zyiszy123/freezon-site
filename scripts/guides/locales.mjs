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

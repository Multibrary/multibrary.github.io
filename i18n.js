(function () {
  var STORAGE_KEY = "multibrary_web_lang";
  var SUPPORTED = ["es", "en", "pt", "fr", "de", "it", "ja"];

  var TRANSLATIONS = {
    en: {
      "meta.title": "Multibrary — Unified PC Game Launcher & Kinguin Deals Tracker",
      "meta.description": "Organize your Steam, Epic, GOG, Battle.net, and Xbox games in one place, track your backlog, and browse live Kinguin digital key deals.",
      "header.badge": "PC Desktop Launcher · v0.1.8",
      "header.langAria": "Select language",
      "hero.title": "All Your PC Games & Kinguin Deals in One Place",
      "hero.subtitle": "Multibrary unifies your Steam, Epic Games, GOG, Battle.net, and Xbox libraries into a fast, privacy-first desktop launcher with backlog tracking, live social presence, and real-time EUR deal tracking on Kinguin.",
      "hero.ctaDownload": "Download for Windows",
      "hero.ctaFeatures": "Explore Features",
      "feature1.title": "Multi-Store Library & Backlog",
      "feature1.desc": "Automatically detect installed games across major PC launchers, track local playtime, manage duplicates, and organize your backlog status.",
      "feature2.title": "Kinguin Deals & Wishlist Tracker",
      "feature2.desc": "Track real-time EUR prices, verified discounts, and wishlist alerts for PC digital keys on Kinguin directly from your desktop library.",
      "feature3.title": "Live Social & Collection Stats",
      "feature3.desc": "Share real-time game activity with friends, showcase your top 4 titles, unlock collector milestones, and analyze your library statistics.",
      "footer.copy": "Multibrary © 2026 · Built by ElColegaDevJr · Kinguin deal links may include affiliate partnerships at no extra cost to users."
    },
    es: {
      "meta.title": "Multibrary — Lanzador Universal de PC y Ofertas en Kinguin",
      "meta.description": "Organiza tus juegos de Steam, Epic, GOG, Battle.net y Xbox en un solo lugar, controla tu backlog y descubre ofertas reales de claves digitales en Kinguin.",
      "header.badge": "Lanzador de Escritorio PC · v0.1.8",
      "header.langAria": "Seleccionar idioma",
      "hero.title": "Todos tus juegos de PC y ofertas de Kinguin en un solo lugar",
      "hero.subtitle": "Multibrary unifica tus bibliotecas de Steam, Epic Games, GOG, Battle.net y Xbox en un lanzador rápido y privado con control de backlog, actividad social en vivo y seguimiento de precios reales en EUR en Kinguin.",
      "hero.ctaDownload": "Descargar para Windows",
      "hero.ctaFeatures": "Explorar funciones",
      "feature1.title": "Biblioteca Multi-Tienda y Backlog",
      "feature1.desc": "Detecta automáticamente tus juegos instalados en los principales lanzadores de PC, registra tu tiempo de juego, gestiona duplicados y organiza tu backlog.",
      "feature2.title": "Ofertas en Kinguin y Lista de Deseados",
      "feature2.desc": "Consulta precios mínimos en EUR en tiempo real, descuentos verificados y alertas de tu lista de deseados para claves digitales de PC en Kinguin desde tu biblioteca.",
      "feature3.title": "Social en Vivo y Estadísticas",
      "feature3.desc": "Comparte a qué juegas en tiempo real con tus amigos, presume de tus 4 títulos favoritos, desbloquea logros y marcos y analiza tus estadísticas.",
      "footer.copy": "Multibrary © 2026 · Creado por ElColegaDevJr · Los enlaces de Kinguin pueden incluir afiliación sin coste adicional para el usuario."
    },
    pt: {
      "meta.title": "Multibrary — Launcher Unificado para PC e Ofertas na Kinguin",
      "meta.description": "Organize seus jogos do Steam, Epic, GOG, Battle.net e Xbox em um só lugar, acompanhe seu backlog e encontre ofertas reais na Kinguin.",
      "header.badge": "Launcher de Desktop PC · v0.1.8",
      "header.langAria": "Selecionar idioma",
      "hero.title": "Todos os seus jogos de PC e ofertas da Kinguin em um só lugar",
      "hero.subtitle": "O Multibrary unifica suas bibliotecas do Steam, Epic Games, GOG, Battle.net e Xbox em um launcher rápido e focado em privacidade, com controle de backlog, presença social ao vivo e preços em EUR em tempo real na Kinguin.",
      "hero.ctaDownload": "Baixar para Windows",
      "hero.ctaFeatures": "Explorar recursos",
      "feature1.title": "Biblioteca Multi-Lojas e Backlog",
      "feature1.desc": "Detecte automaticamente jogos instalados nos principais launchers de PC, acompanhe seu tempo de jogo local, gerencie duplicatas e organize seu backlog.",
      "feature2.title": "Ofertas da Kinguin e Lista de Desejos",
      "feature2.desc": "Acompanhe preços mínimos em EUR em tempo real, descontos verificados e alertas de preço para chaves digitais de PC na Kinguin diretamente do seu launcher.",
      "feature3.title": "Social ao Vivo e Estatísticas",
      "feature3.desc": "Compartilhe sua atividade de jogo em tempo real com amigos, exiba seus 4 títulos favoritos, desbloqueie conquistas e analise as estatísticas da sua coleção.",
      "footer.copy": "Multibrary © 2026 · Desenvolvido por ElColegaDevJr · Links da Kinguin podem incluir parcerias de afiliados sem custo adicional para os usuários."
    },
    fr: {
      "meta.title": "Multibrary — Lanceur PC Unifié & Bons Plans Kinguin",
      "meta.description": "Regroupez vos jeux Steam, Epic, GOG, Battle.net et Xbox au même endroit, gérez votre backlog et suivez les offres de clés PC sur Kinguin.",
      "header.badge": "Lanceur Bureau PC · v0.1.8",
      "header.langAria": "Choisir la langue",
      "hero.title": "Tous vos jeux PC et offres Kinguin au même endroit",
      "hero.subtitle": "Multibrary réunit vos bibliothèques Steam, Epic Games, GOG, Battle.net et Xbox dans un lanceur rapide et respectueux de votre vie privée, avec suivi de backlog, présence sociale en direct et tarifs EUR en temps réel sur Kinguin.",
      "hero.ctaDownload": "Télécharger pour Windows",
      "hero.ctaFeatures": "Découvrir les fonctionnalités",
      "feature1.title": "Bibliothèque Multi-Boutiques & Backlog",
      "feature1.desc": "Détectez automatiquement vos jeux installés sur les principaux lanceurs PC, suivez votre temps de jeu local, gérez les doublons et organisez votre progression.",
      "feature2.title": "Offres Kinguin & Liste de Souhaits",
      "feature2.desc": "Suivez les prix minimums en EUR en temps réel, les réductions vérifiées et vos alertes de prix pour les clés numériques PC sur Kinguin directement depuis votre bibliothèque.",
      "feature3.title": "Activité Sociale & Statistiques",
      "feature3.desc": "Partagez votre jeu en cours avec vos amis en temps réel, mettez en vitrine vos 4 titres favoris, débloquez des succès et analysez votre collection.",
      "footer.copy": "Multibrary © 2026 · Créé par ElColegaDevJr · Les liens Kinguin peuvent inclure des partenariats d'affiliation sans frais supplémentaires pour vous."
    },
    de: {
      "meta.title": "Multibrary — Einheitlicher PC-Launcher & Kinguin-Angebote",
      "meta.description": "Verwalte Steam-, Epic-, GOG-, Battle.net- und Xbox-Spiele an einem Ort, verfolge dein Backlog und entdecke aktuelle Kinguin-Keys.",
      "header.badge": "PC-Desktop-Launcher · v0.1.8",
      "header.langAria": "Sprache auswählen",
      "hero.title": "Alle deine PC-Spiele & Kinguin-Deals an einem Ort",
      "hero.subtitle": "Multibrary vereint deine Bibliotheken von Steam, Epic Games, GOG, Battle.net und Xbox in einem schnellen, datenschutzfreundlichen Desktop-Launcher mit Backlog-Tracking, Live-Freundesstatus und aktuellen EUR-Preisen auf Kinguin.",
      "hero.ctaDownload": "Für Windows herunterladen",
      "hero.ctaFeatures": "Funktionen entdecken",
      "feature1.title": "Multi-Store-Bibliothek & Backlog",
      "feature1.desc": "Erkenne installierte Spiele über alle wichtigen PC-Launcher hinweg automatisch, erfasse lokale Spielzeiten, verwalte Duplikate und organisiere deinen Spielfortschritt.",
      "feature2.title": "Kinguin-Angebote & Wunschliste",
      "feature2.desc": "Verfolge aktuelle EUR-Mindestpreise, geprüfte Rabatte und Preisalarme für digitale PC-Keys auf Kinguin direkt aus deiner Desktop-Bibliothek.",
      "feature3.title": "Live-Social & Sammlungsstatistik",
      "feature3.desc": "Teile deine aktuelle Spielaktivität in Echtzeit mit Freunden, präsentiere deine Top-4-Titel, schalte Erfolge frei und analysiere deine Bibliotheksstatistiken.",
      "footer.copy": "Multibrary © 2026 · Entwickelt von ElColegaDevJr · Kinguin-Links können Affiliate-Partnerschaften ohne Mehrkosten für dich enthalten."
    },
    it: {
      "meta.title": "Multibrary — Launcher PC Unificato e Offerte Kinguin",
      "meta.description": "Organizza i tuoi giochi Steam, Epic, GOG, Battle.net e Xbox in un unico posto, gestisci il backlog e scopri offerte reali su Kinguin.",
      "header.badge": "Launcher Desktop PC · v0.1.8",
      "header.langAria": "Seleziona la lingua",
      "hero.title": "Tutti i tuoi giochi PC e le offerte Kinguin in un unico posto",
      "hero.subtitle": "Multibrary unifica le tue librerie Steam, Epic Games, GOG, Battle.net e Xbox in un launcher veloce e attento alla privacy, con gestione del backlog, presenza social dal vivo e prezzi in EUR aggiornati su Kinguin.",
      "hero.ctaDownload": "Scarica per Windows",
      "hero.ctaFeatures": "Esplora le funzioni",
      "feature1.title": "Libreria Multi-Store e Backlog",
      "feature1.desc": "Rileva automaticamente i giochi installati sui principali launcher PC, monitora le ore di gioco locali, gestisci i duplicati e organizza lo stato del backlog.",
      "feature2.title": "Offerte Kinguin e Lista Desideri",
      "feature2.desc": "Monitora prezzi minimi in EUR in tempo reale, sconti verificati e avvisi di prezzo per chiavi digitali PC su Kinguin direttamente dalla tua libreria.",
      "feature3.title": "Social Live e Statistiche",
      "feature3.desc": "Condividi in tempo reale a cosa stai giocando con gli amici, metti in bacheca i tuoi 4 titoli preferiti, sblocca traguardi e analizza la tua collezione.",
      "footer.copy": "Multibrary © 2026 · Creato da ElColegaDevJr · I link verso Kinguin possono includere affiliazioni senza costi aggiuntivi per l'utente."
    },
    ja: {
      "meta.title": "Multibrary — 統合PCゲームランチャー＆Kinguinセール情報",
      "meta.description": "Steam・Epic・GOG・Battle.net・XboxのPCゲームを一元管理し、積みゲー整理やKinguinのリアルタイム割引情報をチェック。",
      "header.badge": "PCデスクトップランチャー · v0.1.8",
      "header.langAria": "言語を選択",
      "hero.title": "すべてのPCゲームとKinguinのセールをひとつの場所に",
      "hero.subtitle": "MultibraryはSteam、Epic Games、GOG、Battle.net、Xboxのライブラリを高速でプライバシー重視のデスクトップランチャーに統合し、積みゲー管理・フレンドのリアルタイム状況・Kinguinの最新ユーロ価格を提供します。",
      "hero.ctaDownload": "Windows版をダウンロード",
      "hero.ctaFeatures": "機能を見る",
      "feature1.title": "マルチストア統合＆積みゲー管理",
      "feature1.desc": "主要PCランチャーのインストール済みゲームを自動検出し、ローカルのプレイ時間記録、重複タイトル管理、プレイ状況を整理できます。",
      "feature2.title": "Kinguinセール＆ウィッシュリスト",
      "feature2.desc": "KinguinのPCデジタルキー最安価格（EUR）、割引率、ウィッシュリストの価格アラートをデスクトップライブラリから直接チェックできます。",
      "feature3.title": "ライブソーシャル＆統計分析",
      "feature3.desc": "フレンドとプレイ中のゲームをリアルタイム共有し、お気に入り4作品をショーケース表示して、実績解除やライブラリ統計を楽しめます。",
      "footer.copy": "Multibrary © 2026 · Developed by ElColegaDevJr · Kinguinのリンクにはユーザー負担なしのアフィリエイトが含まれる場合があります。"
    }
  };

  function normalizeLangCode(raw) {
    if (!raw || typeof raw !== "string") return null;
    var base = raw.trim().toLowerCase().split(/[-_]/)[0];
    return SUPPORTED.indexOf(base) !== -1 ? base : null;
  }

  function detectInitialLanguage() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      var normSaved = normalizeLangCode(saved);
      if (normSaved) return normSaved;
    } catch (_) {}

    var candidates =
      Array.isArray(navigator.languages) && navigator.languages.length
        ? navigator.languages
        : [navigator.language || navigator.userLanguage || "en"];

    for (var i = 0; i < candidates.length; i++) {
      var matched = normalizeLangCode(candidates[i]);
      if (matched) return matched;
    }
    return "en";
  }

  function applyTranslations(lang, persist) {
    var active = TRANSLATIONS[lang] ? lang : "en";
    var dict = TRANSLATIONS[active];
    document.documentElement.lang = active;
    document.title = dict["meta.title"];

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", dict["meta.description"]);
    }

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute("data-i18n");
      if (key && dict[key]) {
        el.textContent = dict[key];
      }
    }

    var selector = document.getElementById("lang-select");
    if (selector) {
      selector.value = active;
      selector.setAttribute("aria-label", dict["header.langAria"]);
    }

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, active);
      } catch (_) {}
    }
  }

  // Synchronous pre-paint anti-FOUC setup before <body> is parsed
  var initialLang = detectInitialLanguage();
  var failsafeTimer = null;
  document.documentElement.setAttribute("data-i18n-pending", "1");
  if (typeof setTimeout === "function") {
    failsafeTimer = setTimeout(function () {
      document.documentElement.removeAttribute("data-i18n-pending");
    }, 1500);
  }
  document.documentElement.lang = initialLang;
  document.title = TRANSLATIONS[initialLang]["meta.title"];

  window.__multibraryI18n = {
    supported: SUPPORTED,
    translations: TRANSLATIONS,
    initialLang: initialLang,
    apply: applyTranslations
  };

  function hydrateDom() {
    applyTranslations(initialLang, false);
    var selectEl = document.getElementById("lang-select");
    if (selectEl) {
      selectEl.addEventListener("change", function () {
        applyTranslations(selectEl.value, true);
      });
    }
    if (failsafeTimer !== null && typeof clearTimeout === "function") {
      clearTimeout(failsafeTimer);
    }
    document.documentElement.removeAttribute("data-i18n-pending");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", hydrateDom);
  } else {
    hydrateDom();
  }
})();

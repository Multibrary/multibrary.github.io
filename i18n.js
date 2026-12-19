(function () {
  var STORAGE_KEY = "multibrary_web_lang";
  var SUPPORTED = ["es", "en", "pt", "fr", "de", "it", "ja"];

  var TRANSLATIONS = {
    en: {
      "meta.title": "Multibrary — Unified PC Game Launcher & Kinguin Deals Tracker",
      "meta.description": "Organize your Steam, Epic, GOG, Battle.net, and Xbox games in one place, track your backlog, and browse live Kinguin digital key deals.",
      "header.badge": "PC Desktop Launcher · v0.2.2",
      "header.langAria": "Select language",
      "hero.title": "All Your PC Games & Kinguin Deals in One Place",
      "hero.subtitle": "Multibrary unifies your Steam, Epic Games, GOG, Battle.net, and Xbox libraries into a fast, privacy-first desktop launcher with backlog tracking, live social presence, and real-time EUR deal tracking on Kinguin.",
      "hero.ctaDownload": "Download for Windows",
      "hero.ctaFeatures": "Explore Features",
      "download.store.label": "Get on Microsoft Store",
      "download.github.label": "Download from GitHub Releases",
      "download.channels.note": "Store vs. GitHub: The Microsoft Store version updates automatically through Windows after each certification, while the GitHub Releases installer includes the instant built-in auto-updater.",

      "trust.virustotal": "0/60 detections — VirusTotal",
      "trust.sha_label": "SHA-256:",
      "trust.copy": "Copy",
      "trust.copied": "Copied!",
      "trust.guide_title": "First time installing on Windows? (SmartScreen notice)",
      "trust.guide_desc": "As a newly compiled independent launcher without a paid commercial certificate, Windows Defender SmartScreen shows a preventive prompt on first run.",
      "trust.step1": "Click \"More info\" in the blue Windows prompt.",
      "trust.step2": "Click \"Run anyway\" to complete the installation.",

      "showcase.kicker": "App Preview",
      "showcase.title": "Explore Multibrary Up Close",
      "showcase.subtitle": "Browse 12 real interface screenshots: unified library, progressive prestige, dynamic themes, and Kinguin deals.",
      "showcase.prevAria": "Previous screenshot",
      "showcase.nextAria": "Next screenshot",
      "showcase.zoomHint": "Click to expand",
      "showcase.closeAria": "Close lightbox",

      "screen.1.title": "Unified Library & Achievements Panel",
      "screen.1.desc": "All your Steam, Epic, GOG, EA, and Ubisoft games in one place alongside your live achievements and progress.",
      "screen.2.title": "Profile & Progressive Prestige",
      "screen.2.desc": "Showcase your top games, badges, global statistics, and an Overwatch-inspired level frame with laurels and stars.",
      "screen.3.title": "Kinguin Deals Tracker",
      "screen.3.desc": "Browse thousands of verified offers, sort by highest discount, and save favorites straight to your wishlist.",
      "screen.4.title": "Social Network & Friend Code",
      "screen.4.desc": "Share your unique friend code, organize contacts by launcher, and check who is online across each platform.",
      "screen.5.title": "Native 7-Language Interface",
      "screen.5.desc": "Instant localization across 7 languages for a seamless global desktop experience.",
      "screen.6.title": "Avatar Frames Collection",
      "screen.6.desc": "Unlock and equip dozens of animated and themed avatar frames as you level up and hit collector milestones.",
      "screen.7.title": "Detailed Collection Statistics",
      "screen.7.desc": "Analyze total hours played, store distribution, achievement completion rate, and library growth over time.",
      "screen.8.title": "Custom Banner Editor (X / Y & GIFs)",
      "screen.8.desc": "Upload your own images or animated GIFs and fine-tune their framing on both X and Y axes.",
      "screen.9.title": "Banner Perimeter Frames",
      "screen.9.desc": "Pair custom backgrounds with exclusive animated borders aligned seamlessly with your profile avatar.",
      "screen.10.title": "Instant Deal Finder",
      "screen.10.desc": "Discover historic discounts like Cyberpunk 2077 at 75% off directly inside the built-in deals catalog.",
      "screen.11.title": "Dynamic Themes: Soft Petal",
      "screen.11.desc": "Transform the entire launcher palette in real time with airy, high-legibility light styles.",
      "screen.12.title": "Dynamic Themes: Velvet Sakura",
      "screen.12.desc": "Personalize your workspace with sleek dark finishes and high-contrast glowing accents.",

      "feat.heading": "Everything Built Into Multibrary",
      "feat.subtitle": "Designed to unify your PC stores, protect your privacy, and elevate your game collection.",
      "feat.1.title": "Unified Library + GOG Local Sync",
      "feat.1.desc": "Organize Steam, Epic, GOG, Battle.net, EA, Ubisoft, and Xbox titles together with safe local GOG Galaxy sync for friends, hours, and achievements.",
      "feat.2.title": "Live Achievements & Progress Sidebar",
      "feat.2.desc": "Track global stats, your latest 3 unlocked trophies across Multibrary, Steam, and GOG, backlog counters, and live friends at a glance.",
      "feat.3.title": "Prestige Frames & Full Customization",
      "feat.3.desc": "Progressive Overwatch-inspired level frames with laurels and stars, animated avatar borders, dynamic visual themes, and X/Y banner & GIF editing.",
      "feat.4.title": "Kinguin Deals Tracker",
      "feat.4.desc": "Browse verified lowest EUR prices, real discount percentages, and wishlist price tracking for PC digital keys directly from your library.",
      "feat.5.title": "Cross-Platform Social Presence",
      "feat.5.desc": "Share your unique friend code, organize contacts by launcher, showcase your top 4 games, and see who is online or playing in real time.",
      "feat.6.title": "Native, Lightweight & 7 Languages",
      "feat.6.desc": "Powered by Tauri and Rust for minimal memory footprint on Windows, local-first storage, and instant support in 7 languages.",

      "footer.copy": "Multibrary © 2026 · Built by ElColegaDevJr · Kinguin deal links may include affiliate partnerships at no extra cost to users.",
      "footer.privacy": "Privacy Policy",
      "footer.home": "Home",

      "privacy.metaTitle": "Privacy Policy — Multibrary",
      "privacy.metaDescription": "Privacy policy for Multibrary PC desktop launcher and multibrary.github.io: local library scanning, minimal Supabase telemetry, affiliate links, user rights, and contact.",
      "privacy.backHome": "← Back to Multibrary Home",
      "privacy.updated": "Last updated: December 2026",
      "privacy.title": "Privacy Policy",
      "privacy.intro": "Multibrary (desktop application for Windows and official website multibrary.github.io) is developed by ElColegaDevJr with a local-first architecture designed to respect your privacy.",
      "privacy.s1.title": "1. Local Game Library Scanning",
      "privacy.s1.body": "Detection of installed games (Steam, Epic Games, GOG, Battle.net, EA App, Ubisoft Connect, Xbox, and manually added executables) happens exclusively on your local Windows device.",
      "privacy.s1.item1": "Local file paths, executable names, playtime counters, and private game lists stay in your local app storage and are never uploaded to external servers or sold.",
      "privacy.s1.item2": "Custom local artwork (covers and banners) picked from your computer stays locally on your device unless you explicitly sign in and upload custom profile images.",
      "privacy.s2.title": "2. Minimal Telemetry & Cloud Services (Supabase)",
      "privacy.s2.body": "Multibrary uses Supabase strictly to operate optional cloud features and lightweight operational metrics:",
      "privacy.s2.item1": "Update & compatibility metrics: the app generates a random anonymous installation identifier stored locally and sends the app version and OS platform to Supabase so the developer can track launcher updates.",
      "privacy.s2.item2": "Aggregated deal click counts: basic click counters on external store offers without capturing personal browsing history.",
      "privacy.s2.item3": "Optional account sign-in (Google, Discord, or Steam): only used if you choose to authenticate to synchronize your public profile, friends list, and avatar/banner customization. Multibrary does not sell, rent, or transfer personal data to third-party data brokers.",
      "privacy.s3.title": "3. Affiliate & External Store Links",
      "privacy.s3.body": "Deal links displayed inside the application and on multibrary.github.io (such as Kinguin digital key deals via the Awin affiliate network) may include affiliate tracking parameters that earn a commission at zero extra cost to you. Clicking an external store or release link opens a third-party website governed by its own privacy policy.",
      "privacy.s4.title": "4. Public Release & Catalog Requests",
      "privacy.s4.body": "To check for application updates and fetch verified pricing catalogs, Multibrary performs read-only HTTPS requests to public GitHub endpoints (github.com and api.github.com). Standard technical connection headers (such as IP address handled by GitHub/Cloudflare infrastructure) apply only for delivering the requested content.",
      "privacy.s5.title": "5. User Rights & Developer Contact",
      "privacy.s5.body": "You can use Multibrary offline in guest mode at any time without creating an account. If you signed in with an optional cloud profile, you may request information about or deletion of your cloud profile data at any time via the official channels below:",
      "privacy.s5.emailLabel": "Developer email:",
      "privacy.s5.githubLabel": "Official developer profile:"
    },
    es: {
      "meta.title": "Multibrary — Lanzador Universal de PC y Ofertas en Kinguin",
      "meta.description": "Organiza tus juegos de Steam, Epic, GOG, Battle.net y Xbox en un solo lugar, controla tu backlog y descubre ofertas reales de claves digitales en Kinguin.",
      "header.badge": "Lanzador de Escritorio PC · v0.2.2",
      "header.langAria": "Seleccionar idioma",
      "hero.title": "Todos tus juegos de PC y ofertas de Kinguin en un solo lugar",
      "hero.subtitle": "Multibrary unifica tus bibliotecas de Steam, Epic Games, GOG, Battle.net y Xbox en un lanzador rápido y privado con control de backlog, actividad social en vivo y seguimiento de precios reales en EUR en Kinguin.",
      "hero.ctaDownload": "Descargar para Windows",
      "hero.ctaFeatures": "Explorar funciones",
      "download.store.label": "Descargar en Microsoft Store",
      "download.github.label": "Descargar en GitHub Releases",
      "download.channels.note": "Store vs. GitHub: La versión de Microsoft Store se actualiza automáticamente mediante Windows tras cada certificación, mientras que la de GitHub incluye el auto-updater instantáneo integrado.",

      "trust.virustotal": "0/60 detecciones — VirusTotal",
      "trust.sha_label": "SHA-256:",
      "trust.copy": "Copiar",
      "trust.copied": "¡Copiado!",
      "trust.guide_title": "¿Primera vez instalando en Windows? (Aviso SmartScreen)",
      "trust.guide_desc": "Al tratarse de un lanzador independiente recién compilado sin firma comercial de pago, Windows Defender SmartScreen muestra un aviso preventivo la primera vez.",
      "trust.step1": "Pulsa en \"Más información\" en la ventana azul de Windows.",
      "trust.step2": "Pulsa en \"Ejecutar de todas formas\" para completar la instalación.",

      "showcase.kicker": "Vista Previa de la App",
      "showcase.title": "Explora Multibrary por dentro",
      "showcase.subtitle": "Recorre las 12 capturas reales de la interfaz: biblioteca unificada, prestigio evolutivo, temas dinámicos y ofertas en Kinguin.",
      "showcase.prevAria": "Captura anterior",
      "showcase.nextAria": "Siguiente captura",
      "showcase.zoomHint": "Clic para ampliar",
      "showcase.closeAria": "Cerrar vista ampliada",

      "screen.1.title": "Biblioteca Unificada y Panel de Logros",
      "screen.1.desc": "Todos tus juegos de Steam, Epic, GOG, EA y Ubisoft en un solo lugar junto a tus logros y progreso en tiempo real.",
      "screen.2.title": "Perfil y Prestigio Evolutivo",
      "screen.2.desc": "Vitrina de juegos destacados, insignias, estadísticas globales y marco de nivel con laureles y estrellas tipo Overwatch.",
      "screen.3.title": "Rastreador de Ofertas Kinguin",
      "screen.3.desc": "Explora miles de ofertas verificadas, filtra por mayor descuento y guarda tus favoritos en tu lista de deseos.",
      "screen.4.title": "Red Social y Código de Amigo",
      "screen.4.desc": "Comparte tu código único, organiza tus contactos por lanzador y consulta quién está conectado en cada plataforma.",
      "screen.5.title": "Multilingüismo Nativo",
      "screen.5.desc": "Interfaz traducida al instante en 7 idiomas para una experiencia global sin barreras.",
      "screen.6.title": "Colección de Marcos de Avatar",
      "screen.6.desc": "Desbloquea y equipa decenas de marcos animados y temáticos subiendo de nivel o completando hitos.",
      "screen.7.title": "Estadísticas Detalladas de Colección",
      "screen.7.desc": "Analiza tus horas jugadas, distribución por tienda, tasa de logros y evolución de tu biblioteca.",
      "screen.8.title": "Editor de Banner Personalizado (X / Y y GIF)",
      "screen.8.desc": "Sube tus propias imágenes o GIFs animados y ajusta su encuadre exacto en los ejes X e Y.",
      "screen.9.title": "Marcos de Encuadre para Banner",
      "screen.9.desc": "Combina tus fondos con bordes y estructuras exclusivas sincronizadas con tu avatar.",
      "screen.10.title": "Buscador Instantáneo de Ofertas",
      "screen.10.desc": "Encuentra rebajas históricas como Cyberpunk 2077 al -75 % directamente desde el catálogo integrado.",
      "screen.11.title": "Temas Dinámicos: Pétalo Suave",
      "screen.11.desc": "Transforma toda la paleta visual del lanzador en tiempo real con estilos claros y suaves.",
      "screen.12.title": "Temas Dinámicos: Sakura Terciopelo",
      "screen.12.desc": "Personaliza el ambiente con acabados oscuros elegantes y acentos en contraste.",

      "feat.heading": "Todo lo que incluye Multibrary",
      "feat.subtitle": "Diseñado para unir tus tiendas de PC, proteger tu privacidad y sacar el máximo partido a tu colección.",
      "feat.1.title": "Biblioteca Unificada + GOG Local Sync",
      "feat.1.desc": "Organiza Steam, Epic, GOG, Battle.net, EA, Ubisoft y Xbox juntos con sincronización local segura de amigos, horas y logros de GOG Galaxy.",
      "feat.2.title": "Panel Lateral de Logros y Progreso en Vivo",
      "feat.2.desc": "Consulta estadísticas globales, tus 3 últimos logros desbloqueados (Multibrary, Steam y GOG), progreso de backlog y amigos en línea al instante.",
      "feat.3.title": "Marcos de Prestigio y Personalización Total",
      "feat.3.desc": "Marcos evolutivos tipo Overwatch con laureles y estrellas, marcos de avatar animados, temas visuales dinámicos y editor de banners y GIFs en X/Y.",
      "feat.4.title": "Rastreador de Ofertas Kinguin",
      "feat.4.desc": "Consulta precios mínimos verificados en EUR, porcentajes de descuento reales y seguimiento de ofertas para tu lista de deseos desde tu biblioteca.",
      "feat.5.title": "Presencia Social Multiplataforma",
      "feat.5.desc": "Comparte tu código único de amigo, organiza tus contactos por lanzador, destaca tus 4 juegos favoritos y mira quién juega en tiempo real.",
      "feat.6.title": "Nativo, Ligero y en 7 Idiomas",
      "feat.6.desc": "Desarrollado con Tauri y Rust para consumir el mínimo en Windows, con datos locales primero y traducción completa en 7 idiomas.",

      "footer.copy": "Multibrary © 2026 · Creado por ElColegaDevJr · Los enlaces de Kinguin pueden incluir afiliación sin coste adicional para el usuario.",
      "footer.privacy": "Política de privacidad",
      "footer.home": "Inicio",

      "privacy.metaTitle": "Política de privacidad — Multibrary",
      "privacy.metaDescription": "Política de privacidad de Multibrary y multibrary.github.io: escaneo local de bibliotecas, telemetría mínima en Supabase, enlaces de afiliado, derechos y contacto.",
      "privacy.backHome": "← Volver a la página principal de Multibrary",
      "privacy.updated": "Última actualización: Diciembre 2026",
      "privacy.title": "Política de privacidad",
      "privacy.intro": "Multibrary (aplicación de escritorio para Windows y web oficial multibrary.github.io) es desarrollada por ElColegaDevJr bajo una arquitectura local-first diseñada para proteger tu privacidad.",
      "privacy.s1.title": "1. Lectura local de bibliotecas de juegos",
      "privacy.s1.body": "El escaneo y detección de tus juegos instalados (Steam, Epic Games, GOG, Battle.net, EA App, Ubisoft Connect, Xbox y ejecutables .exe añadidos manualmente) se realiza exclusivamente en tu equipo:",
      "privacy.s1.item1": "No se suben rutas de archivos de tu PC, ubicaciones de ejecutables ni tus listas privadas de juegos instalados a servidores externos.",
      "privacy.s1.item2": "Las carátulas o banners locales seleccionados desde tu ordenador permanecen almacenados localmente, salvo las imágenes de perfil que subas de forma voluntaria tras iniciar sesión.",
      "privacy.s2.title": "2. Telemetría mínima y servicios en la nube (Supabase)",
      "privacy.s2.body": "Multibrary utiliza Supabase únicamente para habilitar funciones opcionales en la nube y métricas básicas de funcionamiento:",
      "privacy.s2.item1": "Comprobación de versión y actualizaciones: la aplicación genera un identificador aleatorio de instalación local y registra la versión activa del lanzador y sistema operativo para verificar la adopción de actualizaciones.",
      "privacy.s2.item2": "Métricas agregadas de clics en ofertas: conteo básico de salidas hacia ofertas de tiendas sin rastrear tu historial de navegación.",
      "privacy.s2.item3": "Inicio de sesión opcional (Google, Discord o Steam): solo se utiliza si decides crear o vincular una cuenta para sincronizar tu perfil, amigos o cosméticos. No vendemos ni cedemos datos personales a terceros.",
      "privacy.s3.title": "3. Enlaces de afiliado y tiendas externas",
      "privacy.s3.body": "Algunos enlaces de ofertas mostrados en Multibrary y en esta web (como claves digitales en Kinguin a través de la red de afiliación Awin) pueden incluir parámetros de afiliado que generan una comisión sin ningún coste adicional para ti. Al abrir estos enlaces accedes a sitios externos sujetos a sus propias políticas de privacidad.",
      "privacy.s4.title": "4. Consultas de lanzamientos y catálogo",
      "privacy.s4.body": "Para comprobar nuevas versiones del instalador y consultar catálogos públicos de precios, Multibrary realiza peticiones HTTPS de solo lectura a GitHub (github.com y api.github.com), sujetas únicamente al tratamiento técnico estándar necesario para entregar los archivos.",
      "privacy.s5.title": "5. Derechos del usuario y contacto del desarrollador",
      "privacy.s5.body": "Puedes utilizar Multibrary en modo invitado local sin iniciar sesión. Si utilizas una cuenta opcional en la nube, puedes solicitar información o la eliminación completa de tus datos de perfil en cualquier momento escribiendo a través de los canales oficiales:",
      "privacy.s5.emailLabel": "Correo de contacto:",
      "privacy.s5.githubLabel": "Perfil oficial del desarrollador:"
    },
    pt: {
      "meta.title": "Multibrary — Launcher Unificado para PC e Ofertas na Kinguin",
      "meta.description": "Organize seus jogos do Steam, Epic, GOG, Battle.net e Xbox em um só lugar, acompanhe seu backlog e encontre ofertas reais na Kinguin.",
      "header.badge": "Launcher de Desktop PC · v0.2.2",
      "header.langAria": "Selecionar idioma",
      "hero.title": "Todos os seus jogos de PC e ofertas da Kinguin em um só lugar",
      "hero.subtitle": "O Multibrary unifica suas bibliotecas do Steam, Epic Games, GOG, Battle.net e Xbox em um launcher rápido e focado em privacidade, com controle de backlog, presença social ao vivo e preços em EUR em tempo real na Kinguin.",
      "hero.ctaDownload": "Baixar para Windows",
      "hero.ctaFeatures": "Explorar recursos",
      "download.store.label": "Baixar na Microsoft Store",
      "download.github.label": "Baixar no GitHub Releases",
      "download.channels.note": "Store vs. GitHub: A versão da Microsoft Store atualiza automaticamente pelo Windows após cada certificação, enquanto a do GitHub inclui o atualizador automático instantâneo integrado.",

      "trust.virustotal": "0/60 detecções — VirusTotal",
      "trust.sha_label": "SHA-256:",
      "trust.copy": "Copiar",
      "trust.copied": "Copiado!",
      "trust.guide_title": "Primeira vez instalando no Windows? (Aviso do SmartScreen)",
      "trust.guide_desc": "Por ser um launcher independente recém-compilado sem certificado comercial pago, o Windows Defender SmartScreen exibe um aviso preventivo na primeira execução.",
      "trust.step1": "Clique em \"Mais informações\" na janela azul do Windows.",
      "trust.step2": "Clique em \"Executar assim mesmo\" para concluir a instalação.",

      "showcase.kicker": "Prévia do App",
      "showcase.title": "Explore o Multibrary por dentro",
      "showcase.subtitle": "Navegue por 12 capturas reais da interface: biblioteca unificada, prestígio evolutivo, temas dinâmicos e ofertas na Kinguin.",
      "showcase.prevAria": "Captura anterior",
      "showcase.nextAria": "Próxima captura",
      "showcase.zoomHint": "Clique para ampliar",
      "showcase.closeAria": "Fechar visualização",

      "screen.1.title": "Biblioteca Unificada e Painel de Conquistas",
      "screen.1.desc": "Todos os seus jogos do Steam, Epic, GOG, EA e Ubisoft em um só lugar junto com conquistas e progresso em tempo real.",
      "screen.2.title": "Perfil e Prestígio Evolutivo",
      "screen.2.desc": "Vitrine com seus jogos favoritos, insígnias, estatísticas globais e moldura de nível com louros e estrelas estilo Overwatch.",
      "screen.3.title": "Rastreador de Ofertas Kinguin",
      "screen.3.desc": "Explore milhares de ofertas verificadas, ordene pelo maior desconto e salve favoritos na sua lista de desejos.",
      "screen.4.title": "Rede Social e Código de Amigo",
      "screen.4.desc": "Compartilhe seu código exclusivo, organize contatos por launcher e veja quem está online em cada plataforma.",
      "screen.5.title": "Multilíngue Nativo em 7 Idiomas",
      "screen.5.desc": "Interface traduzida instantaneamente em 7 idiomas para uma experiência global sem barreiras.",
      "screen.6.title": "Coleção de Molduras de Avatar",
      "screen.6.desc": "Desbloqueie e equipe dezenas de molduras animadas e temáticas ao subir de nível e concluir marcos.",
      "screen.7.title": "Estatísticas Detalhadas da Coleção",
      "screen.7.desc": "Analise suas horas jogadas, distribuição por loja, taxa de conquistas e evolução da sua biblioteca.",
      "screen.8.title": "Editor de Banner Personalizado (X / Y e GIF)",
      "screen.8.desc": "Envie suas próprias imagens ou GIFs animados e ajuste o enquadramento exato nos eixos X e Y.",
      "screen.9.title": "Molduras de Contorno para Banner",
      "screen.9.desc": "Combine seus fundos com bordas e estruturas exclusivas sincronizadas com o seu avatar.",
      "screen.10.title": "Buscador Instantâneo de Ofertas",
      "screen.10.desc": "Encontre descontos históricos como Cyberpunk 2077 com 75% off diretamente no catálogo integrado.",
      "screen.11.title": "Temas Dinâmicos: Pétala Suave",
      "screen.11.desc": "Transforme toda a paleta visual do launcher em tempo real com estilos claros e suaves.",
      "screen.12.title": "Temas Dinâmicos: Sakura Veludo",
      "screen.12.desc": "Personalize o visual com acabamentos escuros elegantes e destaques em contraste.",

      "feat.heading": "Tudo o que o Multibrary oferece",
      "feat.subtitle": "Projetado para unir suas lojas de PC, proteger sua privacidade e valorizar sua coleção.",
      "feat.1.title": "Biblioteca Unificada + GOG Local Sync",
      "feat.1.desc": "Reúna Steam, Epic, GOG, Battle.net, EA, Ubisoft e Xbox com sincronização local segura de amigos, horas e conquistas do GOG Galaxy.",
      "feat.2.title": "Barra Lateral de Conquistas e Progresso",
      "feat.2.desc": "Acompanhe estatísticas globais, suas 3 conquistas mais recentes no Multibrary, Steam e GOG, contadores de backlog e amigos online.",
      "feat.3.title": "Molduras de Prestígio e Personalização Total",
      "feat.3.desc": "Molduras evolutivas estilo Overwatch com louros e estrelas, bordas animadas, temas dinâmicos e editor de banner e GIFs em X/Y.",
      "feat.4.title": "Rastreador de Ofertas Kinguin",
      "feat.4.desc": "Veja os menores preços verificados em EUR, descontos reais e alertas de preço da sua lista de desejos direto da biblioteca.",
      "feat.5.title": "Presença Social Multiplataforma",
      "feat.5.desc": "Compartilhe seu código de amigo único, organize contatos por launcher, destaque 4 títulos e acompanhe o que todos estão jogando.",
      "feat.6.title": "Nativo, Leve e em 7 Idiomas",
      "feat.6.desc": "Desenvolvido em Tauri e Rust para baixo consumo no Windows, armazenamento local-first e tradução completa em 7 idiomas.",

      "footer.copy": "Multibrary © 2026 · Desenvolvido por ElColegaDevJr · Links da Kinguin podem incluir parcerias de afiliados sem custo adicional para os usuários.",
      "footer.privacy": "Política de Privacidade",
      "footer.home": "Início"
    },
    fr: {
      "meta.title": "Multibrary — Lanceur PC Unifié & Bons Plans Kinguin",
      "meta.description": "Regroupez vos jeux Steam, Epic, GOG, Battle.net et Xbox au même endroit, gérez votre backlog et suivez les offres de clés PC sur Kinguin.",
      "header.badge": "Lanceur Bureau PC · v0.2.2",
      "header.langAria": "Choisir la langue",
      "hero.title": "Tous vos jeux PC et offres Kinguin au même endroit",
      "hero.subtitle": "Multibrary réunit vos bibliothèques Steam, Epic Games, GOG, Battle.net et Xbox dans un lanceur rapide et respectueux de votre vie privée, avec suivi de backlog, présence sociale en direct et tarifs EUR en temps réel sur Kinguin.",
      "hero.ctaDownload": "Télécharger pour Windows",
      "hero.ctaFeatures": "Découvrir les fonctionnalités",
      "download.store.label": "Télécharger sur Microsoft Store",
      "download.github.label": "Télécharger sur GitHub Releases",
      "download.channels.note": "Store vs GitHub : La version Microsoft Store se met à jour automatiquement via Windows après chaque certification, tandis que celle de GitHub inclut la mise à jour automatique instantanée intégrée.",

      "trust.virustotal": "0/60 détections — VirusTotal",
      "trust.sha_label": "SHA-256 :",
      "trust.copy": "Copier",
      "trust.copied": "Copié !",
      "trust.guide_title": "Première installation sous Windows ? (Avertissement SmartScreen)",
      "trust.guide_desc": "S'agissant d'un lanceur indépendant récemment compilé sans certificat commercial payant, Windows Defender SmartScreen affiche un message préventif au premier lancement.",
      "trust.step1": "Cliquez sur « Informations complémentaires » dans la fenêtre bleue de Windows.",
      "trust.step2": "Cliquez sur « Exécuter quand même » pour terminer l'installation.",

      "showcase.kicker": "Aperçu de l'Application",
      "showcase.title": "Découvrez Multibrary en images",
      "showcase.subtitle": "Parcourez 12 captures réelles de l'interface : bibliothèque unifiée, prestige évolutif, thèmes dynamiques et offres Kinguin.",
      "showcase.prevAria": "Capture précédente",
      "showcase.nextAria": "Capture suivante",
      "showcase.zoomHint": "Cliquer pour agrandir",
      "showcase.closeAria": "Fermer l'aperçu",

      "screen.1.title": "Bibliothèque Unifiée et Panneau de Succès",
      "screen.1.desc": "Tous vos jeux Steam, Epic, GOG, EA et Ubisoft au même endroit avec vos succès et votre progression en direct.",
      "screen.2.title": "Profil et Prestige Évolutif",
      "screen.2.desc": "Vitrine de vos jeux favoris, badges, statistiques globales et cadre de niveau évolutif à lauriers et étoiles façon Overwatch.",
      "screen.3.title": "Suivi des Offres Kinguin",
      "screen.3.desc": "Explorez des milliers d'offres vérifiées, triez par remise et enregistrez vos favoris dans votre liste de souhaits.",
      "screen.4.title": "Réseau Social et Code Ami",
      "screen.4.desc": "Partagez votre code unique, classez vos contacts par lanceur et voyez qui est connecté sur chaque plateforme.",
      "screen.5.title": "Multilinguisme Natif en 7 Langues",
      "screen.5.desc": "Interface traduite instantanément en 7 langues pour une expérience fluide partout dans le monde.",
      "screen.6.title": "Collection de Cadres d'Avatar",
      "screen.6.desc": "Débloquez et équipez des dizaines de cadres animés et thématiques en montant de niveau ou en relevant des défis.",
      "screen.7.title": "Statistiques Détaillées de Collection",
      "screen.7.desc": "Analysez vos heures de jeu, la répartition par boutique, le taux de succès et l'évolution de votre bibliothèque.",
      "screen.8.title": "Éditeur de Bannière Personnalisée (X / Y & GIF)",
      "screen.8.desc": "Importez vos propres images ou GIFs animés et ajustez précisément leur cadrage sur les axes X et Y.",
      "screen.9.title": "Cadres de Contour pour Bannière",
      "screen.9.desc": "Associez vos arrière-plans à des bordures et structures exclusives alignées avec votre avatar.",
      "screen.10.title": "Recherche Instantanée de Bons Plans",
      "screen.10.desc": "Trouvez des remises records comme Cyberpunk 2077 à -75 % directement depuis le catalogue intégré.",
      "screen.11.title": "Thèmes Dynamiques : Pétale Doux",
      "screen.11.desc": "Transformez toute la palette du lanceur en temps réel avec des styles clairs et apaisants.",
      "screen.12.title": "Thèmes Dynamiques : Sakura Velours",
      "screen.12.desc": "Personnalisez l'ambiance avec des finitions sombres élégantes et des accents lumineux contrastés.",

      "feat.heading": "Tout ce qu'intègre Multibrary",
      "feat.subtitle": "Conçu pour réunir vos boutiques PC, préserver votre vie privée et sublimer votre collection.",
      "feat.1.title": "Bibliothèque Unifiée + Sync Locale GOG",
      "feat.1.desc": "Regroupez Steam, Epic, GOG, Battle.net, EA, Ubisoft et Xbox avec synchronisation locale sécurisée des amis, heures et succès GOG Galaxy.",
      "feat.2.title": "Panneau Latéral Succès & Progression",
      "feat.2.desc": "Suivez vos statistiques globales, vos 3 derniers succès (Multibrary, Steam et GOG), votre backlog et vos amis en ligne en direct.",
      "feat.3.title": "Cadres Prestige & Personnalisation Totale",
      "feat.3.desc": "Cadres de niveau évolutifs à lauriers et étoiles, bordures animées, thèmes dynamiques et édition de bannières/GIFs en X/Y.",
      "feat.4.title": "Suivi des Offres Kinguin",
      "feat.4.desc": "Consultez les meilleurs prix EUR vérifiés, les vraies réductions et les alertes de liste de souhaits depuis votre bibliothèque.",
      "feat.5.title": "Présence Sociale Multi-Plateformes",
      "feat.5.desc": "Partagez votre code ami unique, organisez vos contacts par lanceur, mettez en avant 4 jeux et suivez les parties en direct.",
      "feat.6.title": "Natif, Léger et en 7 Langues",
      "feat.6.desc": "Propulsé par Tauri et Rust pour une empreinte mémoire minimale sous Windows, stockage local-first et traduction complète en 7 langues.",

      "footer.copy": "Multibrary © 2026 · Créé par ElColegaDevJr · Les liens Kinguin peuvent inclure des partenariats d'affiliation sans frais supplémentaires pour vous.",
      "footer.privacy": "Politique de confidentialité",
      "footer.home": "Accueil"
    },
    de: {
      "meta.title": "Multibrary — Einheitlicher PC-Launcher & Kinguin-Angebote",
      "meta.description": "Verwalte Steam-, Epic-, GOG-, Battle.net- und Xbox-Spiele an einem Ort, verfolge dein Backlog und entdecke aktuelle Kinguin-Keys.",
      "header.badge": "PC-Desktop-Launcher · v0.2.2",
      "header.langAria": "Sprache auswählen",
      "hero.title": "Alle deine PC-Spiele & Kinguin-Deals an einem Ort",
      "hero.subtitle": "Multibrary vereint deine Bibliotheken von Steam, Epic Games, GOG, Battle.net und Xbox in einem schnellen, datenschutzfreundlichen Desktop-Launcher mit Backlog-Tracking, Live-Freundesstatus und aktuellen EUR-Preisen auf Kinguin.",
      "hero.ctaDownload": "Für Windows herunterladen",
      "hero.ctaFeatures": "Funktionen entdecken",
      "download.store.label": "Im Microsoft Store laden",
      "download.github.label": "Über GitHub Releases laden",
      "download.channels.note": "Store vs. GitHub: Die Microsoft-Store-Version wird nach jeder Zertifizierung automatisch über Windows aktualisiert, während die GitHub-Version den sofortigen integrierten Auto-Updater enthält.",

      "trust.virustotal": "0/60 Erkennungen — VirusTotal",
      "trust.sha_label": "SHA-256:",
      "trust.copy": "Kopieren",
      "trust.copied": "Kopiert!",
      "trust.guide_title": "Erste Installation unter Windows? (SmartScreen-Hinweis)",
      "trust.guide_desc": "Da es sich um einen frisch kompilierten, unabhängigen Launcher ohne kostenpflichtiges kommerzielles Zertifikat handelt, zeigt Windows Defender SmartScreen beim ersten Start einen Warnhinweis an.",
      "trust.step1": "Klicke im blauen Windows-Fenster auf „Weitere Informationen“.",
      "trust.step2": "Klicke auf „Trotzdem ausführen“, um die Installation abzuschließen.",

      "showcase.kicker": "App-Vorschau",
      "showcase.title": "Entdecke Multibrary im Detail",
      "showcase.subtitle": "Sieh dir 12 echte Screenshots der Oberfläche an: vereinte Bibliothek, Prestige-Ränge, dynamische Themes und Kinguin-Angebote.",
      "showcase.prevAria": "Vorheriger Screenshot",
      "showcase.nextAria": "Nächster Screenshot",
      "showcase.zoomHint": "Zum Vergrößern klicken",
      "showcase.closeAria": "Großansicht schließen",

      "screen.1.title": "Vereinte Bibliothek & Erfolge-Seitenleiste",
      "screen.1.desc": "Alle deine Spiele von Steam, Epic, GOG, EA und Ubisoft vereint neben deinen Live-Erfolgen und deinem Fortschritt.",
      "screen.2.title": "Profil & Progressives Prestige-System",
      "screen.2.desc": "Präsentiere Lieblingsspiele, Abzeichen, Gesamtstatistiken und Levelrahmen mit Lorbeeren und Sternen im Overwatch-Stil.",
      "screen.3.title": "Kinguin-Angebots-Tracker",
      "screen.3.desc": "Durchsuche tausende geprüfte Deals, filtere nach höchstem Rabatt und speichere Favoriten auf deiner Wunschliste.",
      "screen.4.title": "Soziales Netzwerk & Freundescode",
      "screen.4.desc": "Teile deinen einzigartigen Code, sortiere Kontakte nach Launcher und sieh, wer auf welcher Plattform online ist.",
      "screen.5.title": "Native Mehrsprachigkeit (7 Sprachen)",
      "screen.5.desc": "Sofort in 7 Sprachen übersetzte Oberfläche für ein grenzenloses PC-Gaming-Erlebnis.",
      "screen.6.title": "Avatar-Rahmen-Sammlung",
      "screen.6.desc": "Schalte dutzende animierte und thematische Rahmen durch Stufenaufstiege und Meilensteine frei.",
      "screen.7.title": "Detaillierte Sammlungsstatistiken",
      "screen.7.desc": "Analysiere Spielstunden, Shop-Verteilung, Erfolgsquote und Entwicklung deiner gesamten Bibliothek.",
      "screen.8.title": "Banner-Editor (X / Y & animierte GIFs)",
      "screen.8.desc": "Lade eigene Bilder oder animierte GIFs hoch und richte sie präzise auf der X- und Y-Achse aus.",
      "screen.9.title": "Exklusive Banner-Konturrahmen",
      "screen.9.desc": "Kombiniere eigene Hintergründe mit exklusiven Rahmen, die exakt auf deinen Avatar abgestimmt sind.",
      "screen.10.title": "Sofortige Angebots-Suche",
      "screen.10.desc": "Finde historische Rabatte wie Cyberpunk 2077 mit -75 % direkt im integrierten Deal-Katalog.",
      "screen.11.title": "Dynamische Themes: Sanfte Blüte",
      "screen.11.desc": "Passe die komplette Farbpalette des Launchers in Echtzeit mit hellen, sanften Tönen an.",
      "screen.12.title": "Dynamische Themes: Samt-Sakura",
      "screen.12.desc": "Gestalte deinen Launcher mit edlen dunklen Oberflächen und kontrastreichen Leuchtakzenten.",

      "feat.heading": "Alles, was in Multibrary steckt",
      "feat.subtitle": "Entwickelt, um PC-Stores zu vereinen, deine Privatsphäre zu schützen und deine Sammlung perfekt zu präsentieren.",
      "feat.1.title": "Vereinte Bibliothek + GOG Local Sync",
      "feat.1.desc": "Verwalte Steam, Epic, GOG, Battle.net, EA, Ubisoft und Xbox gemeinsam – inklusive sicherem lokalem GOG-Galaxy-Sync für Freunde, Stunden & Erfolge.",
      "feat.2.title": "Live-Seitenleiste für Erfolge & Fortschritt",
      "feat.2.desc": "Behalte Gesamtstatistiken, deine 3 neuesten Erfolge (Multibrary, Steam & GOG), Backlog-Status und Online-Freunde stets im Blick.",
      "feat.3.title": "Prestige-Rahmen & volle Personalisierung",
      "feat.3.desc": "Wachsende Levelrahmen im Overwatch-Stil mit Lorbeeren & Sternen, animierte Avatar-Ränder, dynamische Themes und X/Y-Banner- & GIF-Editor.",
      "feat.4.title": "Kinguin-Angebots-Tracker",
      "feat.4.desc": "Entdecke geprüfte EUR-Bestpreise, echte Rabatte und Wunschlisten-Preisverfolgung direkt in deiner Desktop-Bibliothek.",
      "feat.5.title": "Plattformübergreifende Präsenz",
      "feat.5.desc": "Teile deinen Freundescode, sortiere Kontakte nach Launcher, zeige deine Top-4-Spiele im Schaukasten und verfolge Live-Aktivitäten.",
      "feat.6.title": "Nativ, Leichtgewichtig & in 7 Sprachen",
      "feat.6.desc": "Mit Tauri und Rust für minimalen RAM-Bedarf unter Windows gebaut, Local-First-Daten und vollständige Unterstützung für 7 Sprachen.",

      "footer.copy": "Multibrary © 2026 · Entwickelt von ElColegaDevJr · Kinguin-Links können Affiliate-Partnerschaften ohne Mehrkosten für dich enthalten.",
      "footer.privacy": "Datenschutzerklärung",
      "footer.home": "Startseite"
    },
    it: {
      "meta.title": "Multibrary — Launcher PC Unificato e Offerte Kinguin",
      "meta.description": "Organizza i tuoi giochi Steam, Epic, GOG, Battle.net e Xbox in un unico posto, gestisci il backlog e scopri offerte reali su Kinguin.",
      "header.badge": "Launcher Desktop PC · v0.2.2",
      "header.langAria": "Seleziona la lingua",
      "hero.title": "Tutti i tuoi giochi PC e le offerte Kinguin in un unico posto",
      "hero.subtitle": "Multibrary unifica le tue librerie Steam, Epic Games, GOG, Battle.net e Xbox in un launcher veloce e attento alla privacy, con gestione del backlog, presenza social dal vivo e prezzi in EUR aggiornati su Kinguin.",
      "hero.ctaDownload": "Scarica per Windows",
      "hero.ctaFeatures": "Esplora le funzioni",
      "download.store.label": "Scarica da Microsoft Store",
      "download.github.label": "Scarica da GitHub Releases",
      "download.channels.note": "Store vs. GitHub: La versione di Microsoft Store si aggiorna automaticamente tramite Windows dopo ogni certificazione, mentre quella di GitHub include l'auto-updater istantaneo integrato.",

      "trust.virustotal": "0/60 rilevamenti — VirusTotal",
      "trust.sha_label": "SHA-256:",
      "trust.copy": "Copia",
      "trust.copied": "Copiato!",
      "trust.guide_title": "Prima installazione su Windows? (Avviso SmartScreen)",
      "trust.guide_desc": "Trattandosi di un launcher indipendente appena compilato senza firma commerciale a pagamento, Windows Defender SmartScreen mostra un avviso preventivo al primo avvio.",
      "trust.step1": "Clicca su \"Ulteriori informazioni\" nella finestra blu di Windows.",
      "trust.step2": "Clicca su \"Esegui comunque\" per completare l'installazione.",

      "showcase.kicker": "Anteprima dell'App",
      "showcase.title": "Esplora Multibrary da vicino",
      "showcase.subtitle": "Sfoglia 12 schermate reali dell'interfaccia: libreria unificata, prestigio evolutivo, temi dinamici e offerte Kinguin.",
      "showcase.prevAria": "Schermata precedente",
      "showcase.nextAria": "Schermata successiva",
      "showcase.zoomHint": "Clicca per ingrandire",
      "showcase.closeAria": "Chiudi anteprima",

      "screen.1.title": "Libreria Unificata e Pannello Obiettivi",
      "screen.1.desc": "Tutti i tuoi giochi Steam, Epic, GOG, EA e Ubisoft in un unico posto insieme a obiettivi e progressi in tempo reale.",
      "screen.2.title": "Profilo e Prestigio Evolutivo",
      "screen.2.desc": "Vetrina dei titoli in evidenza, stemmi, statistiche globali e cornice di livello con allori e stelle in stile Overwatch.",
      "screen.3.title": "Tracker Offerte Kinguin",
      "screen.3.desc": "Esplora migliaia di offerte verificate, ordina per sconto maggiore e salva i preferiti nella lista dei desideri.",
      "screen.4.title": "Rete Social e Codice Amico",
      "screen.4.desc": "Condividi il tuo codice univoco, organizza i contatti per launcher e scopri chi è online su ogni piattaforma.",
      "screen.5.title": "Multilinguismo Nativo in 7 Lingue",
      "screen.5.desc": "Interfaccia tradotta all'istante in 7 lingue per un'esperienza globale senza barriere.",
      "screen.6.title": "Collezione di Cornici Avatar",
      "screen.6.desc": "Sblocca ed equipaggia decine di cornici animate e tematiche salendo di livello o completando traguardi.",
      "screen.7.title": "Statistiche Dettagliate della Collezione",
      "screen.7.desc": "Analizza ore di gioco, distribuzione per store, percentuale di obiettivi e crescita della libreria.",
      "screen.8.title": "Editor Banner Personalizzato (X / Y e GIF)",
      "screen.8.desc": "Carica immagini personalizzate o GIF animate e regola con precisione l'inquadratura sugli assi X e Y.",
      "screen.9.title": "Cornici Perimetrali per Banner",
      "screen.9.desc": "Abbina i tuoi sfondi a bordi e strutture esclusive sincronizzate perfettamente con l'avatar.",
      "screen.10.title": "Motore di Ricerca Offerte Istantaneo",
      "screen.10.desc": "Scopri sconti storici come Cyberpunk 2077 al -75 % direttamente dal catalogo integrato.",
      "screen.11.title": "Temi Dinamici: Petalo Morbido",
      "screen.11.desc": "Trasforma l'intera palette del launcher in tempo reale con stili chiari, puliti e rilassanti.",
      "screen.12.title": "Temi Dinamici: Sakura Velluto",
      "screen.12.desc": "Personalizza l'ambiente con finiture scure eleganti e accenti luminosi ad alto contrasto.",

      "feat.heading": "Tutto ciò che offre Multibrary",
      "feat.subtitle": "Progettato per unire i tuoi store PC, proteggere la privacy e valorizzare la tua collezione.",
      "feat.1.title": "Libreria Unificata + GOG Local Sync",
      "feat.1.desc": "Gestisci Steam, Epic, GOG, Battle.net, EA, Ubisoft e Xbox insieme con sincronizzazione locale sicura di amici, ore e obiettivi GOG Galaxy.",
      "feat.2.title": "Barra Laterale Obiettivi e Progressi Live",
      "feat.2.desc": "Controlla statistiche globali, gli ultimi 3 obiettivi sbloccati (Multibrary, Steam e GOG), backlog e amici online in un colpo d'occhio.",
      "feat.3.title": "Cornici Prestigio e Personalizzazione Totale",
      "feat.3.desc": "Cornici di livello progressive stile Overwatch con allori e stelle, bordi animati, temi dinamici ed editor banner/GIF su X e Y.",
      "feat.4.title": "Tracker Offerte Kinguin",
      "feat.4.desc": "Consulta i prezzi minimi in EUR verificati, gli sconti reali e il monitoraggio della lista desideri direttamente dalla libreria.",
      "feat.5.title": "Presenza Social Multipiattaforma",
      "feat.5.desc": "Condividi il codice amico, organizza i contatti per launcher, metti in mostra 4 giochi in bacheca e segui le partite dal vivo.",
      "feat.6.title": "Nativo, Leggero e in 7 Lingue",
      "feat.6.desc": "Realizzato con Tauri e Rust per un consumo minimo su Windows, archiviazione local-first e supporto completo in 7 lingue.",

      "footer.copy": "Multibrary © 2026 · Creato da ElColegaDevJr · I link verso Kinguin possono includere affiliazioni senza costi aggiuntivi per l'utente.",
      "footer.privacy": "Informativa sulla privacy",
      "footer.home": "Home"
    },
    ja: {
      "meta.title": "Multibrary — 統合PCゲームランチャー＆Kinguinセール情報",
      "meta.description": "Steam・Epic・GOG・Battle.net・XboxのPCゲームを一元管理し、積みゲー整理やKinguinのリアルタイム割引情報をチェック。",
      "header.badge": "PCデスクトップランチャー · v0.2.2",
      "header.langAria": "言語を選択",
      "hero.title": "すべてのPCゲームとKinguinのセールをひとつの場所に",
      "hero.subtitle": "MultibraryはSteam、Epic Games、GOG、Battle.net、Xboxのライブラリを高速でプライバシー重視のデスクトップランチャーに統合し、積みゲー管理・フレンドのリアルタイム状況・Kinguinの最新ユーロ価格を提供します。",
      "hero.ctaDownload": "Windows版をダウンロード",
      "hero.ctaFeatures": "機能を見る",
      "download.store.label": "Microsoft Store で入手",
      "download.github.label": "GitHub Releases からダウンロード",
      "download.channels.note": "Store版とGitHub版の違い：Microsoft Store版は審査完了後にWindows経由で自動更新され、GitHub版には即座に更新できる内蔵オートアップデーターが含まれます。",

      "trust.virustotal": "0/60 検出なし — VirusTotal",
      "trust.sha_label": "SHA-256:",
      "trust.copy": "コピー",
      "trust.copied": "コピー完了!",
      "trust.guide_title": "Windowsで初めてインストールする場合（SmartScreen通知）",
      "trust.guide_desc": "有償の商用署名証明書を持たない独立開発・新規ビルドのランチャーであるため、初回起動時にWindows Defender SmartScreenの保護警告が表示される場合があります。",
      "trust.step1": "Windowsの青い警告ウィンドウで「詳細情報」をクリックします。",
      "trust.step2": "「実行」をクリックしてインストールを完了してください。",

      "showcase.kicker": "アプリプレビュー",
      "showcase.title": "Multibraryの画面をチェック",
      "showcase.subtitle": "統合ライブラリ、進化するプレステージ枠、ダイナミックテーマ、Kinguinセールなど12枚の実機スクリーンショットをご覧いただけます。",
      "showcase.prevAria": "前のスクリーンショット",
      "showcase.nextAria": "次のスクリーンショット",
      "showcase.zoomHint": "クリックして拡大",
      "showcase.closeAria": "拡大表示を閉じる",

      "screen.1.title": "統合ライブラリ＆実績サイドバー",
      "screen.1.desc": "Steam・Epic・GOG・EA・Ubisoftのゲームとリアルタイムの実績・進捗状況をひと目で管理できます。",
      "screen.2.title": "プロフィール＆進化型プレステージ枠",
      "screen.2.desc": "お気に入り作品ショーケース、バッジ、総合統計に加え、月桂樹と星が成長するOverwatch風レベル枠を搭載。",
      "screen.3.title": "Kinguinセールトラッカー",
      "screen.3.desc": "数千件の検証済みセールを閲覧し、割引率順で並び替えたりウィッシュリストへ保存したりできます。",
      "screen.4.title": "ソーシャル＆フレンドコード",
      "screen.4.desc": "専用フレンドコードを共有し、ランチャー別にフレンドを整理して各プラットフォームのオンライン状況を確認できます。",
      "screen.5.title": "7言語ネイティブ対応",
      "screen.5.desc": "7つの言語へ瞬時に切り替え可能。国や地域を問わず快適なPCゲーム環境を実現します。",
      "screen.6.title": "アバターフレーム・コレクション",
      "screen.6.desc": "レベルアップや実績達成で、数十種類のアニメーション枠・テーマ枠をアンロックして装備できます。",
      "screen.7.title": "詳細なコレクション統計",
      "screen.7.desc": "総プレイ時間、ストア別の内訳、実績達成率、ライブラリの推移をグラフで分析できます。",
      "screen.8.title": "カスタムバナー編集 (X / Y・GIF対応)",
      "screen.8.desc": "お好みの画像やアニメーションGIFをアップロードし、X軸・Y軸の位置を細かく調整できます。",
      "screen.9.title": "バナー外周フレーム",
      "screen.9.desc": "カスタム背景とアバターにシームレスに連動する限定アニメーション枠を組み合わせられます。",
      "screen.10.title": "高速セール検索",
      "screen.10.desc": "内蔵カタログから『サイバーパンク2077』75%OFFなどの大幅割引をすぐに見つけられます。",
      "screen.11.title": "ダイナミックテーマ：ソフトペタル",
      "screen.11.desc": "明るく柔らかなライトテーマへランチャー全体の配色をリアルタイムで切り替えます。",
      "screen.12.title": "ダイナミックテーマ：ベルベット桜",
      "screen.12.desc": "上品なダーク仕上げとコントラストの効いたアクセントカラーで空間を彩ります。",

      "feat.heading": "Multibraryに搭載された主な機能",
      "feat.subtitle": "複数ストアの統合、ローカル重視のプライバシー、そしてコレクション体験を高めるために設計されました。",
      "feat.1.title": "統合ライブラリ + GOGローカル同期",
      "feat.1.desc": "Steam・Epic・GOG・Battle.net・EA・Ubisoft・Xboxを一元管理。ローカルGOG Galaxy DBからフレンド・プレイ時間・実績も安全に同期。",
      "feat.2.title": "実績＆進捗ライブサイドバー",
      "feat.2.desc": "総合統計、Multibrary・Steam・GOGの最新解除実績3件、積みゲー進捗、オンラインフレンドを常に表示します。",
      "feat.3.title": "プレステージ枠＆自在なカスタマイズ",
      "feat.3.desc": "月桂樹と星が増えるレベル枠、アニメーションアバター枠、動的テーマ、X/Y調整対応のバナー・GIF編集を備えています。",
      "feat.4.title": "Kinguinセールトラッカー",
      "feat.4.desc": "検証済みのEUR最安価格、実際の割引率、ウィッシュリストの価格追跡をライブラリから直接確認できます。",
      "feat.5.title": "マルチプラットフォーム・ソーシャル",
      "feat.5.desc": "専用フレンドコードでつながり、ランチャーごとに整理。お気に入り4作品の展示やリアルタイムプレイ状況共有が可能です。",
      "feat.6.title": "ネイティブ軽量設計・7言語対応",
      "feat.6.desc": "TauriとRustによる省メモリ動作、ローカルファースト設計、そして7言語の完全ローカライズに対応しています。",

      "footer.copy": "Multibrary © 2026 · Developed by ElColegaDevJr · Kinguinのリンクにはユーザー負担なしのアフィリエイトが含まれる場合があります。",
      "footer.privacy": "プライバシーポリシー",
      "footer.home": "ホーム"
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

  var LATEST_RELEASE_API_URL =
    "https://api.github.com/repos/ElColegaDevJr/multibrary-releases/releases/latest";
  var ALLOWED_RELEASE_DOWNLOAD_PREFIX =
    "https://github.com/ElColegaDevJr/multibrary-releases/releases/download/";
  var activeReleaseTag = "v0.2.2";

  function getPageMeta(dict) {
    var pageType = document.documentElement.getAttribute("data-page");
    var enDict = TRANSLATIONS.en;
    if (pageType === "privacy") {
      return {
        title: dict["privacy.metaTitle"] || enDict["privacy.metaTitle"],
        description: dict["privacy.metaDescription"] || enDict["privacy.metaDescription"]
      };
    }
    return {
      title: dict["meta.title"] || enDict["meta.title"],
      description: dict["meta.description"] || enDict["meta.description"]
    };
  }

  function applyTranslations(lang, persist) {
    var active = TRANSLATIONS[lang] ? lang : "en";
    var dict = TRANSLATIONS[active];
    var enDict = TRANSLATIONS.en;
    var pageMeta = getPageMeta(dict);
    document.documentElement.lang = active;
    document.title = pageMeta.title;

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", pageMeta.description);
    }

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute("data-i18n");
      var textVal = key ? dict[key] || enDict[key] : null;
      if (textVal) {
        if (key === "header.badge" && activeReleaseTag) {
          textVal = textVal.replace(/v\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?/i, activeReleaseTag);
        }
        el.textContent = textVal;
      }
    }

    var altNodes = document.querySelectorAll("[data-i18n-alt]");
    for (var j = 0; j < altNodes.length; j++) {
      var img = altNodes[j];
      var altKey = img.getAttribute("data-i18n-alt");
      if (altKey && dict[altKey]) {
        img.setAttribute("alt", dict[altKey]);
      }
    }

    var ariaMap = [
      ["showcase-prev", "showcase.prevAria"],
      ["showcase-next", "showcase.nextAria"],
      ["lightbox-prev", "showcase.prevAria"],
      ["lightbox-next", "showcase.nextAria"],
      ["lightbox-close", "showcase.closeAria"]
    ];
    for (var a = 0; a < ariaMap.length; a++) {
      var btn = document.getElementById(ariaMap[a][0]);
      var ariaKey = ariaMap[a][1];
      if (btn && dict[ariaKey]) {
        btn.setAttribute("aria-label", dict[ariaKey]);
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

  function initShowcase() {
    var stage = document.getElementById("showcase-stage");
    if (!stage) return;

    var slides = stage.querySelectorAll(".showcase-slide");
    var thumbsContainer = document.getElementById("showcase-thumbs");
    var thumbs = thumbsContainer
      ? thumbsContainer.querySelectorAll(".showcase-thumb")
      : [];
    var total = slides.length;
    if (!total) return;

    var prevBtn = document.getElementById("showcase-prev");
    var nextBtn = document.getElementById("showcase-next");
    var capTitle = document.getElementById("showcase-caption-title");
    var capDesc = document.getElementById("showcase-caption-desc");
    var counterEl = document.getElementById("showcase-counter");

    var lightbox = document.getElementById("showcase-lightbox");
    var lbImg = document.getElementById("lightbox-img");
    var lbTitle = document.getElementById("lightbox-title");
    var lbDesc = document.getElementById("lightbox-desc");
    var lbCounter = document.getElementById("lightbox-counter");
    var lbPrev = document.getElementById("lightbox-prev");
    var lbNext = document.getElementById("lightbox-next");
    var lbClose = document.getElementById("lightbox-close");

    var activeIndex = 0;

    function getActiveDict() {
      var currentLang = document.documentElement.lang || "en";
      return TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    }

    function syncCaptions() {
      var num = activeIndex + 1;
      var titleKey = "screen." + num + ".title";
      var descKey = "screen." + num + ".desc";
      var dict = getActiveDict();
      var counterText = num + " / " + total;

      if (capTitle) {
        capTitle.setAttribute("data-i18n", titleKey);
        capTitle.textContent = dict[titleKey] || "";
      }
      if (capDesc) {
        capDesc.setAttribute("data-i18n", descKey);
        capDesc.textContent = dict[descKey] || "";
      }
      if (counterEl) counterEl.textContent = counterText;

      if (lbTitle) {
        lbTitle.setAttribute("data-i18n", titleKey);
        lbTitle.textContent = dict[titleKey] || "";
      }
      if (lbDesc) {
        lbDesc.setAttribute("data-i18n", descKey);
        lbDesc.textContent = dict[descKey] || "";
      }
      if (lbCounter) lbCounter.textContent = counterText;
      if (lbImg) {
        lbImg.setAttribute("src", "assets/screens/" + num + ".jpg");
        lbImg.setAttribute("alt", dict[titleKey] || "");
      }
    }

    function setActiveSlide(nextIndex) {
      activeIndex = ((nextIndex % total) + total) % total;
      var prevIndex = (activeIndex - 1 + total) % total;
      var nextIdx = (activeIndex + 1) % total;

      for (var i = 0; i < total; i++) {
        var slide = slides[i];
        slide.classList.remove("is-active", "is-prev", "is-next");
        if (i === activeIndex) {
          slide.classList.add("is-active");
          slide.setAttribute("tabindex", "0");
          var img = slide.querySelector("img");
          if (img && img.hasAttribute("loading")) {
            img.removeAttribute("loading");
          }
        } else if (i === prevIndex) {
          slide.classList.add("is-prev");
          slide.setAttribute("tabindex", "0");
        } else if (i === nextIdx) {
          slide.classList.add("is-next");
          slide.setAttribute("tabindex", "0");
        } else {
          slide.setAttribute("tabindex", "-1");
        }
      }

      for (var t = 0; t < thumbs.length; t++) {
        var isSel = t === activeIndex;
        thumbs[t].classList.toggle("is-active", isSel);
        thumbs[t].setAttribute("aria-selected", isSel ? "true" : "false");
      }

      syncCaptions();
    }

    function openLightbox() {
      if (!lightbox) return;
      syncCaptions();
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      if (document.body) document.body.classList.add("lightbox-open");
      if (lbClose) lbClose.focus();
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      if (document.body) document.body.classList.remove("lightbox-open");
    }

    for (var s = 0; s < total; s++) {
      (function (idx) {
        var el = slides[idx];
        el.addEventListener("click", function () {
          if (idx === activeIndex) {
            openLightbox();
          } else {
            setActiveSlide(idx);
          }
        });
        el.addEventListener("keydown", function (ev) {
          if (ev.key === "Enter" || ev.key === " ") {
            ev.preventDefault();
            if (idx === activeIndex) {
              openLightbox();
            } else {
              setActiveSlide(idx);
            }
          }
        });
      })(s);
    }

    for (var k = 0; k < thumbs.length; k++) {
      (function (idx) {
        thumbs[idx].addEventListener("click", function () {
          setActiveSlide(idx);
        });
      })(k);
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        setActiveSlide(activeIndex - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        setActiveSlide(activeIndex + 1);
      });
    }
    if (lbPrev) {
      lbPrev.addEventListener("click", function () {
        setActiveSlide(activeIndex - 1);
      });
    }
    if (lbNext) {
      lbNext.addEventListener("click", function () {
        setActiveSlide(activeIndex + 1);
      });
    }
    if (lbClose) {
      lbClose.addEventListener("click", closeLightbox);
    }
    if (lightbox) {
      lightbox.addEventListener("click", function (ev) {
        if (ev.target === lightbox) closeLightbox();
      });
    }

    document.addEventListener("keydown", function (ev) {
      var lbOpen = lightbox && lightbox.classList.contains("is-open");
      if (lbOpen && ev.key === "Escape") {
        closeLightbox();
        return;
      }
      if (lbOpen && ev.key === "ArrowLeft") {
        ev.preventDefault();
        setActiveSlide(activeIndex - 1);
      } else if (lbOpen && ev.key === "ArrowRight") {
        ev.preventDefault();
        setActiveSlide(activeIndex + 1);
      }
    });

    setActiveSlide(0);
  }

  function initTrustVerification() {
    var copyBtn = document.getElementById("copy-sha-btn");
    var shaEl = document.getElementById("release-sha256");
    var copyLabel = document.getElementById("copy-sha-label");
    if (!copyBtn || !shaEl || !copyLabel) return;

    var resetTimer = null;

    function getActiveDict() {
      var currentLang = document.documentElement.lang || "en";
      return TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    }

    function markCopied() {
      var dict = getActiveDict();
      copyBtn.classList.add("is-copied");
      copyLabel.setAttribute("data-i18n", "trust.copied");
      copyLabel.textContent = dict["trust.copied"] || "Copied!";
      if (resetTimer !== null && typeof clearTimeout === "function") {
        clearTimeout(resetTimer);
      }
      resetTimer = setTimeout(function () {
        var latestDict = getActiveDict();
        copyBtn.classList.remove("is-copied");
        copyLabel.setAttribute("data-i18n", "trust.copy");
        copyLabel.textContent = latestDict["trust.copy"] || "Copy";
      }, 1800);
    }

    function fallbackCopy(text) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.className = "sr-only-copy";
      document.body.appendChild(ta);
      ta.select();
      try {
        if (document.execCommand("copy")) {
          markCopied();
        }
      } catch (_) {}
      document.body.removeChild(ta);
    }

    copyBtn.addEventListener("click", function () {
      var hashText = (shaEl.textContent || "").trim();
      if (!hashText) return;
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(hashText).then(markCopied, function () {
          fallbackCopy(hashText);
        });
      } else {
        fallbackCopy(hashText);
      }
    });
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
  document.title = getPageMeta(TRANSLATIONS[initialLang]).title;

  window.__multibraryI18n = {
    supported: SUPPORTED,
    translations: TRANSLATIONS,
    initialLang: initialLang,
    apply: applyTranslations
  };

  function isMsiDownloadAssetName(rawName) {
    if (typeof rawName !== "string") return false;
    var lower = rawName.trim().toLowerCase();
    return lower.endsWith(".msi") && !lower.endsWith(".sig");
  }

  function applyLatestReleaseMetadata(data) {
    if (!data || typeof data !== "object") return;

    var rawTag = typeof data.tag_name === "string" ? data.tag_name.trim() : "";
    if (/^v?\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/i.test(rawTag)) {
      activeReleaseTag = rawTag.charAt(0).toLowerCase() === "v" ? rawTag : "v" + rawTag;
      var currentLang = document.documentElement.lang || initialLang || "en";
      var dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
      var badgeEl =
        document.getElementById("header-version-badge") ||
        document.querySelector('[data-i18n="header.badge"]');
      if (badgeEl && dict["header.badge"]) {
        badgeEl.textContent = dict["header.badge"].replace(
          /v\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?/i,
          activeReleaseTag
        );
      }
    }

    var rawReleaseUrl = typeof data.html_url === "string" ? data.html_url.trim() : "";
    var githubChannelBtn = document.getElementById("download-github-btn");
    if (
      githubChannelBtn &&
      rawReleaseUrl.indexOf("https://github.com/ElColegaDevJr/multibrary-releases/releases/tag/") === 0
    ) {
      githubChannelBtn.setAttribute("href", rawReleaseUrl);
    }

    var assets = Array.isArray(data.assets) ? data.assets : [];
    var msiAsset = null;
    for (var i = 0; i < assets.length; i++) {
      var candidate = assets[i];
      if (!candidate || typeof candidate !== "object") continue;
      if (isMsiDownloadAssetName(candidate.name)) {
        msiAsset = candidate;
        break;
      }
    }

    if (!msiAsset) return;

    var downloadUrl =
      typeof msiAsset.browser_download_url === "string"
        ? msiAsset.browser_download_url.trim()
        : "";
    var downloadBtn = document.getElementById("hero-download-btn");
    if (
      downloadBtn &&
      downloadUrl.indexOf(ALLOWED_RELEASE_DOWNLOAD_PREFIX) === 0
    ) {
      downloadBtn.setAttribute("href", downloadUrl);
    }

    var rawDigest = typeof msiAsset.digest === "string" ? msiAsset.digest.trim() : "";
    var shaMatch = /^sha256:([0-9a-f]{64})$/i.exec(rawDigest);
    if (shaMatch) {
      var shaHex = shaMatch[1].toLowerCase();
      var shaEl = document.getElementById("release-sha256");
      if (shaEl) {
        shaEl.textContent = shaHex;
        shaEl.setAttribute("title", shaHex);
      }
      var vtLink = document.getElementById("vt-report-link");
      if (vtLink) {
        vtLink.setAttribute(
          "href",
          "https://www.virustotal.com/gui/file/" + shaHex
        );
      }
    }
  }

  function initLatestReleaseResolver() {
    if (typeof fetch !== "function") return;
    try {
      fetch(LATEST_RELEASE_API_URL, {
        headers: { Accept: "application/vnd.github+json" }
      })
        .then(function (res) {
          if (!res || !res.ok) return null;
          return res.json();
        })
        .then(function (payload) {
          if (payload) {
            applyLatestReleaseMetadata(payload);
          }
        })
        .catch(function () {
          // Keep static v0.2.2 fallback cleanly if GitHub API is unreachable
        });
    } catch (_) {
      // Keep static fallback cleanly
    }
  }

  function hydrateDom() {
    initShowcase();
    initTrustVerification();
    applyTranslations(initialLang, false);
    initLatestReleaseResolver();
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

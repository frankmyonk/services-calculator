const state = {
  lang: 'bg',
  clientName: '',
  projectName: '',
  globalDiff: 1,
  express: false,
  discountPct: 0,
  video: { diff: 1, s15: 0, s30: 0, s60: 0, s180: 0, pkgReformat: 0, pkgReady: 0, pkgAI: 0 },
  web: { diff: 1, frontpage: false, subpages: 0, sfx: false, logoGratis: true },
  brochure: { enabled: false, diff: 1, pages: 20, midMode: 'tier', cover: true, extraGfxPages: 0 },
  ads: { diff: 1, simple: 0, standard: 0, pack8: 0 },
  campaign: { enabled: false, diff: 1, items: 25, masterFee: 100, unitRate: 12 }
};

const I18N = {
  bg: {
    locale: 'bg-BG',
    appTitle: 'Калкулатор за услуги',
    appSubtitle: 'Видео · Уебсайт · Брошури · Реклама · Кампании (EUR)',
    shareLink: 'Сподели линк',
    printPdf: 'PDF / Печат',
    tabCalc: 'Калкулатор',
    tabRules: 'Ценоразпис и правила',
    presetsLabel: 'Бързи шаблони:',
    presetStarter: 'Видео + Социални',
    presetWebVideo: 'Уебсайт + Видео',
    presetBrochure: 'Брошура 20 стр.',
    presetCampaign: 'Кампания 25 поз.',
    presetReset: 'Изчисти',
    globalDiffTitle: 'Ниво на сложност на проекта',
    globalDiffDesc: 'Прилага се глобално към всички модули (всеки модул може да се променя и индивидуално).',
    diff1Title: 'Ниво 1 · Стандарт',
    diff1Desc: 'Готови, подредени материали, чисти текстове и ясен бриф.',
    diff2Title: 'Ниво 2 · Повишено',
    diff2Desc: 'Обработка/изрязване на снимки, корекция на данни, таблици.',
    diff3Title: 'Ниво 3 · Висока сложност',
    diff3Desc: 'Липсващи материали, ретуш, сложни AI сцени, нестандартно оформление.',
    mod1Title: 'Видео и монтаж',
    mod1Desc: 'Единични клипове за брандиране или мултиформатни пакети (15s, 30s, 60s, 3 min).',
    vidSingleHeading: 'Единични видеа — готов материал за брандиране (извън пакет)',
    vid15: 'Клип 15 сек.',
    vid30: 'Клип 30 сек.',
    vid60: 'Клип 60 сек.',
    vid180: 'Видео 3 мин.',
    vidPkgHeading: 'Мултиформатни пакети (1 проект → всички формати)',
    vidPkgReformat: 'Преформатиране на 1 готово видео за всички формати',
    vidPkgReady: 'Монтаж от нулата от готов footage (брандинг + всички формати)',
    vidPkgAI: 'Продукция от нулата с AI footage (всички формати)',
    mod2Title: 'Уебсайт и лого',
    mod2Desc: 'Освежаване на функционалност и визия на сайт + бонус освежаване на лого.',
    webFrontpage: 'Начална страница (Frontpage)',
    webSubpages: 'Подстраници (брой)',
    webSfx: 'Специални ефекти / анимации (по избор)',
    webLogoGratis: 'Освежаване / подобряване на лого (при съгласие на клиента)',
    gratisTag: '0 € БЕЗПЛАТНО',
    mod3Title: 'Брошури и презентации',
    mod3Desc: 'От готови материали: прагове 2 стр., до 8 стр., до 20 стр. и над 20 стр.',
    brochureEnable: 'Включи брошура / презентация в офертата',
    brochurePages: 'Брой страници / слайдове',
    brochureMidMode: 'Режим на изчисление (9–20 стр.)',
    brochureMidTier: 'Праг 160 €',
    brochureMidLinear: 'Плавно (+5 €/стр.)',
    brochureExtraGfx: 'Допълнителни страници над 20 с графика (+7 €/стр.)',
    brochureCover: 'Отделна графика за корица',
    mod4Title: 'Рекламни материали и социални мрежи',
    mod4Desc: 'Плакати, банери, печатни и онлайн реклами (единични или мини-пакет).',
    adsSimple: 'Единична графика / социален пост / банер',
    adsStandard: 'Плакат / печатна реклама / Key Visual',
    adsPack8: 'Пакет визии по 1 тема (до 8 формата/размера)',
    mod5Title: 'Цялостни кампании (20–30 позиции)',
    mod5Desc: 'Ефект от мащаба: 1 Master шаблон + изгодно адаптиране на всяка позиция.',
    campaignEnable: 'Включи серийна кампания в офертата',
    campaignItems: 'Брой позиции в кампанията',
    campaignMaster: 'Master шаблон (EUR)',
    campaignRate: 'Цена на адаптация / позиция (EUR)',
    summaryTitle: 'Обобщение на офертата',
    netEur: 'EUR нето',
    clientPlaceholder: 'Име на клиент (по избор)',
    projectPlaceholder: 'Име на проект / фирма (по избор)',
    expressLabel: 'Експресна изработка (<48–72ч, +20%)',
    discountLabel: 'Пакетна отстъпка (%)',
    totalLabel: 'Общо (без видео)',
    videoSumTitle: 'Видео — отделна сума',
    videoTotalLabel: 'Общо за видеото',
    otherSumTitle: 'Останали услуги',
    modifiersNote: 'Експресът и отстъпката се прилагат към всяка сума поотделно.',
    sumEmptyVideo: 'Няма избрано видео.',
    msgVideoTotal: (t) => `Видео — общо: ${t} нето`,
    msgOtherTotal: (t) => `Останали услуги — общо: ${t} нето`,
    msgTitle: 'Готово съобщение до клиента',
    copyBtn: 'Копирай',
    copiedToast: 'Копирано в клипборда!',
    linkCopiedToast: 'Линкът към офертата е копиран!',
    footerNote: 'Всички суми са в EUR (нето). Окончателната оферта се потвърждава след преглед на изходните материали.',
    perUnit: '/ бр.',
    sumEmpty: 'Избери услуги отляво или използвай някой от бързите шаблони горе.',
    splitText: (d, f) => `Опционално плащане 50/50: ${d} при старт · ${f} при предаване`,
    videoHint: (base, save) =>
      `<strong>Съвет за оптимизация:</strong> избраните единични клипове са с базова цена <strong>${base}</strong>. Ако са от един и същ материал, мултиформатният пакет (<strong>60 €</strong> преформатиране или <strong>100 €</strong> монтаж от нулата) спестява поне ${save}.`,
    brochureTier2: 'Праг: минимална брошура — 2 страници (база 60 €)',
    brochureTier8: (b) => `Праг: до 8 страници (база ${b} €, лимит по ценоразпис max 100 €)`,
    brochureTier20Flat: 'Праг: до 20 страници — фиксирана ставка (база 160 €)',
    brochureTier20Lin: (p, b) => `Праг: 9–20 стр. плавно (100 € + ${p - 8} × 5 € = ${b} €)`,
    brochureTierOver: (extra, sum) => `Праг: над 20 стр. (160 € база + ${extra} доп. стр. = ${sum} €)`,
    extraPlainSplit: (n, cost) => `Останалите ${n} стр. без графика (+5 € / стр. = ${cost})`,
    campaignMetrics: (items, unit, save, ref) =>
      `Средна единична цена при <strong>${items} поз.</strong>: <strong>${unit} / бр.</strong> (спестяване ~<strong>${save}</strong> спрямо единични графики по ${ref}).`,
    sumVideo: 'Видео и монтаж',
    sumWeb: 'Уебсайт',
    sumLogo: 'Освежаване на лого (при съгласие)',
    sumGratis: '0 € БЕЗПЛАТНО',
    sumBrochure: (p, cov) => `Брошура ${p} стр.${cov ? ' + корица' : ''}`,
    sumAds: 'Рекламни материали',
    sumCampaign: (n) => `Кампания ${n} поз.`,
    sumExpress: 'Експресна изработка (+20%)',
    sumDiscount: (pct) => `Пакетна отстъпка (−${pct}%)`,
    msgEmpty: 'Избери позиции отляво, за да генерираш готово предложение за клиента.',
    msgGreeting: (name) => (name ? `Здравей, ${name},` : 'Здравей,'),
    msgIntro: (proj) =>
      proj
        ? `благодаря за запитването. По-долу изпращам ориентировъчна оферта за проекта „${proj}“ (сумите са в EUR нето):`
        : 'благодаря за запитването. По-долу изпращам ориентировъчна оферта за заявения обхват (сумите са в EUR нето):',
    msgVidReformat: (n) => `${n}× пакет преформатиране (всички формати)`,
    msgVidReady: (n) => `${n}× пакет монтаж от готов footage (всички формати)`,
    msgVidAI: (n) => `${n}× пакет продукция с AI (всички формати)`,
    msgWebTitle: 'Освежаване на уебсайт',
    msgSubpages: (n, c) => `${n} подстр. (${c})`,
    msgSfx: (c) => `специални ефекти (${c})`,
    msgLogoLine: '• Освежаване / подобряване на лого (по избор, при съгласие): 0 € (БЕЗПЛАТНО)',
    msgBrochureTitle: 'Брошура / презентация',
    msgPages: 'стр.',
    msgCover: ' + отделна графика за корица',
    msgAdsSimple: (n) => `${n}× социална графика / банер`,
    msgAdsStd: (n) => `${n}× плакат / реклама / Key Visual`,
    msgAdsPack: (n) => `${n}× пакет визии (до 8 формата)`,
    msgCampaignLine: (n, u, t) => `• Цялостна кампания (${n} позиции по 1 Master шаблон — средно ${u}/бр.): ${t}`,
    msgExpressLine: (c) => `• Експресна изработка (<48–72ч, +20%): +${c}`,
    msgDiscountLine: (pct, c) => `• Пакетна отстъпка (${pct}%): −${c}`,
    msgTotal: (t) => `Общо: ${t} нето`,
    msgSplit: (d, f) => `(Опционално плащане: 50% при старт — ${d}, 50% при предаване — ${f}).`,
    msgOutro: 'Пиши ми кой вариант ти допада най-много — след потвърждение на материалите уточняваме графика веднага.',
    msgSign: 'Поздрави,',
    rulesHtml: `
      <h2>Ценоразпис и алгоритъм на офериране (EUR)</h2>
      <p>Всяка оферта се изчислява като сума от избраните модули с множител за сложност <strong>M</strong>, опционален експресен режим (+20%) и пакетна отстъпка:</p>
      <div class="formula-box">Общо = ( Σ(База_i × M_i) + Фиксирани добавки ) × (1 + Express) × (1 − Отстъпка)</div>
      <h3>1. Нива на сложност (M)</h3>
      <table class="rules-table">
        <thead><tr><th>Ниво</th><th>Множител</th><th>Frontpage</th><th>AI Видео пакет</th><th>Кога се прилага</th></tr></thead>
        <tbody>
          <tr><td><strong>Ниво 1 · Стандарт</strong></td><td>×1.00</td><td>100 €</td><td>160 €</td><td>Готови, подредени материали, чисти текстове и ясен бриф.</td></tr>
          <tr><td><strong>Ниво 2 · Повишено</strong></td><td>×1.25</td><td>125 €</td><td>200 €</td><td>Нужна е обработка на снимки, изрязване, корекции, таблици.</td></tr>
          <tr><td><strong>Ниво 3 · Висока сложност</strong></td><td>×1.50</td><td>150 €</td><td>250 € max</td><td>Липсващи материали, сложен ретуш, AI сцени, нестандартен дизайн.</td></tr>
        </tbody>
      </table>
      <h3>2. Базови ставки по модули</h3>
      <table class="rules-table">
        <thead><tr><th>Модул</th><th>Услуга</th><th>Базова цена (×1.00)</th></tr></thead>
        <tbody>
          <tr><td><strong>Видео</strong></td><td>Единични клипове: 15s / 30s / 60s / 3 min</td><td>30 € / 40 € / 50 € / 100 €</td></tr>
          <tr><td><strong>Видео пакети</strong></td><td>Преформатиране / Монтаж от готов footage / AI продукция</td><td>60 € / 100 € / 160–200–250 € max</td></tr>
          <tr><td><strong>Уебсайт</strong></td><td>Frontpage / Подстраница / Спец. ефекти / Лого бонус</td><td>100 € / 30 € / +20 € / 0 €</td></tr>
          <tr><td><strong>Брошури</strong></td><td>2 стр. / до 8 стр. / до 20 стр. / над 20 стр. / Корица</td><td>60 € / max 100 € / 160 € / +5 € или +7 €/стр. / +60 €</td></tr>
          <tr><td><strong>Реклама & SM</strong></td><td>Единична визия / Плакат & Key Visual / Пакет до 8 формата</td><td>30 € / 60 € / 100 €</td></tr>
          <tr><td><strong>Кампании</strong></td><td>Master шаблон (60 / 100 / 160 €) + адаптация на позиция</td><td>+7 € / +12 € / +15 € на позиция</td></tr>
        </tbody>
      </table>`
  },

  en: {
    locale: 'en-US',
    appTitle: 'Services Pricing Calculator',
    appSubtitle: 'Video · Website · Brochures · Ads · Campaigns (EUR)',
    shareLink: 'Share link',
    printPdf: 'PDF / Print',
    tabCalc: 'Calculator',
    tabRules: 'Rate Card & Rules',
    presetsLabel: 'Quick presets:',
    presetStarter: 'Video + Social',
    presetWebVideo: 'Website + Video',
    presetBrochure: 'Brochure 20p',
    presetCampaign: 'Campaign 25 items',
    presetReset: 'Reset',
    globalDiffTitle: 'Project complexity level',
    globalDiffDesc: 'Applies globally to all modules (each module can also be adjusted individually).',
    diff1Title: 'Level 1 · Standard',
    diff1Desc: 'Ready, organized assets, proofread copy, and a clear brief.',
    diff2Title: 'Level 2 · Elevated',
    diff2Desc: 'Photo cleanup/cutouts, data fixes, tables, or layout adjustments.',
    diff3Title: 'Level 3 · High Complexity',
    diff3Desc: 'Missing assets, heavy retouching, complex AI scenes, custom layouts.',
    mod1Title: 'Video & Editing',
    mod1Desc: 'Standalone branded cuts or multi-format bundles (15s, 30s, 60s, 3 min).',
    vidSingleHeading: 'Standalone clips — ready footage for branding (outside bundle)',
    vid15: '15 sec clip',
    vid30: '30 sec clip',
    vid60: '60 sec clip',
    vid180: '3 min video',
    vidPkgHeading: 'Multi-format packages (1 project → all formats)',
    vidPkgReformat: 'Reformat 1 finished video into all formats',
    vidPkgReady: 'New edit from ready footage (branding + all formats)',
    vidPkgAI: 'Production from scratch with AI footage (all formats)',
    mod2Title: 'Website & Logo',
    mod2Desc: 'Website UX/visual refresh + complimentary logo refinement.',
    webFrontpage: 'Frontpage (Homepage)',
    webSubpages: 'Subpages (count)',
    webSfx: 'Special effects / animations (optional)',
    webLogoGratis: 'Logo refresh / refinement (optional, upon client approval)',
    gratisTag: '0 € FREE',
    mod3Title: 'Brochures & Presentations',
    mod3Desc: 'From provided assets: tiers for 2p, up to 8p, up to 20p, and 20+ pages.',
    brochureEnable: 'Include brochure / presentation in quote',
    brochurePages: 'Page / slide count',
    brochureMidMode: 'Pricing mode (9–20 pages)',
    brochureMidTier: 'Flat tier 160 €',
    brochureMidLinear: 'Linear (+5 €/page)',
    brochureExtraGfx: 'Extra pages above 20 with custom graphics (+7 €/page)',
    brochureCover: 'Dedicated cover graphic',
    mod4Title: 'Advertising & Social Visuals',
    mod4Desc: 'Posters, banners, print & online ads (single items or mini-pack).',
    adsSimple: 'Single social visual / banner',
    adsStandard: 'Poster / print ad / Key Visual',
    adsPack8: 'Multi-format ad set on 1 theme (up to 8 layouts)',
    mod5Title: 'Full Campaigns (20–30 items)',
    mod5Desc: 'Volume efficiency: 1 Master template + discounted per-item adaptations.',
    campaignEnable: 'Include multi-item campaign in quote',
    campaignItems: 'Number of campaign items',
    campaignMaster: 'Master template (EUR)',
    campaignRate: 'Adaptation rate per item (EUR)',
    summaryTitle: 'Quote Summary',
    netEur: 'EUR net',
    clientPlaceholder: 'Client name (optional)',
    projectPlaceholder: 'Project / company (optional)',
    expressLabel: 'Express turnaround (<48–72h, +20%)',
    discountLabel: 'Package discount (%)',
    totalLabel: 'Total (excl. video)',
    videoSumTitle: 'Video — separate quote',
    videoTotalLabel: 'Video total',
    otherSumTitle: 'Other services',
    modifiersNote: 'Express and discount apply to each total separately.',
    sumEmptyVideo: 'No video selected.',
    msgVideoTotal: (t) => `Video total: ${t} net`,
    msgOtherTotal: (t) => `Other services total: ${t} net`,
    msgTitle: 'Ready-to-send client message',
    copyBtn: 'Copy',
    copiedToast: 'Copied to clipboard!',
    linkCopiedToast: 'Shareable quote link copied!',
    footerNote: 'All amounts are in EUR (net). Final quote is confirmed after reviewing source materials.',
    perUnit: '/ item',
    sumEmpty: 'Select items on the left or choose one of the quick presets above.',
    splitText: (d, f) => `Optional 50/50 split: ${d} kickoff · ${f} delivery`,
    videoHint: (base, save) =>
      `<strong>Optimization tip:</strong> selected standalone cuts cost <strong>${base}</strong> base. If they share the same source footage, a multi-format package (<strong>60 €</strong> reformat or <strong>100 €</strong> new edit) saves at least ${save}.`,
    brochureTier2: 'Tier: minimal brochure — 2 pages (base 60 €)',
    brochureTier8: (b) => `Tier: up to 8 pages (base ${b} €, rate card cap 100 €)`,
    brochureTier20Flat: 'Tier: up to 20 pages — flat rate (base 160 €)',
    brochureTier20Lin: (p, b) => `Tier: 9–20 pages linear (100 € + ${p - 8} × 5 € = ${b} €)`,
    brochureTierOver: (extra, sum) => `Tier: >20 pages (160 € base + ${extra} extra pages = ${sum} €)`,
    extraPlainSplit: (n, cost) => `Remaining ${n} text/layout pages (+5 € / page = ${cost})`,
    campaignMetrics: (items, unit, save, ref) =>
      `Average unit cost for <strong>${items} items</strong>: <strong>${unit} / item</strong> (saves ~<strong>${save}</strong> vs standalone visuals at ${ref}).`,
    sumVideo: 'Video & Editing',
    sumWeb: 'Website',
    sumLogo: 'Logo refresh (upon approval)',
    sumGratis: '0 € FREE',
    sumBrochure: (p, cov) => `Brochure ${p}p${cov ? ' + cover' : ''}`,
    sumAds: 'Advertising visuals',
    sumCampaign: (n) => `Campaign (${n} items)`,
    sumExpress: 'Express turnaround (+20%)',
    sumDiscount: (pct) => `Package discount (−${pct}%)`,
    msgEmpty: 'Select items on the left to generate a ready-to-send quote.',
    msgGreeting: (name) => (name ? `Hi ${name},` : 'Hello,'),
    msgIntro: (proj) =>
      proj
        ? `thank you for reaching out. Below is the cost breakdown for "${proj}" (amounts in EUR net):`
        : 'thank you for reaching out. Below is the cost breakdown for the requested scope (amounts in EUR net):',
    msgVidReformat: (n) => `${n}× reformat bundle (all formats)`,
    msgVidReady: (n) => `${n}× new edit from ready footage (all formats)`,
    msgVidAI: (n) => `${n}× AI production bundle (all formats)`,
    msgWebTitle: 'Website refresh',
    msgSubpages: (n, c) => `${n} subpages (${c})`,
    msgSfx: (c) => `special effects (${c})`,
    msgLogoLine: '• Logo refresh / refinement (optional, upon approval): 0 € (COMPLIMENTARY)',
    msgBrochureTitle: 'Brochure / Presentation',
    msgPages: 'pages',
    msgCover: ' + dedicated cover graphic',
    msgAdsSimple: (n) => `${n}× social visual / banner`,
    msgAdsStd: (n) => `${n}× poster / ad / Key Visual`,
    msgAdsPack: (n) => `${n}× multi-format ad set (up to 8 layouts)`,
    msgCampaignLine: (n, u, t) => `• Full campaign (${n} items from 1 Master template — avg. ${u}/item): ${t}`,
    msgExpressLine: (c) => `• Priority / Express turnaround (<48–72h, +20%): +${c}`,
    msgDiscountLine: (pct, c) => `• Package discount (${pct}%): −${c}`,
    msgTotal: (t) => `Total: ${t} net`,
    msgSplit: (d, f) => `(Optional split: 50% upon kickoff — ${d}, 50% upon delivery — ${f}).`,
    msgOutro: 'Let me know which option works best for you — once we confirm the source materials, we can lock in the timeline.',
    msgSign: 'Best regards,',
    rulesHtml: `
      <h2>Rate Card & Pricing Formula (EUR)</h2>
      <p>Every quote is calculated as the sum of selected modules multiplied by complexity factor <strong>M</strong>, plus optional express turnaround (+20%) and package discount:</p>
      <div class="formula-box">Total = ( Σ(Base_i × M_i) + Fixed add-ons ) × (1 + Express) × (1 − Discount)</div>
      <h3>1. Complexity Multipliers (M)</h3>
      <table class="rules-table">
        <thead><tr><th>Level</th><th>Multiplier</th><th>Frontpage</th><th>AI Video Bundle</th><th>When to apply</th></tr></thead>
        <tbody>
          <tr><td><strong>Level 1 · Standard</strong></td><td>×1.00</td><td>100 €</td><td>160 €</td><td>Clean, ready materials, proofread copy, clear brief.</td></tr>
          <tr><td><strong>Level 2 · Elevated</strong></td><td>×1.25</td><td>125 €</td><td>200 €</td><td>Requires photo cleanup/cutouts, data fixes, or tables.</td></tr>
          <tr><td><strong>Level 3 · High Complexity</strong></td><td>×1.50</td><td>150 €</td><td>250 € max</td><td>Missing assets, advanced retouching, AI scenes, custom layout.</td></tr>
        </tbody>
      </table>
      <h3>2. Base Rates by Module</h3>
      <table class="rules-table">
        <thead><tr><th>Module</th><th>Service</th><th>Base Rate (×1.00)</th></tr></thead>
        <tbody>
          <tr><td><strong>Video</strong></td><td>Standalone clips: 15s / 30s / 60s / 3 min</td><td>30 € / 40 € / 50 € / 100 €</td></tr>
          <tr><td><strong>Video Bundles</strong></td><td>Reformat / New edit from ready footage / AI production</td><td>60 € / 100 € / 160–200–250 € max</td></tr>
          <tr><td><strong>Website</strong></td><td>Frontpage / Subpage / Special effects / Logo bonus</td><td>100 € / 30 € / +20 € / 0 €</td></tr>
          <tr><td><strong>Brochures</strong></td><td>2p / up to 8p / up to 20p / >20p / Cover graphic</td><td>60 € / max 100 € / 160 € / +5 € or +7 €/p / +60 €</td></tr>
          <tr><td><strong>Ads & Social</strong></td><td>Single visual / Poster & Key Visual / Pack up to 8 layouts</td><td>30 € / 60 € / 100 €</td></tr>
          <tr><td><strong>Campaigns</strong></td><td>Master template (60 / 100 / 160 €) + item adaptation</td><td>+7 € / +12 € / +15 € per item</td></tr>
        </tbody>
      </table>`
  },

  pl: {
    locale: 'pl-PL',
    appTitle: 'Kalkulator Wycen Usług',
    appSubtitle: 'Wideo · Strona WWW · Broszury · Reklama · Kampanie (EUR)',
    shareLink: 'Udostępnij link',
    printPdf: 'PDF / Drukuj',
    tabCalc: 'Kalkulator',
    tabRules: 'Cennik i zasady',
    presetsLabel: 'Szybkie presety:',
    presetStarter: 'Wideo + Social',
    presetWebVideo: 'Strona + Wideo',
    presetBrochure: 'Broszura 20 str.',
    presetCampaign: 'Kampania 25 poz.',
    presetReset: 'Wyczyść',
    globalDiffTitle: 'Poziom trudności projektu',
    globalDiffDesc: 'Stosowany globalnie do wszystkich modułów (każdy moduł można zmienić osobno).',
    diff1Title: 'Poziom 1 · Standard',
    diff1Desc: 'Gotowe, uporządkowane materiały, czyste teksty i jasny brief.',
    diff2Title: 'Poziom 2 · Podwyższony',
    diff2Desc: 'Obróbka/wycinanie zdjęć, korekta danych, tabele lub poprawki układu.',
    diff3Title: 'Poziom 3 · Wysoka złożoność',
    diff3Desc: 'Braki w materiałach, zaawansowany retusz, sceny AI, niestandardowy layout.',
    mod1Title: 'Wideo i montaż',
    mod1Desc: 'Pojedyncze materiały do brandingu lub pakiety wieloformatowe (15s, 30s, 60s, 3 min).',
    vidSingleHeading: 'Pojedyncze materiały — gotowy footage do brandingu (poza pakietem)',
    vid15: 'Klip 15 sek.',
    vid30: 'Klip 30 sek.',
    vid60: 'Klip 60 sek.',
    vid180: 'Wideo 3 min.',
    vidPkgHeading: 'Pakiety wieloformatowe (1 projekt → wszystkie formaty)',
    vidPkgReformat: 'Przeformatowanie 1 gotowego filmu na wszystkie formaty',
    vidPkgReady: 'Montaż od nowa z gotowego footage’u (branding + wszystkie formaty)',
    vidPkgAI: 'Produkcja od nowa z footage’em AI (wszystkie formaty)',
    mod2Title: 'Strona WWW i logo',
    mod2Desc: 'Odświeżenie funkcjonalności i wyglądu strony + bonusowe odświeżenie logo.',
    webFrontpage: 'Strona główna (Frontpage)',
    webSubpages: 'Podstrony (liczba)',
    webSfx: 'Efekty specjalne / animacje (opcjonalnie)',
    webLogoGratis: 'Odświeżenie / ulepszenie logo (za zgodą klienta)',
    gratisTag: '0 € GRATIS',
    mod3Title: 'Broszury i prezentacje',
    mod3Desc: 'Z gotowych materiałów: progi 2 str., do 8 str., do 20 str. oraz powyżej 20 str.',
    brochureEnable: 'Uwzględnij broszurę / prezentację w wycenie',
    brochurePages: 'Liczba stron / slajdów',
    brochureMidMode: 'Tryb wyceny (9–20 str.)',
    brochureMidTier: 'Próg 160 €',
    brochureMidLinear: 'Płynnie (+5 €/str.)',
    brochureExtraGfx: 'Dodatkowe strony >20 z grafiką (+7 €/str.)',
    brochureCover: 'Dedykowana grafika na okładkę',
    mod4Title: 'Materiały reklamowe i Social Media',
    mod4Desc: 'Plakaty, banery, reklamy prasowe i internetowe (pojedyncze lub pakiet).',
    adsSimple: 'Prosta grafika SM / baner',
    adsStandard: 'Plakat / reklama prasowa / Key Visual',
    adsPack8: 'Pakiet kreacji pod 1 temat (do 8 układów/formatów)',
    mod5Title: 'Kampanie całościowe (20–30 pozycji)',
    mod5Desc: 'Efekt skali: 1 wzorzec Master + korzystne adaptacje kolejnych pozycji.',
    campaignEnable: 'Uwzględnij kampanię seryjną w wycenie',
    campaignItems: 'Liczba pozycji w kampanii',
    campaignMaster: 'Wzorzec Master (EUR)',
    campaignRate: 'Stawka adaptacji za 1 poz. (EUR)',
    summaryTitle: 'Podsumowanie wyceny',
    netEur: 'EUR netto',
    clientPlaceholder: 'Imię klienta (opcjonalnie)',
    projectPlaceholder: 'Projekt / firma (opcjonalnie)',
    expressLabel: 'Tryb pilny Express (<48–72h, +20%)',
    discountLabel: 'Rabat pakietowy (%)',
    totalLabel: 'Razem (bez wideo)',
    videoSumTitle: 'Wideo — osobna wycena',
    videoTotalLabel: 'Razem wideo',
    otherSumTitle: 'Pozostałe usługi',
    modifiersNote: 'Express i rabat naliczane są osobno do każdej kwoty.',
    sumEmptyVideo: 'Nie wybrano wideo.',
    msgVideoTotal: (t) => `Wideo razem: ${t} netto`,
    msgOtherTotal: (t) => `Pozostałe usługi razem: ${t} netto`,
    msgTitle: 'Gotowa wiadomość do klienta',
    copyBtn: 'Kopiuj',
    copiedToast: 'Skopiowano do schowka!',
    linkCopiedToast: 'Link do wyceny skopiowany!',
    footerNote: 'Wszystkie kwoty w EUR (netto). Ostateczna wycena potwierdzana po przeglądzie materiałów.',
    perUnit: '/ szt.',
    sumEmpty: 'Wybierz pozycje po lewej lub kliknij jeden z szybkich presetów powyżej.',
    splitText: (d, f) => `Opcjonalny podział 50/50: ${d} start · ${f} odbiór`,
    videoHint: (base, save) =>
      `<strong>Wskazówka optymalizacyjna:</strong> pojedyncze cięcia kosztują bazowo <strong>${base}</strong>. Jeśli dotyczą tego samego materiału, pakiet wieloformatowy (<strong>60 €</strong> przeformatowanie lub <strong>100 €</strong> montaż od nowa) obniża koszt o min. ${save}.`,
    brochureTier2: 'Próg: broszura minimalna — 2 strony (baza 60 €)',
    brochureTier8: (b) => `Próg: do 8 stron (baza ${b} €, limit cennika max 100 €)`,
    brochureTier20Flat: 'Próg: do 20 stron — stawka ryczałtowa (baza 160 €)',
    brochureTier20Lin: (p, b) => `Próg: 9–20 stron płynnie (100 € + ${p - 8} × 5 € = ${b} €)`,
    brochureTierOver: (extra, sum) => `Próg: >20 stron (160 € baza + ${extra} str. dodatkowych = ${sum} €)`,
    extraPlainSplit: (n, cost) => `Pozostałe ${n} str. bez grafiki (+5 € / str. = ${cost})`,
    campaignMetrics: (items, unit, save, ref) =>
      `Średni koszt jednostkowy przy <strong>${items} poz.</strong>: <strong>${unit} / szt.</strong> (oszczędność ok. <strong>${save}</strong> względem pojedynczych grafik po ${ref}).`,
    sumVideo: 'Wideo i montaż',
    sumWeb: 'Strona WWW',
    sumLogo: 'Odświeżenie logo (za zgodą)',
    sumGratis: '0 € GRATIS',
    sumBrochure: (p, cov) => `Broszura ${p} str.${cov ? ' + okładka' : ''}`,
    sumAds: 'Materiały reklamowe',
    sumCampaign: (n) => `Kampania ${n} poz.`,
    sumExpress: 'Tryb pilny Express (+20%)',
    sumDiscount: (pct) => `Rabat pakietowy (−${pct}%)`,
    msgEmpty: 'Wybierz pozycje po lewej stronie, aby wygenerować gotową wycenę.',
    msgGreeting: (name) => (name ? `Cześć ${name},` : 'Dzień dobry,'),
    msgIntro: (proj) =>
      proj
        ? `dziękuję za przesłanie szczegółów. Poniżej przesyłam wycenę dla projektu „${proj}” (kwoty netto w EUR):`
        : 'dziękuję za przesłanie szczegółów. Poniżej przesyłam konkretną wycenę zakresu (kwoty netto w EUR):',
    msgVidReformat: (n) => `${n}× pakiet przeformatowania (wszystkie formaty)`,
    msgVidReady: (n) => `${n}× pakiet montażu z gotowego footage’u (wszystkie formaty)`,
    msgVidAI: (n) => `${n}× pakiet produkcji z AI (wszystkie formaty)`,
    msgWebTitle: 'Odświeżenie strony WWW',
    msgSubpages: (n, c) => `${n} podstr. (${c})`,
    msgSfx: (c) => `efekty specjalne (${c})`,
    msgLogoLine: '• Odświeżenie / ulepszenie logo (opcjonalnie, po zgodzie): 0 € (GRATIS)',
    msgBrochureTitle: 'Broszura / prezentacja',
    msgPages: 'str.',
    msgCover: ' + dedykowana grafika na okładkę',
    msgAdsSimple: (n) => `${n}× prosta grafika SM / baner`,
    msgAdsStd: (n) => `${n}× plakat / reklama / Key Visual`,
    msgAdsPack: (n) => `${n}× pakiet reklamowy (do 8 układów)`,
    msgCampaignLine: (n, u, t) => `• Kampania całościowa (${n} pozycji wg 1 wzorca Master — śr. ${u}/poz.): ${t}`,
    msgExpressLine: (c) => `• Tryb pilny / Express (<48–72h, +20%): +${c}`,
    msgDiscountLine: (pct, c) => `• Rabat pakietowy (${pct}%): −${c}`,
    msgTotal: (t) => `Razem: ${t} netto`,
    msgSplit: (d, f) => `(Opcjonalny podział: 50% na start — ${d}, 50% po odbiorze — ${f}).`,
    msgOutro: 'Daj znać, który wariant najbardziej Ci odpowiada — po potwierdzeniu materiałów ustalimy harmonogram prac.',
    msgSign: 'Pozdrawiam,',
    rulesHtml: `
      <h2>Cennik i algorytm wyceny (EUR)</h2>
      <p>Każda wycena to suma wybranych modułów z mnożnikiem trudności <strong>M</strong>, opcjonalnym trybem pilnym (+20%) i rabatem pakietowym:</p>
      <div class="formula-box">Suma = ( Σ(Baza_i × M_i) + Dodatki stałe ) × (1 + Express) × (1 − Rabat)</div>
      <h3>1. Mnożniki trudności (M)</h3>
      <table class="rules-table">
        <thead><tr><th>Poziom</th><th>Mnożnik</th><th>Frontpage</th><th>Pakiet Wideo AI</th><th>Kiedy stosować</th></tr></thead>
        <tbody>
          <tr><td><strong>Poziom 1 · Standard</strong></td><td>×1.00</td><td>100 €</td><td>160 €</td><td>Gotowe, uporządkowane materiały, czyste teksty, jasny brief.</td></tr>
          <tr><td><strong>Poziom 2 · Podwyższony</strong></td><td>×1.25</td><td>125 €</td><td>200 €</td><td>Obróbka/szparowanie zdjęć, korekta danych, tabele.</td></tr>
          <tr><td><strong>Poziom 3 · Wysoka złożoność</strong></td><td>×1.50</td><td>150 €</td><td>250 € max</td><td>Braki w materiałach, retusz, rozbudowane sceny AI, niestandardowy layout.</td></tr>
        </tbody>
      </table>
      <h3>2. Stawki bazowe według modułów</h3>
      <table class="rules-table">
        <thead><tr><th>Moduł</th><th>Usługa</th><th>Stawka bazowa (×1.00)</th></tr></thead>
        <tbody>
          <tr><td><strong>Wideo</strong></td><td>Pojedyncze klipy: 15s / 30s / 60s / 3 min</td><td>30 € / 40 € / 50 € / 100 €</td></tr>
          <tr><td><strong>Pakiety Wideo</strong></td><td>Przeformatowanie / Montaż z gotowego footage’u / Produkcja AI</td><td>60 € / 100 € / 160–200–250 € max</td></tr>
          <tr><td><strong>Strona WWW</strong></td><td>Frontpage / Podstrona / Efekty specjalne / Logo bonus</td><td>100 € / 30 € / +20 € / 0 €</td></tr>
          <tr><td><strong>Broszury</strong></td><td>2 str. / do 8 str. / do 20 str. / >20 str. / Okładka</td><td>60 € / max 100 € / 160 € / +5 € lub +7 €/str. / +60 €</td></tr>
          <tr><td><strong>Reklama & SM</strong></td><td>Prosta grafika / Plakat & Key Visual / Pakiet do 8 układów</td><td>30 € / 60 € / 100 €</td></tr>
          <tr><td><strong>Kampanie</strong></td><td>Wzorzec Master (60 / 100 / 160 €) + adaptacja pozycji</td><td>+7 € / +12 € / +15 € za pozycję</td></tr>
        </tbody>
      </table>`
  }
};

function t() {
  return I18N[state.lang] || I18N.bg;
}

function fmtEur(n) {
  return Math.round(n).toLocaleString(t().locale) + ' €';
}

function fmtUnit(n) {
  const sep = state.lang === 'en' ? '.' : ',';
  return Number(n).toFixed(2).replace('.', sep) + ' €';
}

function computeBrochureBase(b) {
  const dict = t();
  const P = Math.max(2, parseInt(b.pages, 10) || 2);
  let tierBase = 0;
  let extraPlain = 0;
  let extraGfx = 0;
  let extraCost = 0;
  let label = '';

  if (P === 2) {
    tierBase = 60;
    label = dict.brochureTier2;
  } else if (P <= 8) {
    tierBase = Math.round(60 + (P - 2) * (40 / 6));
    label = dict.brochureTier8(tierBase);
  } else if (P <= 20) {
    if (b.midMode === 'tier') {
      tierBase = 160;
      label = dict.brochureTier20Flat;
    } else {
      tierBase = 100 + (P - 8) * 5;
      label = dict.brochureTier20Lin(P, tierBase);
    }
  } else {
    const extra = P - 20;
    extraGfx = Math.min(extra, Math.max(0, parseInt(b.extraGfxPages, 10) || 0));
    extraPlain = extra - extraGfx;
    tierBase = 160;
    extraCost = extraPlain * 5 + extraGfx * 7;
    label = dict.brochureTierOver(extra, 160 + extraCost);
  }

  const coverBase = b.cover ? 60 : 0;
  return { P, tierBase, extraPlain, extraGfx, extraCost, coverBase, base: tierBase + extraCost + coverBase, label };
}

function computeQuote(s) {
  const vm = s.video.diff;
  const aiRate = vm === 1 ? 160 : (vm === 1.25 ? 200 : 250);
  const singleBase = s.video.s15 * 30 + s.video.s30 * 40 + s.video.s60 * 50 + s.video.s180 * 100;
  const singleFinal = Math.round(singleBase * vm);
  const pkgStdBase = s.video.pkgReformat * 60 + s.video.pkgReady * 100;
  const pkgStdFinal = Math.round(pkgStdBase * vm);
  const pkgAIFinal = s.video.pkgAI * aiRate;
  const videoTotal = singleFinal + pkgStdFinal + pkgAIFinal;

  const wm = s.web.diff;
  const fpFinal = s.web.frontpage ? Math.round(100 * wm) : 0;
  const subFinal = Math.round(s.web.subpages * 30 * wm);
  const sfxFinal = s.web.sfx ? 20 : 0;
  const webTotal = fpFinal + subFinal + sfxFinal;
  const webActive = s.web.frontpage || s.web.subpages > 0 || s.web.sfx;

  const bm = s.brochure.diff;
  const bCalc = computeBrochureBase(s.brochure);
  const brochureTotal = s.brochure.enabled ? Math.round(bCalc.base * bm) : 0;

  const am = s.ads.diff;
  const adsBase = s.ads.simple * 30 + s.ads.standard * 60 + s.ads.pack8 * 100;
  const adsTotal = Math.round(adsBase * am);

  const cm = s.campaign.diff;
  const cItems = Math.max(1, parseInt(s.campaign.items, 10) || 1);
  const cMaster = Math.max(0, parseFloat(s.campaign.masterFee) || 0);
  const cRate = Math.max(0, parseFloat(s.campaign.unitRate) || 0);
  const campaignBase = cMaster + cItems * cRate;
  const campaignTotal = s.campaign.enabled ? Math.round(campaignBase * cm) : 0;
  const campaignUnitEff = s.campaign.enabled ? campaignTotal / cItems : 0;
  const standaloneSimpleRef = cItems * Math.round(30 * cm);
  const campaignSavings = Math.max(0, standaloneSimpleRef - campaignTotal);

  // Video is quoted separately: its own subtotal, express fee, discount and total.
  const discPct = Math.min(50, Math.max(0, parseFloat(s.discountPct) || 0));
  const settle = (subtotal) => {
    const expressFee = s.express ? Math.round(subtotal * 0.20) : 0;
    const beforeDiscount = subtotal + expressFee;
    const discountAmt = discPct > 0 ? Math.round(beforeDiscount * (discPct / 100)) : 0;
    const grandTotal = Math.max(0, beforeDiscount - discountAmt);
    const deposit50 = Math.round(grandTotal * 0.5);
    return { subtotal, expressFee, discountAmt, grandTotal, deposit50, final50: grandTotal - deposit50 };
  };
  const videoPay = settle(videoTotal);
  const otherPay = settle(webTotal + brochureTotal + adsTotal + campaignTotal);

  return {
    video: { vm, aiRate, singleBase, singleFinal, pkgStdFinal, pkgAIFinal, total: videoTotal, pay: videoPay },
    web: { wm, fpFinal, subFinal, sfxFinal, total: webTotal, active: webActive },
    brochure: { bm, ...bCalc, total: brochureTotal },
    ads: { am, total: adsTotal },
    campaign: { cm, cItems, cMaster, cRate, total: campaignTotal, unitEff: campaignUnitEff, standaloneSimpleRef, savings: campaignSavings },
    other: otherPay,
    discPct
  };
}

function buildClientMessage(s, q) {
  const dict = t();
  const lines = [];
  const hasAny = q.video.pay.grandTotal > 0 || q.other.grandTotal > 0 || (q.web.active && s.web.logoGratis);
  if (!hasAny) return dict.msgEmpty;

  lines.push(dict.msgGreeting(s.clientName.trim()));
  lines.push('');
  lines.push(dict.msgIntro(s.projectName.trim()));
  lines.push('');

  if (q.video.total > 0) {
    const parts = [];
    if (s.video.s15 > 0) parts.push(`${s.video.s15}× 15s`);
    if (s.video.s30 > 0) parts.push(`${s.video.s30}× 30s`);
    if (s.video.s60 > 0) parts.push(`${s.video.s60}× 60s`);
    if (s.video.s180 > 0) parts.push(`${s.video.s180}× 3 min`);
    if (s.video.pkgReformat > 0) parts.push(dict.msgVidReformat(s.video.pkgReformat));
    if (s.video.pkgReady > 0) parts.push(dict.msgVidReady(s.video.pkgReady));
    if (s.video.pkgAI > 0) parts.push(dict.msgVidAI(s.video.pkgAI));
    lines.push(`• ${dict.sumVideo} (${parts.join(', ')}): ${fmtEur(q.video.total)}`);
    if (q.video.pay.expressFee > 0) lines.push(dict.msgExpressLine(fmtEur(q.video.pay.expressFee)));
    if (q.video.pay.discountAmt > 0) lines.push(dict.msgDiscountLine(q.discPct, fmtEur(q.video.pay.discountAmt)));
    lines.push(dict.msgVideoTotal(fmtEur(q.video.pay.grandTotal)));
    if (q.video.pay.grandTotal >= 300) lines.push(dict.msgSplit(fmtEur(q.video.pay.deposit50), fmtEur(q.video.pay.final50)));
    lines.push('');
  }

  if (q.web.active) {
    const wParts = [];
    if (s.web.frontpage) wParts.push(`Frontpage (${fmtEur(q.web.fpFinal)})`);
    if (s.web.subpages > 0) wParts.push(dict.msgSubpages(s.web.subpages, fmtEur(q.web.subFinal)));
    if (s.web.sfx) wParts.push(dict.msgSfx(fmtEur(q.web.sfxFinal)));
    lines.push(`• ${dict.msgWebTitle} [${wParts.join(' + ')}]: ${fmtEur(q.web.total)}`);
    if (s.web.logoGratis) lines.push(dict.msgLogoLine);
  }

  if (s.brochure.enabled) {
    const cov = s.brochure.cover ? dict.msgCover : '';
    lines.push(`• ${dict.msgBrochureTitle} (${q.brochure.P} ${dict.msgPages}${cov}): ${fmtEur(q.brochure.total)}`);
  }

  if (q.ads.total > 0) {
    const aParts = [];
    if (s.ads.simple > 0) aParts.push(dict.msgAdsSimple(s.ads.simple));
    if (s.ads.standard > 0) aParts.push(dict.msgAdsStd(s.ads.standard));
    if (s.ads.pack8 > 0) aParts.push(dict.msgAdsPack(s.ads.pack8));
    lines.push(`• ${dict.sumAds} (${aParts.join(', ')}): ${fmtEur(q.ads.total)}`);
  }

  if (s.campaign.enabled) {
    lines.push(dict.msgCampaignLine(q.campaign.cItems, fmtUnit(q.campaign.unitEff), fmtEur(q.campaign.total)));
  }

  if (q.other.grandTotal > 0 || (q.web.active && s.web.logoGratis)) {
    if (q.other.expressFee > 0) lines.push(dict.msgExpressLine(fmtEur(q.other.expressFee)));
    if (q.other.discountAmt > 0) lines.push(dict.msgDiscountLine(q.discPct, fmtEur(q.other.discountAmt)));
    lines.push(q.video.total > 0 ? dict.msgOtherTotal(fmtEur(q.other.grandTotal)) : dict.msgTotal(fmtEur(q.other.grandTotal)));
    if (q.other.grandTotal >= 300) lines.push(dict.msgSplit(fmtEur(q.other.deposit50), fmtEur(q.other.final50)));
  }
  lines.push('');
  lines.push(dict.msgOutro);
  lines.push('');
  lines.push(dict.msgSign);

  return lines.join('\n');
}

function applyTranslations() {
  const dict = t();
  document.documentElement.lang = state.lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  document.getElementById('in-client-name').placeholder = dict.clientPlaceholder;
  document.getElementById('in-project-name').placeholder = dict.projectPlaceholder;
  document.getElementById('rules-content').innerHTML = dict.rulesHtml;

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === state.lang);
  });
}

function setPill(id, val) {
  const el = document.getElementById(id);
  el.textContent = fmtEur(val);
  el.classList.toggle('active', val > 0);
}

function render() {
  const dict = t();
  const q = computeQuote(state);

  document.getElementById('global-diff-badge').textContent = `×${state.globalDiff.toFixed(2)}`;
  document.querySelectorAll('#global-diff-group .diff-card').forEach((btn) => {
    btn.classList.toggle('active', parseFloat(btn.dataset.val) === state.globalDiff);
  });

  // Video rates
  document.getElementById('rate-v15').textContent = fmtEur(30 * q.video.vm);
  document.getElementById('rate-v30').textContent = fmtEur(40 * q.video.vm);
  document.getElementById('rate-v60').textContent = fmtEur(50 * q.video.vm);
  document.getElementById('rate-v180').textContent = fmtEur(100 * q.video.vm);
  document.getElementById('rate-vref').textContent = fmtEur(60 * q.video.vm);
  document.getElementById('rate-vready').textContent = fmtEur(100 * q.video.vm);
  document.getElementById('rate-vai').textContent = fmtEur(q.video.aiRate) + (q.video.vm === 1.5 ? ' max' : '');

  const vHint = document.getElementById('video-opt-hint');
  if (q.video.singleBase > 100) {
    vHint.classList.remove('hidden');
    vHint.innerHTML = dict.videoHint(fmtEur(q.video.singleBase), fmtEur(q.video.singleBase - 100));
  } else {
    vHint.classList.add('hidden');
  }

  // Web rates
  document.getElementById('rate-wfp').textContent = fmtEur(100 * q.web.wm);
  document.getElementById('rate-wsub').textContent = `${fmtEur(30 * q.web.wm)} ${dict.perUnit}`;

  // Brochure UI
  const bCtrl = document.getElementById('brochure-controls');
  bCtrl.classList.toggle('disabled-area', !state.brochure.enabled);
  document.getElementById('brochure-tier-label').textContent = q.brochure.label;
  document.getElementById('rate-bcover').textContent = '+' + fmtEur(60 * q.brochure.bm);

  const midRow = document.getElementById('row-b-midmode');
  midRow.classList.toggle('hidden', q.brochure.P < 9 || q.brochure.P > 20);
  document.getElementById('btn-mid-tier').classList.toggle('active', state.brochure.midMode === 'tier');
  document.getElementById('btn-mid-linear').classList.toggle('active', state.brochure.midMode === 'linear');

  const extraRow = document.getElementById('row-b-extra');
  extraRow.classList.toggle('hidden', q.brochure.P <= 20);
  if (q.brochure.P > 20) {
    const extra = q.brochure.P - 20;
    const extraInput = document.getElementById('in-b-extragfx');
    extraInput.max = extra;
    if (document.activeElement !== extraInput) extraInput.value = q.brochure.extraGfx;
    document.getElementById('extra-pages-split').textContent = dict.extraPlainSplit(q.brochure.extraPlain, fmtEur(q.brochure.extraPlain * 5));
  }

  // Ads rates
  document.getElementById('rate-a-simple').textContent = fmtEur(30 * q.ads.am);
  document.getElementById('rate-a-std').textContent = fmtEur(60 * q.ads.am);
  document.getElementById('rate-a-pack').textContent = fmtEur(100 * q.ads.am);

  // Campaign UI
  const cCtrl = document.getElementById('campaign-controls');
  cCtrl.classList.toggle('disabled-area', !state.campaign.enabled);
  document.getElementById('campaign-metrics').innerHTML = dict.campaignMetrics(
    q.campaign.cItems,
    fmtUnit(q.campaign.unitEff),
    fmtEur(q.campaign.savings),
    fmtEur(30 * q.campaign.cm)
  );

  // Module pills
  setPill('mod-total-video', q.video.total);
  setPill('mod-total-web', q.web.total);
  setPill('mod-total-brochure', q.brochure.total);
  setPill('mod-total-ads', q.ads.total);
  setPill('mod-total-campaign', q.campaign.total);

  // Mini difficulty buttons
  ['video', 'web', 'brochure', 'ads', 'campaign'].forEach((mod) => {
    const container = document.querySelector(`.mini-diff[data-mod="${mod}"]`);
    if (!container) return;
    const buttons = container.querySelectorAll('button');
    buttons[0].classList.toggle('active', state[mod].diff === 1);
    buttons[1].classList.toggle('active', state[mod].diff === 1.25);
    buttons[2].classList.toggle('active', state[mod].diff === 1.5);
  });

  // Summary lines: video is a separate quote, everything else is summed apart
  const settleLines = (pay) => {
    const out = [];
    if (pay.expressFee > 0) out.push(`<div class="sum-line muted"><span>${dict.sumExpress}</span><strong>+${fmtEur(pay.expressFee)}</strong></div>`);
    if (pay.discountAmt > 0) out.push(`<div class="sum-line gratis"><span>${dict.sumDiscount(q.discPct)}</span><strong>−${fmtEur(pay.discountAmt)}</strong></div>`);
    return out;
  };

  const vidHtml = [];
  if (q.video.total > 0) {
    vidHtml.push(`<div class="sum-line"><span>${dict.sumVideo} (×${q.video.vm})</span><strong>${fmtEur(q.video.total)}</strong></div>`);
    vidHtml.push(...settleLines(q.video.pay));
  }
  document.getElementById('video-summary-lines').innerHTML = vidHtml.length ? vidHtml.join('') : `<div class="sum-empty">${dict.sumEmptyVideo}</div>`;
  document.getElementById('video-total').textContent = fmtEur(q.video.pay.grandTotal);
  document.getElementById('video-split').textContent = q.video.pay.grandTotal > 0 ? dict.splitText(fmtEur(q.video.pay.deposit50), fmtEur(q.video.pay.final50)) : '';

  const sumEl = document.getElementById('summary-lines');
  const itemsHtml = [];
  if (q.web.active) {
    itemsHtml.push(`<div class="sum-line"><span>${dict.sumWeb} (×${q.web.wm})</span><strong>${fmtEur(q.web.total)}</strong></div>`);
    if (state.web.logoGratis) itemsHtml.push(`<div class="sum-line gratis"><span>${dict.sumLogo}</span><strong>${dict.sumGratis}</strong></div>`);
  }
  if (state.brochure.enabled) itemsHtml.push(`<div class="sum-line"><span>${dict.sumBrochure(q.brochure.P, state.brochure.cover)} (×${q.brochure.bm})</span><strong>${fmtEur(q.brochure.total)}</strong></div>`);
  if (q.ads.total > 0) itemsHtml.push(`<div class="sum-line"><span>${dict.sumAds} (×${q.ads.am})</span><strong>${fmtEur(q.ads.total)}</strong></div>`);
  if (state.campaign.enabled) itemsHtml.push(`<div class="sum-line"><span>${dict.sumCampaign(q.campaign.cItems)} (×${q.campaign.cm})</span><strong>${fmtEur(q.campaign.total)}</strong></div>`);
  if (q.other.subtotal > 0) itemsHtml.push(...settleLines(q.other));

  sumEl.innerHTML = itemsHtml.length ? itemsHtml.join('') : `<div class="sum-empty">${dict.sumEmpty}</div>`;

  document.getElementById('grand-total').textContent = fmtEur(q.other.grandTotal);
  document.getElementById('total-split').textContent = q.other.grandTotal > 0 ? dict.splitText(fmtEur(q.other.deposit50), fmtEur(q.other.final50)) : '';
  document.getElementById('msg-output').value = buildClientMessage(state, q);
}

function syncInputsFromState() {
  document.getElementById('in-client-name').value = state.clientName;
  document.getElementById('in-project-name').value = state.projectName;
  document.getElementById('in-express').checked = state.express;
  document.getElementById('in-discount').value = state.discountPct;

  document.getElementById('in-v-s15').value = state.video.s15;
  document.getElementById('in-v-s30').value = state.video.s30;
  document.getElementById('in-v-s60').value = state.video.s60;
  document.getElementById('in-v-s180').value = state.video.s180;
  document.getElementById('in-v-pkgReformat').value = state.video.pkgReformat;
  document.getElementById('in-v-pkgReady').value = state.video.pkgReady;
  document.getElementById('in-v-pkgAI').value = state.video.pkgAI;

  document.getElementById('in-w-frontpage').checked = state.web.frontpage;
  document.getElementById('in-w-subpages').value = state.web.subpages;
  document.getElementById('in-w-sfx').checked = state.web.sfx;
  document.getElementById('in-w-logoGratis').checked = state.web.logoGratis;

  document.getElementById('in-b-enabled').checked = state.brochure.enabled;
  document.getElementById('in-b-pages').value = state.brochure.pages;
  document.getElementById('in-b-cover').checked = state.brochure.cover;
  document.getElementById('in-b-extragfx').value = state.brochure.extraGfxPages;

  document.getElementById('in-a-simple').value = state.ads.simple;
  document.getElementById('in-a-standard').value = state.ads.standard;
  document.getElementById('in-a-pack8').value = state.ads.pack8;

  document.getElementById('in-c-enabled').checked = state.campaign.enabled;
  document.getElementById('in-c-items').value = state.campaign.items;
  document.getElementById('in-c-master').value = state.campaign.masterFee;
  document.getElementById('in-c-rate').value = state.campaign.unitRate;
}

// Actions
function setLang(l) {
  if (!I18N[l]) return;
  state.lang = l;
  try { localStorage.setItem('calc_lang', l); } catch (_) {}
  applyTranslations();
  render();
}

function setMeta(field, val) {
  state[field] = val;
  render();
}

function setGlobalDiff(val) {
  state.globalDiff = val;
  ['video', 'web', 'brochure', 'ads', 'campaign'].forEach((m) => { state[m].diff = val; });
  render();
}

function setModDiff(mod, val) {
  state[mod].diff = val;
  render();
}

function step(mod, field, delta, minVal = 0) {
  state[mod][field] = Math.max(minVal, (parseInt(state[mod][field], 10) || 0) + delta);
  syncInputsFromState();
  render();
}

function setVal(mod, field, val, minVal = 0) {
  state[mod][field] = Math.max(minVal, parseInt(val, 10) || 0);
  render();
}

function setBool(mod, field, val) {
  state[mod][field] = Boolean(val);
  render();
}

function setGlobalOption(field, val) {
  state[field] = field === 'discountPct' ? Math.min(50, Math.max(0, parseFloat(val) || 0)) : Boolean(val);
  render();
}

function stepBrochurePages(delta) {
  setBrochurePages((parseInt(state.brochure.pages, 10) || 2) + delta, true);
}

function setBrochurePages(val, syncInput = false) {
  const p = Math.max(2, parseInt(val, 10) || 2);
  state.brochure.pages = p;
  if (p <= 20) state.brochure.extraGfxPages = 0;
  else state.brochure.extraGfxPages = Math.min(state.brochure.extraGfxPages, p - 20);
  if (syncInput) document.getElementById('in-b-pages').value = p;
  render();
}

function quickBrochure(pages) {
  state.brochure.enabled = true;
  setBrochurePages(pages, true);
  syncInputsFromState();
  render();
}

function setBrochureMidMode(mode) {
  state.brochure.midMode = mode;
  render();
}

function stepExtraGfx(delta) {
  setExtraGfx((parseInt(state.brochure.extraGfxPages, 10) || 0) + delta, true);
}

function setExtraGfx(val, syncInput = false) {
  const maxExtra = Math.max(0, (parseInt(state.brochure.pages, 10) || 2) - 20);
  const v = Math.min(maxExtra, Math.max(0, parseInt(val, 10) || 0));
  state.brochure.extraGfxPages = v;
  if (syncInput) document.getElementById('in-b-extragfx').value = v;
  render();
}

function quickCampaign(items) {
  state.campaign.enabled = true;
  state.campaign.items = items;
  syncInputsFromState();
  render();
}

function setCampaignMaster(val, fromInput = false) {
  state.campaign.masterFee = Math.max(0, parseFloat(val) || 0);
  if (!fromInput) document.getElementById('in-c-master').value = state.campaign.masterFee;
  render();
}

function setCampaignRate(val, fromInput = false) {
  state.campaign.unitRate = Math.max(0, parseFloat(val) || 0);
  if (!fromInput) document.getElementById('in-c-rate').value = state.campaign.unitRate;
  render();
}

function resetModules() {
  state.globalDiff = 1;
  state.express = false;
  state.discountPct = 0;
  state.video = { diff: 1, s15: 0, s30: 0, s60: 0, s180: 0, pkgReformat: 0, pkgReady: 0, pkgAI: 0 };
  state.web = { diff: 1, frontpage: false, subpages: 0, sfx: false, logoGratis: true };
  state.brochure = { enabled: false, diff: 1, pages: 20, midMode: 'tier', cover: true, extraGfxPages: 0 };
  state.ads = { diff: 1, simple: 0, standard: 0, pack8: 0 };
  state.campaign = { enabled: false, diff: 1, items: 25, masterFee: 100, unitRate: 12 };
}

function applyPreset(name) {
  resetModules();
  if (name === 'starter') {
    state.video.pkgReady = 1;
    state.ads.pack8 = 1;
  } else if (name === 'webVideo') {
    state.web.frontpage = true;
    state.web.subpages = 5;
    state.web.sfx = true;
    state.video.pkgReady = 1;
  } else if (name === 'brochure20') {
    state.brochure.enabled = true;
    state.brochure.pages = 20;
    state.brochure.cover = true;
  } else if (name === 'campaign25') {
    state.campaign.enabled = true;
    state.campaign.items = 25;
    state.campaign.masterFee = 100;
    state.campaign.unitRate = 12;
  }
  syncInputsFromState();
  render();
}

function switchTab(tab) {
  document.getElementById('view-calc').classList.toggle('hidden', tab !== 'calc');
  document.getElementById('view-rules').classList.toggle('hidden', tab !== 'rules');
  document.getElementById('tab-calc').classList.toggle('active', tab === 'calc');
  document.getElementById('tab-rules').classList.toggle('active', tab === 'rules');
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('show'), 2200);
}

async function copyMessage() {
  const text = document.getElementById('msg-output').value;
  try {
    await navigator.clipboard.writeText(text);
  } catch (_) {
    const ta = document.getElementById('msg-output');
    ta.select();
    document.execCommand('copy');
  }
  showToast(t().copiedToast);
}

async function copyShareLink() {
  try {
    const json = JSON.stringify(state);
    const encoded = btoa(unescape(encodeURIComponent(json)));
    const url = `${window.location.origin}${window.location.pathname}#q=${encoded}`;
    window.history.replaceState(null, '', `#q=${encoded}`);
    await navigator.clipboard.writeText(url);
    showToast(t().linkCopiedToast);
  } catch (_) {
    showToast(t().linkCopiedToast);
  }
}

function loadFromHash() {
  const hash = window.location.hash || '';
  if (!hash.startsWith('#q=')) return false;
  try {
    const decoded = decodeURIComponent(escape(atob(hash.slice(3))));
    const parsed = JSON.parse(decoded);
    if (parsed && typeof parsed === 'object') {
      Object.assign(state, parsed);
      return true;
    }
  } catch (_) {}
  return false;
}

function toggleTheme() {
  const html = document.documentElement;
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  document.getElementById('theme-icon').textContent = next === 'dark' ? '☀' : '☾';
  try { localStorage.setItem('calc_theme', next); } catch (_) {}
}

// Init
(function init() {
  try {
    const savedTheme = localStorage.getItem('calc_theme');
    if (savedTheme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      document.getElementById('theme-icon').textContent = '☀';
    }
    const savedLang = localStorage.getItem('calc_lang');
    if (savedLang && I18N[savedLang]) state.lang = savedLang;
  } catch (_) {}

  loadFromHash();
  applyTranslations();
  syncInputsFromState();
  render();
})();

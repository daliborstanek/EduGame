const README_CONTENT = `# 🛡️ KyberŠtít: Lovec Phishingu

Interaktivní webová vzdělávací hra zaměřená na rozpoznávání phishingu, smishingu (podvodných SMS) a manipulačních technik sociálního inženýrství.

## 🎯 Záměr a vzdělávací cíl
Cílem projektu je naučit uživatele kriticky hodnotit příchozí digitální komunikaci (e-maily, SMS, firemní zprávy) v bezpečném simulovaném prostředí. Namísto pasivního čtení pouček hráč aktivně vyšetřuje jednotlivé prvky zprávy pomocí **forenzního inspekčního panelu**.

### Co se hráč naučí:
1. **Analýza URL a domén:** Odhalování podvržených domén (typosquatting, např. \`rnicrosoft.com\`), klamavých subdomén (\`ceskaposta.cz.sledovani-baliku.info\`) a zkrácených odkazů.
2. **Ověřování odesílatele:** Rozpoznání rozdílu mezi zobrazovaným jménem (Display Name) a skutečnou e-mailovou adresou v hlavičce.
3. **Odolnost vůči sociálnímu inženýrství:** Rozpoznání umělého časového nátlaku, vyvolávání strachu (zablokování účtu, exekuce) nebo falešné autority (CEO fraud).

## 🎮 Herní mechaniky a zábavnost
* **Detektivní inspekce:** Kliknutím na odesílatele, předmět, odstavec textu nebo tlačítko s odkazem hráč odhalí skrytá technická metadata.
* **Označování stop (Red Flags):** Hráč může podezřelé prvky označit jako důkazy a získat bonusové body za přesnou analýzu.
* **Okamžitá zpětná vazba:** Po každém rozhodnutí hra srozumitelně vysvětlí, proč byla zpráva bezpečná nebo podvodná, a vypíše všechny skryté stopy.
* **Série (Streak) a hodnosti:** Za správné odpovědi v řadě hráč buduje sérii a na konci obdrží bezpečnostní hodnost.

## 📊 Měřitelnost dosaženého pokroku poznání
Hra sleduje úspěšnost hráče napříč třemi klíčovými kompetencemi (\`url\`, \`sender\`, \`social\`). Na závěrečné obrazovce (**Závěrečný bezpečnostní audit**) hráč vidí:
* Celkovou procentuální úspěšnost rozhodnutí.
* Počet správně identifikovaných varovných signálů vůči celkovému počtu stop.
* Rozpad znalostí po jednotlivých kategoriích v podobě přehledných ukazatelů pokroku.

## 🛠️ Použité technologie
* **HTML5** (sémantická struktura aplikace)
* **CSS3** (responzivní rozvržení Grid/Flexbox, tmavý režim)
* **Vanilla JavaScript (ES6+)** (stavový automat hry, správa scénářů a výpočet analytických metrik bez externích závislostí)
`;

const SCENARIOS = [
  {
    id: 1,
    channel: "SMS zpráva",
    categoryKey: "url",
    categoryLabel: "Analýza URL a domén",
    isPhishing: true,
    sender: {
      label: "CeskaPosta (+420 739 812 409)",
      techTitle: "Identifikátor odesílatele SMS",
      techValue: "Běžné mobilní číslo: +420 739 812 409",
      note: "Státní podnik ani velké kurýrní služby neposílají výzvy k doplatku z běžného soukromého mobilního čísla.",
      isRedFlag: true,
      clueText: "Odesláno z běžného mobilního čísla místo oficiálního textového identifikátoru."
    },
    subject: null,
    blocks: [
      {
        id: "b1",
        type: "text",
        label: "Vaše zásilka CZ84920194 byla pozastavena z důvodu chybějícího čísla popisného. Upravte adresu do 12 hodin, jinak bude balík vrácen odesílateli.",
        techTitle: "Analýza obsahu zprávy",
        techValue: "Generické oslovení bez jména + časový limit 12 hodin",
        note: "Útočníci vytvářejí umělý stres, aby oběť jednala rychle a nekontrolovala detaily.",
        isRedFlag: true,
        clueText: "Vytváření umělého časového nátlaku (12 hodin) bez konkrétních údajů o zásilce."
      },
      {
        id: "b2",
        type: "link",
        label: "Upravit doručovací údaje",
        techTitle: "Cílová URL adresa odkazu",
        techValue: "https://ceskaposta-cz.doruceni-balik24.info/track",
        note: "Skutečná doména je 'doruceni-balik24.info'. Text 'ceskaposta-cz' je pouze klamavá subdoména.",
        isRedFlag: true,
        clueText: "Podvržená doména 'doruceni-balik24.info' maskovaná subdoménou."
      }
    ],
    explanation: "Jde o klasický smishing (SMS phishing). Česká pošta nikdy nežádá úpravu adresy přes neoficiální domény typu '.info' a nepoužívá běžná mobilní čísla."
  },
  {
    id: 2,
    channel: "E-mail",
    categoryKey: "sender",
    categoryLabel: "Ověření identity odesílatele",
    isPhishing: true,
    sender: {
      label: "Podpora Microsoft <security@rnicrosoft-account.com>",
      techTitle: "Hlavička odesílatele (From)",
      techValue: "security@rnicrosoft-account.com",
      note: "Všimni si kombinace písmen 'r' a 'n' v 'rnicrosoft', která vizuálně napodobuje písmeno 'm' (typosquatting).",
      isRedFlag: true,
      clueText: "Typosquatting v doméně odesílatele ('rnicrosoft' místo 'microsoft')."
    },
    subject: {
      label: "KRITICKÉ: Neobvyklé přihlášení z Ruska (Moskva)",
      techTitle: "Analýza předmětu",
      techValue: "Vyvolání paniky z napadení účtu",
      note: "Bezpečnostní upozornění často zneužívají strach ze ztráty dat.",
      isRedFlag: false,
      clueText: ""
    },
    blocks: [
      {
        id: "b1",
        type: "text",
        label: "Zaznamenali jsme pokus o přihlášení k vašemu účtu z nového zařízení (IP: 95.161.224.12). Pokud jste to nebyli vy, okamžitě ověřte své heslo.",
        techTitle: "Text zprávy",
        techValue: "Požadavek na okamžité ověření hesla přes externí odkaz",
        note: "Legitimní poskytovatelé vás nikdy nenutí zadávat heslo přes přímý odkaz v varovném e-mailu.",
        isRedFlag: false,
        clueText: ""
      },
      {
        id: "b2",
        type: "link",
        label: "Zabezpečit účet nyní",
        techTitle: "Cílová URL adresa odkazu",
        techValue: "http://login-verify-session88.net/auth",
        note: "Odkaz vede na nezabezpečený protokol HTTP a zcela cizí doménu.",
        isRedFlag: true,
        clueText: "Odkaz vede na nešifrovanou a cizí doménu 'login-verify-session88.net'."
      }
    ],
    explanation: "Útočník použil vizuální trik 'rn' místo 'm' v názvu společnosti Microsoft a snažil se vás přimět zadat heslo na podvodném webu."
  },
  {
    id: 3,
    channel: "E-mail",
    categoryKey: "sender",
    categoryLabel: "Ověření identity odesílatele",
    isPhishing: false,
    sender: {
      label: "GitHub <noreply@github.com>",
      techTitle: "Hlavička odesílatele & SPF/DKIM",
      techValue: "noreply@github.com [Ověřeno: SPF PASS, DKIM PASS]",
      note: "Doména přesně odpovídá oficiální službě GitHub a kryptografické podpisy e-mailu jsou platné.",
      isRedFlag: false,
      clueText: ""
    },
    subject: {
      label: "[GitHub] Nové přihlášení z prohlížeče Chrome na Windows",
      techTitle: "Analýza předmětu",
      techValue: "Standardní informační notifikace",
      note: "E-mail pouze informuje o události a nevyžaduje zadání hesla.",
      isRedFlag: false,
      clueText: ""
    },
    blocks: [
      {
        id: "b1",
        type: "text",
        label: "Ahoj, k tvému účtu na GitHubu proběhlo nové přihlášení ze zařízení Windows (Praha, Česká republika). Pokud jsi to byl ty, můžeš tuto zprávu bezpečně ignorovat.",
        techTitle: "Obsah zprávy",
        techValue: "Bez nátlaku, bez požadavku na citlivé údaje",
        note: "Zpráva dává uživateli možnost nic nedělat, pokud aktivitu poznává.",
        isRedFlag: false,
        clueText: ""
      },
      {
        id: "b2",
        type: "link",
        label: "Zkontrolovat nastavení zabezpečení",
        techTitle: "Cílová URL adresa odkazu",
        techValue: "https://github.com/settings/security",
        note: "Odkaz směřuje přes HTTPS přímo na oficiální doménu github.com.",
        isRedFlag: false,
        clueText: ""
      }
    ],
    explanation: "Tato zpráva je zcela legitimní. Odesílatel má ověřenou doménu github.com, odkaz směřuje na oficiální HTTPS adresu a zpráva nevytváří umělou paniku."
  },
  {
    id: 4,
    channel: "Firemní komunikace",
    categoryKey: "social",
    categoryLabel: "Odolnost vůči sociálnímu inženýrství",
    isPhishing: true,
    sender: {
      label: "Jan Novák – Ředitel firmy <jan.novak.ceo@gmail.com>",
      techTitle: "Hlavička odesílatele",
      techValue: "jan.novak.ceo@gmail.com (Soukromý freemail)",
      note: "Ředitel firmy nepíše urgentní finanční požadavky ze soukromého bezplatného účtu na Gmailu.",
      isRedFlag: true,
      clueText: "Použití soukromého e-mailu (gmail.com) místo firemní domény."
    },
    subject: {
      label: "Urgentní úkol – diskrétní",
      techTitle: "Analýza předmětu",
      techValue: "Apel na tajnost a naléhavost (CEO Fraud)",
      note: "Typický znak tzv. CEO podvodu – útočník chce obejít standardní schvalovací procesy.",
      isRedFlag: true,
      clueText: "Požadavek na diskrétnost a obcházení běžných postupů."
    },
    blocks: [
      {
        id: "b1",
        type: "text",
        label: "Jsem teď na důležitém jednání a nemohu telefonovat. Potřebuji, abys okamžitě koupil 5 dárkových poukazů Apple po 2 000 Kč jako odměnu pro klienta a poslal mi sem jejich kódy. Proplatím ti to hned odpoledne.",
        techTitle: "Analýza sociálního inženýrství",
        techValue: "Zneužití autority + nemožnost ověření telefonem + nákup poukazů",
        note: "Dárkové poukazy (gift cards) jsou nejoblíbenějším platidlem podvodníků, protože jsou nevratné a anonymní.",
        isRedFlag: true,
        clueText: "Požadavek na nákup dárkových poukazů a výmluva, proč nelze zavolat."
      }
    ],
    explanation: "Klasický 'CEO Fraud' (podvod na ředitele). Útočník zneužívá autoritu nadřízeného, zakazuje telefonické ověření a žádá nevratné dárkové poukazy."
  },
  {
    id: 5,
    channel: "E-mail",
    categoryKey: "url",
    categoryLabel: "Analýza URL a domén",
    isPhishing: true,
    sender: {
      label: "Klientské centrum ČSOB <info@csob-klientskazona.cz>",
      techTitle: "Hlavička odesílatele",
      techValue: "info@csob-klientskazona.cz",
      note: "Oficiální doména banky je 'csob.cz', nikoliv nově registrovaná doména s pomlčkou.",
      isRedFlag: true,
      clueText: "Falešná doména 'csob-klientskazona.cz' místo oficiální 'csob.cz'."
    },
    subject: {
      label: "Vypršení platnosti vašeho bankovního klíče",
      techTitle: "Analýza předmětu",
      techValue: "Technická záminka k vynucení přihlášení",
      note: "Banky nikdy nevyžadují reaktivaci bankovní identity přes e-mailový odkaz.",
      isRedFlag: false,
      clueText: ""
    },
    blocks: [
      {
        id: "b1",
        type: "text",
        label: "Vážený kliente, z důvodu aktualizace bezpečnostních certifikátů dojde dnes o půlnoci k deaktivaci vašeho internetového bankovnictví. Pro zachování přístupu se přihlaste níže.",
        techTitle: "Analýza obsahu",
        techValue: "Hrozba zablokování účtu dnes o půlnoci",
        note: "Falešný termín 'dnes o půlnoci' má zabránit tomu, abyste si informaci ověřili na infolince.",
        isRedFlag: true,
        clueText: "Nátlak na okamžitou akci pod pohrůžkou deaktivace účtu."
      },
      {
        id: "b2",
        type: "link",
        label: "Aktivovat certifikát v bankovnictví",
        techTitle: "Cílová URL adresa odkazu",
        techValue: "https://bit.ly/3x8K9pQ-csob-auth",
        note: "Použití veřejného zkracovače URL (bit.ly) v bankovní komunikaci je zásadní varovný signál.",
        isRedFlag: true,
        clueText: "Bankovní odkaz je skrytý za veřejným zkracovačem URL (bit.ly)."
      }
    ],
    explanation: "Banky nikdy nepoužívají zkracovače odkazů (bit.ly) ani alternativní domény s pomlčkami. Do bankovnictví vždy vstupujte přes vlastní záložku nebo oficiální mobilní aplikaci."
  },
  {
    id: 6,
    channel: "E-mail",
    categoryKey: "url",
    categoryLabel: "Analýza URL a domén",
    isPhishing: false,
    sender: {
      label: "Alza.cz <objednavky@alza.cz>",
      techTitle: "Hlavička odesílatele & SPF/DKIM",
      techValue: "objednavky@alza.cz [Ověřeno: SPF PASS, DKIM PASS]",
      note: "E-mail odchází přímo z oficiální domény alespoň jednou ověřeného odesílatele alza.cz.",
      isRedFlag: false,
      clueText: ""
    },
    subject: {
      label: "Potvrzení o přijetí objednávky č. 202694812",
      techTitle: "Analýza předmětu",
      techValue: "Konkrétní číslo objednávky",
      note: "Zpráva obsahuje konkrétní identifikátor transakce.",
      isRedFlag: false,
      clueText: ""
    },
    blocks: [
      {
        id: "b1",
        type: "text",
        label: "Děkujeme za váš nákup. Vaši objednávku č. 202694812 právě připravujeme k expedici. Stav doručení můžete sledovat ve svém zákaznickém profilu.",
        techTitle: "Obsah zprávy",
        techValue: "Informační charakter bez požadavku na zadání platební karty",
        note: "Zpráva nepožaduje žádné doplatky ani zadávání přihlašovacích údajů.",
        isRedFlag: false,
        clueText: ""
      },
      {
        id: "b2",
        type: "link",
        label: "Zobrazit detail objednávky",
        techTitle: "Cílová URL adresa odkazu",
        techValue: "https://www.alza.cz/muj-ucet/objednavky",
        note: "Odkaz vede přes zabezpečené HTTPS přímo na oficiální doménu www.alza.cz.",
        isRedFlag: false,
        clueText: ""
      }
    ],
    explanation: "Jde o bezpečný transakční e-mail. Doména odesílatele i cílový odkaz přesně odpovídají oficiálnímu webu obchodníka."
  },
  {
    id: 7,
    channel: "E-mail",
    categoryKey: "social",
    categoryLabel: "Odolnost vůči sociálnímu inženýrství",
    isPhishing: true,
    sender: {
      label: "HR Oddělení <hr-benefity@moje-firma-portal.cz>",
      techTitle: "Hlavička odesílatele",
      techValue: "hr-benefity@moje-firma-portal.cz (Externí doména)",
      note: "Zpráva se tváří jako interní firemní sdělení, ale přichází z externí registrované domény.",
      isRedFlag: true,
      clueText: "Odesláno z externí domény místo interního firemního e-mailu."
    },
    subject: {
      label: "Nové čtvrtletní prémie a úprava mezd 2026",
      techTitle: "Analýza předmětu",
      techValue: "Využití zvědavosti a finanční motivace",
      note: "Témata jako mzdy, bonusy a propouštění mají nejvyšší míru prokliku.",
      isRedFlag: false,
      clueText: ""
    },
    blocks: [
      {
        id: "b1",
        type: "text",
        label: "Vážení kolegové, v příloze a na odkazu níže naleznete aktualizovaný přehled mimořádných odměn pro tento kvartál. Pro zobrazení vaší částky se přihlaste firemním e-mailem a heslem.",
        techTitle: "Analýza požadavku",
        techValue: "Sběr firemních přihlašovacích údajů (Credential Harvesting)",
        note: "Útočník cílí na vaše firemní heslo pod záminkou zobrazení tabulky s odměnami.",
        isRedFlag: true,
        clueText: "Lákání na finanční bonusy s požadavkem na zadání firemního hesla."
      },
      {
        id: "b2",
        type: "link",
        label: "Otevřít přehled odměn (Excel Online)",
        techTitle: "Cílová URL adresa odkazu",
        techValue: "https://forms-office-login.web.app/sso",
        note: "Doména 'web.app' je bezplatný hosting (Firebase), nikoliv firemní SharePoint ani Microsoft 365.",
        isRedFlag: true,
        clueText: "Přihlašovací formulář běží na veřejném hostingu 'web.app'."
      }
    ],
    explanation: "Útočníci často zneužívají témata mezd a benefitů, aby zaměstnance přiměli zadat firemní přihlašovací údaje na falešnou přihlašovací stránku."
  },
  {
    id: 8,
    channel: "SMS zpráva",
    categoryKey: "social",
    categoryLabel: "Odolnost vůči sociálnímu inženýrství",
    isPhishing: true,
    sender: {
      label: "+420 608 411 902",
      techTitle: "Identifikátor odesílatele",
      techValue: "Neznámé telefonní číslo +420 608 411 902",
      note: "Zpráva přichází z cizího čísla bez předchozí historie.",
      isRedFlag: false,
      clueText: ""
    },
    subject: null,
    blocks: [
      {
        id: "b1",
        type: "text",
        label: "Ahoj mami, rozbil se mi telefon a píšu z kamarádova čísla. Mám teď zablokované bankovnictví a potřebuju nutně zaplatit fakturu 14 500 Kč, zítra ti to hned pošlu zpátky. Můžeš mi to poslat na tento účet: 294810293/0300?",
        techTitle: "Analýza sociálního inženýrství",
        techValue: "Podvod 'Ahoj mami/tati' – zneužití rodičovského strachu",
        note: "Útočník vysvětluje cizí číslo rozbitým telefonem a žádá okamžitý převod peněz na cizí účet.",
        isRedFlag: true,
        clueText: "Výmluva na rozbitý telefon a žádost o okamžitý převod peněz na cizí účet."
      }
    ],
    explanation: "Tzv. podvod 'Ahoj mami' cílí na emoce a ochotu pomoci blízkým v nouzi. Vždy nejprve zavolejte na původní číslo svého příbuzného a situaci si ověřte."
  },
  {
    id: 9,
    channel: "E-mail",
    categoryKey: "sender",
    categoryLabel: "Ověření identity odesílatele",
    isPhishing: false,
    sender: {
      label: "Portál občana <notifikace@gov.cz>",
      techTitle: "Hlavička odesílatele & DMARC",
      techValue: "notifikace@gov.cz [Ověřeno: DMARC PASS]",
      note: "Doména 'gov.cz' je vyhrazena výhradně pro oficiální instituce veřejné správy ČR.",
      isRedFlag: false,
      clueText: ""
    },
    subject: {
      label: "Upozornění na blížící se konec platnosti dokladu",
      techTitle: "Analýza předmětu",
      techValue: "Automatická notifikace z Portálu občana",
      note: "Zpráva neobsahuje žádné přímé odkazy ke stažení příloh ani formuláře na hesla.",
      isRedFlag: false,
      clueText: ""
    },
    blocks: [
      {
        id: "b1",
        type: "text",
        label: "Dobrý den, dovolujeme si vás upozornit, že za 60 dní vyprší platnost vašeho dokladu. O výměnu můžete požádat na kterémkoliv úřadě obce s rozšířenou působností. Na tuto zprávu neodpovídejte.",
        techTitle: "Obsah zprávy",
        techValue: "Informativní charakter bez odkazů a bez nátlaku",
        note: "Zpráva vůbec neobsahuje klikací odkaz a nechává uživatele jednat standardní cestou.",
        isRedFlag: false,
        clueText: ""
      }
    ],
    explanation: "Zpráva je legitimní. Pochází z ověřené vládní domény gov.cz, nevyžaduje žádné kliknutí na odkaz ani zadání citlivých údajů."
  }
];

const state = {
  currentIndex: 0,
  score: 0,
  streak: 0,
  correctDecisions: 0,
  foundFlagsTotal: 0,
  possibleFlagsTotal: 0,
  selectedPartKey: null,
  flaggedParts: new Set(),
  categoryStats: {
    url: { correct: 0, total: 0 },
    sender: { correct: 0, total: 0 },
    social: { correct: 0, total: 0 }
  }
};

const screens = {
  start: document.getElementById("screen-start"),
  game: document.getElementById("screen-game"),
  result: document.getElementById("screen-result")
};

function showScreen(name) {
  Object.values(screens).forEach((el) => el.classList.remove("active"));
  screens[name].classList.add("active");
}

function updateHud() {
  document.getElementById("hud-score").textContent = state.score;
  document.getElementById("hud-streak").textContent = `${state.streak}🔥`;
  const currentNum = Math.min(state.currentIndex + 1, SCENARIOS.length);
  document.getElementById("hud-progress").textContent = `${
    screens.start.classList.contains("active") ? 0 : currentNum
  } / ${SCENARIOS.length}`;
}

function startGame() {
  state.currentIndex = 0;
  state.score = 0;
  state.streak = 0;
  state.correctDecisions = 0;
  state.foundFlagsTotal = 0;
  state.possibleFlagsTotal = 0;
  state.categoryStats = {
    url: { correct: 0, total: 0 },
    sender: { correct: 0, total: 0 },
    social: { correct: 0, total: 0 }
  };

  SCENARIOS.forEach((sc) => {
    if (sc.sender.isRedFlag) state.possibleFlagsTotal++;
    if (sc.subject && sc.subject.isRedFlag) state.possibleFlagsTotal++;
    sc.blocks.forEach((b) => {
      if (b.isRedFlag) state.possibleFlagsTotal++;
    });
  });

  showScreen("game");
  loadScenario(0);
}

function loadScenario(index) {
  const sc = SCENARIOS[index];
  state.selectedPartKey = null;
  state.flaggedParts.clear();
  updateHud();
  renderFlaggedList();

  document.getElementById("msg-channel").textContent = sc.channel;
  document.getElementById("msg-category").textContent = sc.categoryLabel;

  const senderBtn = document.getElementById("part-sender");
  senderBtn.textContent = sc.sender.label;
  senderBtn.className = "inspectable";
  senderBtn.onclick = () => inspectPart("sender");

  const subjectRow = document.getElementById("subject-row");
  const subjectBtn = document.getElementById("part-subject");
  if (sc.subject) {
    subjectRow.style.display = "flex";
    subjectBtn.textContent = sc.subject.label;
    subjectBtn.className = "inspectable";
    subjectBtn.onclick = () => inspectPart("subject");
  } else {
    subjectRow.style.display = "none";
  }

  const bodyContainer = document.getElementById("message-body");
  bodyContainer.innerHTML = "";

  sc.blocks.forEach((block) => {
    const btn = document.createElement("button");
    btn.id = `part-${block.id}`;
    btn.textContent = block.label;
    btn.className =
      block.type === "link"
        ? "inspectable fake-link-btn"
        : "inspectable body-block";
    btn.onclick = () => inspectPart(block.id);
    bodyContainer.appendChild(btn);
  });

  document.getElementById("inspector-output").innerHTML =
    '<div class="empty-inspector">Klikni na libovolný prvek zprávy pro zobrazení forenzní analýzy...</div>';
}

function getPartData(sc, partKey) {
  if (partKey === "sender") return sc.sender;
  if (partKey === "subject") return sc.subject;
  return sc.blocks.find((b) => b.id === partKey);
}

function inspectPart(partKey) {
  const sc = SCENARIOS[state.currentIndex];
  const partData = getPartData(sc, partKey);
  if (!partData) return;

  state.selectedPartKey = partKey;

  document.querySelectorAll(".inspectable").forEach((el) => {
    el.classList.remove("selected");
  });
  const targetEl = document.getElementById(`part-${partKey}`);
  if (targetEl) targetEl.classList.add("selected");

  const isFlagged = state.flaggedParts.has(partKey);
  const output = document.getElementById("inspector-output");

  output.innerHTML = `
    <div class="tech-detail-title">${partData.techTitle}</div>
    <div class="tech-detail-value">${partData.techValue}</div>
    <p class="tech-detail-note">${partData.note}</p>
    <button class="btn-flag-toggle ${isFlagged ? "active" : ""}" id="btn-toggle-flag">
      ${isFlagged ? "🚩 Označeno jako varovný signál (Zrušit)" : "🚩 Označit jako varovný signál"}
    </button>
  `;

  document.getElementById("btn-toggle-flag").onclick = () => {
    toggleFlag(partKey);
    inspectPart(partKey);
  };
}

function toggleFlag(partKey) {
  const targetEl = document.getElementById(`part-${partKey}`);
  if (state.flaggedParts.has(partKey)) {
    state.flaggedParts.delete(partKey);
    if (targetEl) targetEl.classList.remove("flagged");
  } else {
    state.flaggedParts.add(partKey);
    if (targetEl) targetEl.classList.add("flagged");
  }
  renderFlaggedList();
}

function renderFlaggedList() {
  const sc = SCENARIOS[state.currentIndex];
  const list = document.getElementById("flagged-list");
  document.getElementById("flagged-count").textContent = state.flaggedParts.size;
  list.innerHTML = "";

  state.flaggedParts.forEach((key) => {
    const data = getPartData(sc, key);
    if (!data) return;
    const li = document.createElement("li");
    li.textContent = data.techTitle;
    list.appendChild(li);
  });
}

function evaluateVerdict(userSaysPhishing) {
  const sc = SCENARIOS[state.currentIndex];
  const isCorrect = userSaysPhishing === sc.isPhishing;

  state.categoryStats[sc.categoryKey].total++;

  let roundPoints = 0;
  let trueFlagsInScenario = [];

  const allParts = [
    { key: "sender", data: sc.sender },
    ...(sc.subject ? [{ key: "subject", data: sc.subject }] : []),
    ...sc.blocks.map((b) => ({ key: b.id, data: b }))
  ];

  allParts.forEach(({ key, data }) => {
    if (data.isRedFlag) {
      trueFlagsInScenario.push(data.clueText);
      if (state.flaggedParts.has(key)) {
        roundPoints += 50;
        state.foundFlagsTotal++;
      }
    }
  });

  if (isCorrect) {
    state.correctDecisions++;
    state.categoryStats[sc.categoryKey].correct++;
    state.streak++;
    roundPoints += 100 + state.streak * 15;
  } else {
    state.streak = 0;
  }

  state.score += roundPoints;
  updateHud();
  showFeedbackModal(isCorrect, sc, trueFlagsInScenario, roundPoints);
}

function showFeedbackModal(isCorrect, sc, clues, points) {
  const modal = document.getElementById("feedback-modal");
  const icon = document.getElementById("feedback-icon");
  const title = document.getElementById("feedback-title");
  const explanation = document.getElementById("feedback-explanation");
  const cluesBox = document.getElementById("feedback-clues");
  const pointsEl = document.getElementById("feedback-points");

  icon.textContent = isCorrect ? "🎯" : "⚠️";
  title.textContent = isCorrect
    ? sc.isPhishing
      ? "Správně! Phishing úspěšně zneškodněn."
      : "Správně! Zpráva je legitimní."
    : sc.isPhishing
      ? "Pozor! Tohle byl phishingový útok."
      : "Planý poplach! Šlo o bezpečnou zprávu.";

  title.style.color = isCorrect ? "#34d399" : "#f87171";
  explanation.textContent = sc.explanation;

  if (clues.length > 0) {
    cluesBox.style.display = "block";
    cluesBox.innerHTML = `<strong>Klíčové varovné signály v této zprávě:</strong><ul>${clues
      .map((c) => `<li>${c}</li>`)
      .join("")}</ul>`;
  } else {
    cluesBox.style.display = "none";
  }

  pointsEl.textContent = `+${points} bodů`;
  modal.classList.add("active");
}

function nextCase() {
  document.getElementById("feedback-modal").classList.remove("active");
  state.currentIndex++;

  if (state.currentIndex < SCENARIOS.length) {
    loadScenario(state.currentIndex);
  } else {
    showResults();
  }
}

function showResults() {
  showScreen("result");
  document.getElementById("hud-progress").textContent = `${SCENARIOS.length} / ${SCENARIOS.length}`;

  const accuracyPct = Math.round((state.correctDecisions / SCENARIOS.length) * 100);
  document.getElementById("final-score").textContent = state.score;
  document.getElementById("final-accuracy").textContent = `${accuracyPct}%`;
  document.getElementById("final-flags").textContent = `${state.foundFlagsTotal} / ${state.possibleFlagsTotal}`;

  let rank = "Začínající uživatel";
  let summary = "Máš základy, ale podvodníci tě ještě dokážou nachytat. Zkus si simulaci zopakovat a všímej si detailů v URL adresách.";
  if (accuracyPct >= 85) {
    rank = "Kybernetický strážce (Expert)";
    summary = "Skvělá práce! Dokážeš spolehlivě odhalit podvržené domény i manipulační techniky sociálního inženýrství.";
  } else if (accuracyPct >= 60) {
    rank = "Pokročilý analytik";
    summary = "Dobrý výkon. Většinu hrozeb jsi odhalil, ale u sofistikovanějších scénářů se vyplatí pečlivěji kontrolovat odesílatele.";
  }

  document.getElementById("result-rank").textContent = rank;
  document.getElementById("result-summary").textContent = summary;

  ["url", "sender", "social"].forEach((key) => {
    const stat = state.categoryStats[key];
    const pct = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
    document.getElementById(`skill-${key}-pct`).textContent = `${pct}%`;
    setTimeout(() => {
      document.getElementById(`skill-${key}-bar`).style.width = `${pct}%`;
    }, 100);
  });
}

document.getElementById("btn-start-game").onclick = startGame;
document.getElementById("btn-restart-game").onclick = startGame;
document.getElementById("btn-verdict-safe").onclick = () => evaluateVerdict(false);
document.getElementById("btn-verdict-phishing").onclick = () => evaluateVerdict(true);
document.getElementById("btn-next-case").onclick = nextCase;

const readmeModal = document.getElementById("readme-modal");
document.getElementById("readme-text").textContent = README_CONTENT;

document.getElementById("btn-open-readme").onclick = () => {
  readmeModal.classList.add("active");
};

document.getElementById("btn-close-readme").onclick = () => {
  readmeModal.classList.remove("active");
};

document.getElementById("btn-copy-readme").onclick = (e) => {
  navigator.clipboard.writeText(README_CONTENT);
  const btn = e.target;
  btn.textContent = "Zkopírováno ✓";
  setTimeout(() => {
    btn.textContent = "Kopírovat Markdown";
  }, 2000);
};
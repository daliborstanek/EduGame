# 🛡️ KyberŠtít: Lovec Phishingu

Stránka hry: https://daliborstanek.github.io/EduGame/

Interaktivní webová vzdělávací hra zaměřená na rozpoznávání phishingu, smishingu (podvodných SMS) a manipulačních technik sociálního inženýrství.

## 🎯 Záměr a vzdělávací cíl
Cílem projektu je naučit uživatele kriticky hodnotit příchozí digitální komunikaci (e-maily, SMS, firemní zprávy) v bezpečném simulovaném prostředí. Namísto pasivního čtení pouček hráč aktivně vyšetřuje jednotlivé prvky zprávy pomocí **forenzního inspekčního panelu**.

### Co se hráč naučí:
1. **Analýza URL a domén:** Odhalování podvržených domén (typosquatting, např. `rnicrosoft.com`), klamavých subdomén (`ceskaposta-cz.doruceni-balik24.info`) a zkrácených odkazů.
2. **Ověřování odesílatele:** Rozpoznání rozdílu mezi zobrazovaným jménem (Display Name) a skutečnou e-mailovou adresou v hlavičce.
3. **Odolnost vůči sociálnímu inženýrství:** Rozpoznání umělého časového nátlaku, vyvolávání strachu (zablokování účtu) nebo falešné autority (CEO fraud).

## 🎮 Herní mechaniky a zábavnost
* **Detektivní inspekce:** Kliknutím na odesílatele, předmět, odstavec textu nebo tlačítko s odkazem hráč odhalí skrytá technická metadata.
* **Označování stop (Red Flags):** Hráč může podezřelé prvky označit jako důkazy a získat bonusové body za přesnou analýzu.
* **Okamžitá zpětná vazba:** Po každém rozhodnutí hra srozumitelně vysvětlí, proč byla zpráva bezpečná nebo podvodná, a vypíše všechny skryté stopy.
* **Série (Streak) a hodnosti:** Za správné odpovědi v řadě hráč buduje sérii a na konci obdrží bezpečnostní hodnost.

## 📊 Měřitelnost dosaženého pokroku poznání
Hra sleduje úspěšnost hráče napříč třemi klíčovými kompetencemi (`url`, `sender`, `social`). Na závěrečné obrazovce (**Závěrečný bezpečnostní audit**) hráč vidí:
* Celkovou procentuální úspěšnost rozhodnutí.
* Počet správně identifikovaných varovných signálů vůči celkovému počtu stop.
* Rozpad znalostí po jednotlivých kategoriích v podobě přehledných ukazatelů pokroku.

## 🛠️ Použité technologie
* **HTML5** (sémantická struktura aplikace)
* **CSS3** (responzivní rozvržení Grid/Flexbox, tmavý režim)
* **Vanilla JavaScript (ES6+)** (stavový automat hry, správa scénářů a výpočet analytických metrik bez externích závislostí)

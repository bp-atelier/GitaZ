# Glossary — Hindi (`hi`)

> Status: **Locked (Baseline for QA)**
> Last Updated: 2026-12-31

Primary priority language. Focus: **standard modern Hindi word spacing** (separate joined postpositions like `अर्जुनने` → `अर्जुन ने`, `सेनाओंमें` → `सेनाओं में`, `सुखकी` → `सुख की`, `होनेपर` → `होने पर`, `दोषोंसे` → `दोषों से`, `रथके` → `रथ के`), typo/OCR fixes, clean Devanagari punctuation (replace Bengali `৷` `U+09F7`), and accurate faithful meaning.

## 1. Standard Spacing Rules (Hindi — Critical)

| Joined (Wrong) | Spaced (Correct) | Rule |
|---|---|---|
| `अर्जुनने`, `भगवान्ने`, `संजयने` | `अर्जुन ने`, `भगवान् ने`, `संजय ने` | Separate postposition `ने` from nouns/names |
| `सेनाओंमें`, `युद्धमें`, `तुम्हारेमें`, `होनेपर` | `सेनाओं में`, `युद्ध में`, `तुम्हारे में`, `होने पर` | Separate `में` and `पर` from nouns (keep standard pronouns like `इसमें`, `उसमें`, `जिसमें`, `उनमें`, `इनमें`, `आपस में`, `उन पर`, `इन पर`) |
| `पिताओंको`, `स्वजनोंको`, `सुखकी`, `रथके`, `दोषोंसे` | `पिताओं को`, `स्वजनों को`, `सुख की`, `रथ के`, `दोषों से` | Separate `को`, `के`, `की`, `का`, `से` from nouns/names/verbs |
| `कहाँसे`, `उनपर`, `जिनके` | `कहाँ से`, `उन पर` (keep `जिनके`/`उनके`/`उसके`/`इसके`/`जिसके`/`मेरे`/`तेरे`/`तुम्हारे`/`हमारे`) | Do **not** split standard fused Hindi pronouns (`उसके`, `इसके`, `उनके`, `इनके`, `जिनके`, `जिसके`, `किसके`, `सबके`, `अपने`) |
| `थाउसकी`, `हैइन्द्रियों`, `अर्थ हैमृत्तिका` | `था, उसकी`, `है — इन्द्रियों`, `अर्थ है — मृत्तिका` | Restore missing spaces around clauses and punctuation |
| `मातापिता`, `भाईभतीजे`, `इधरउधर`, `साथसाथ` | `माता-पिता`, `भाई-भतीजे`, `इधर-उधर`, `साथ-साथ` | Use hyphens for standard Hindi dvandva/reduplicative compounds |
| `आदि...` with Bengali `৷` (`U+09F7`) | `...` or `।` / `॥` (Devanagari `U+0964` / `U+0965`) | Zero Bengali `৷` (`U+09F7`) allowed anywhere |
| `धनुषवाले`, `करनेवाले`, `हड़पनेवाले`, `इच्छावाले`, `राजालोग`, `हमलोग` | `धनुष वाले`, `करने वाले`, `हड़पने वाले`, `इच्छा वाले`, `राजा लोग`, `हम लोग` | Always separate `-वाले`/`-वाला`/`-वाली` and `-लोग`/`-लोगों` (and compound modifiers like `व्यवस्थित रूप`) |

## 2. Common Spelling / OCR Fixes to Watch For

| Incorrect | Correct |
|---|---|
| `सार्मथ्य` | `सामर्थ्य` |
| `उतेंजना` | `उत्तेजना` |
| `वापस` (when meaning dwelling in hell, e.g. `1-44`) | `वास` |
| `सुपरचित` | `सुपरिचित` |
| `मनसंभ्रम` | `मनःसंभ्रम` / `मनोभ्रम` |
| `सम्भवत` / `अत` / `निश्चित` | `सम्भवतः` / `अतः` |
| `किये`, `दिये`, `लिये`, `हुये`, `जायगा`, `जायगी`, `जायेंगे` | Standardize consistently (`किये`/`किए`, `जायगा`/`जाएगा` — prefer clear, natural modern Hindi without breaking poetic feel) |
| `पाँचजन्य` vs `पाञ्चजन्य`, `धनञ्जय` vs `धनंजय`, `हृषीकेष` | `हृषीकेश`, consistent anusvara/panchamakshara |

## 3. Canonical Names & Sacred Terms

| Term | Canonical Hindi |
|---|---|
| Krishna | `श्रीकृष्ण` / `कृष्ण` |
| Arjuna | `अर्जुन` |
| Dhritarashtra | `धृतराष्ट्र` |
| Sanjaya | `संजय` |
| Duryodhana | `दुर्योधन` |
| Bhishma | `भीष्म` |
| Drona | `द्रोणाचार्य` / `द्रोण` |
| Bhima | `भीम` / `भीमसेन` |
| Yudhishthira | `युधिष्ठिर` |
| Kunti / Pritha | `कुन्ती` / `पृथा` |
| Draupadi | `द्रौपदी` |
| Abhimanyu | `अभिमन्यु` |
| Karna | `कर्ण` |
| Dhrishtadyumna | `धृष्टद्युम्न` |
| Shikhandi | `शिखण्डी` |
| Ashwatthama | `अश्वत्थामा` |
| Vikarna | `विकर्ण` |
| Hrishikesha | `हृषीकेश` |
| Keshava / Madhava / Govinda / Janardana | `केशव` / `माधव` / `गोविन्द` / `जनार्दन` |
| Dharma / Adharma | `धर्म` / `अधर्म` |
| Karma / Yoga / Bhakti / Jnana | `कर्म` / `योग` / `भक्ति` / `ज्ञान` |
| Atman / Brahman / Paramatman | `आत्मा` / `ब्रह्म` / `परमात्मा` |
| Gunas (Sattva / Rajas / Tamas) | `गुण` (`सत्त्व`, `रजस्`, `तमस्`) |
| Brand terms kept verbatim | `GitaZ`, `UPI ID`, `GitHub`, `Buy Me a Coffee` |

## 4. Tone & Punctuation
- Verses (`verses-hi.json`): calm, clear, faithful modern Hindi with proper spacing and Devanagari punctuation (`।`, `—`, `।`).
- Insights (`insights-hi.json`): clear `explanationHi` (no truncated/garbled sentences like `1-29`, no missing punctuation) + natural, warm, grounded modern Hindi `genzTake`.

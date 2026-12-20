# Data formats

Everything is UTF-8. Files ending in `.gz` are gzip-compressed and open with any gzip tool (`zcat`, Python's `gzip`, Node's `zlib`).

| File | What it holds |
|---|---|
| `data/full/a.jsonl.gz` ... `z.jsonl.gz`, `other.jsonl.gz` | The full dictionary, one JSON object per line, split by first letter (`other` holds words that start with a digit or symbol). |
| `data/full/simple.tsv.gz` | One row per headword and part of speech: `word`, `part_of_speech`, `meaning` (the first meaning only). The quickest way in. |
| `data/kids/kids.jsonl` | The kids' dictionary, one JSON object per word. |
| `data/kids/kids.tsv` | The kids' dictionary as a table, one row per meaning: `word`, `part_of_speech`, `meaning`, `example`, `label`. |
| `data/kids/forms.json` | Kids' word forms: maps a form a reader may meet (`"bees"`) to `[headword, note]` (`["bee", "Plural of bee"]`). |
| `data/stats.json` | Counts for this release, and the Lumin Lookup data version it was exported from. |

## The full dictionary (`data/full/*.jsonl.gz`)

Each line is one of two kinds of record.

**A cross-reference** has only `w` and `r`. It points a spelling, form or abbreviation to the entry that explains it:

```json
{"w":"B & B","r":[["bed and breakfast","Initialism of bed and breakfast"]]}
```

**An entry** has `w`, `f` and `p`, and usually more:

| Field | Meaning |
|---|---|
| `w` | The headword, as written. |
| `f` | How common the word is, from 0 (very rare) to about 80 (the most common words), from wordfreq (the Zipf scale times 10). |
| `p` | Parts of speech, in the order Lumin shows them. Each has `p` (the part of speech, such as `noun`), `s` (its meanings) and sometimes `fm` (its forms, such as plurals and past tenses). |
| `ipa` | American pronunciation in the International Phonetic Alphabet. |
| `uk` | British pronunciation, where it differs. |
| `say` | An easy sounds-like respelling, with the stressed part in capitals (`uhb-SUR-duh-tee`). |
| `syl` | Syllable breaks (`z-fight·ing`). |
| `rk` | Rhyme key: the sounds from the last stressed vowel on (CMU Pronouncing Dictionary symbols). Words with the same key rhyme. |
| `o` | Word origins. Each has `t` (the story in words), `ch` (the chain of earlier words as `[language, word, meaning]`), `pos` (the parts of speech it explains) and sometimes `y` (a year). |
| `fam` | Word family: related words, such as `{"rel": ["DNA", "A-DNA"]}`. |
| `also` | Other entries worth seeing, as `[word, note]`. |
| `cf` | "Often mixed up" tips: `[other word, how to tell them apart]`. Written for Lumin. |
| `un` | "Choosing the right word" notes: `{"w": [a group of similar words], "n": "how they differ"}`. Written for Lumin. |
| `vf` | For a verb form: `[base verb, note, ...]`. |
| `src` | The Wiktionary page the text came from, when it is spelled differently from the headword. |

**A meaning** (each item of `s`):

| Field | Meaning |
|---|---|
| `d` | The meaning, in plain words. |
| `fd` | The original, longer dictionary wording, where `d` was shortened. |
| `dn` | Where a short meaning comes from (`"from dark"`). |
| `l` | Labels, such as `Slang`, `Formal`, `Chemistry` or `Archaic`. |
| `e` | Example sentences (up to three). |
| `es` | Where each example came from, in the same order as `e`: `"c"` means written for Lumin; `"t<id>:<author>"` means Tatoeba sentence `<id>` by `<author>` (see `https://tatoeba.org/en/sentences/show/<id>`); `"wn"` means Open English WordNet. With no `es`, the examples come from Wiktionary. |
| `qt` | Quotations from published writing, each `[quote, citation]`, from Wiktionary. |
| `syn`, `near`, `ant` | Synonyms, near-synonyms and opposites. |
| `sub` | Narrower meanings under this one, each with its own `d` and the same optional fields. |
| `x` | For a meaning that only points elsewhere ("Alternative spelling of ..."), the word it points to. |
| `gl` | Short grammar notes (`"past: lay, past participle: lain"`). |

## The kids' dictionary (`data/kids/kids.jsonl`)

| Field | Meaning |
|---|---|
| `w` | The headword. |
| `f` | How common the word is (same scale as above). |
| `ipa`, `uk`, `say` | Pronunciations, as above. |
| `m` | Meanings, at most three per part of speech, in plain words. Each has `p` (part of speech), `d` (the meaning), and sometimes `e` (one example sentence written for Lumin) and `l` (labels). |

Every example sentence in the kids' dictionary was written for Lumin. None comes from the open web.

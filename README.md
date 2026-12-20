<p align="center">
  <a href="https://karimabaz.github.io/lumin-dictionaries/"><img src="site/img/banner.jpg" alt="Lumin Dictionaries: two free English dictionaries, one for everyone and one made for kids" width="100%"></a>
</p>

<p align="center">
  <a href="https://karimabaz.github.io/lumin-dictionaries/"><b>Look up a word</b></a>
  &nbsp;&middot;&nbsp;
  <a href="#download">Download</a>
  &nbsp;&middot;&nbsp;
  <a href="SCHEMA.md">Data guide</a>
  &nbsp;&middot;&nbsp;
  <a href="CREDITS.md">Credits</a>
</p>

<p align="center">
  <img alt="Data: CC BY-SA 4.0" src="https://img.shields.io/badge/data-CC%20BY--SA%204.0-7a1f24?style=flat-square">
  <img alt="Code: Apache 2.0" src="https://img.shields.io/badge/code-Apache%202.0-7a1f24?style=flat-square">
  <img alt="226,000 entries" src="https://img.shields.io/badge/full%20dictionary-226%2C000%20entries-a77b2f?style=flat-square">
  <img alt="30,838 kids' words" src="https://img.shields.io/badge/kids'%20dictionary-30%2C838%20words-a77b2f?style=flat-square">
  <img alt="Free" src="https://img.shields.io/badge/price-free-2b211c?style=flat-square">
</p>

<br>

Good dictionary data shouldn't sit behind a license fee. A child learning to read, a teacher building a word game, a developer making a reading app: they all deserve a dictionary they can use, study and improve.

So here are two, free and open, under the same Creative Commons license as Wikipedia. They are the dictionaries inside [Lumin Lookup](https://luminliteracy.com), the free dictionary app from Lumin Literacy.

<table>
<tr>
<td width="50%" valign="top">

### 🧒 The kids' dictionary

**30,838 words** chosen on purpose from the books, word lists and lessons children actually meet.

- Plain meanings, at most three per part of speech (65,735 in all)
- Example sentences written for young readers (5,410 so far, more on the way)
- American and British pronunciation, plus an easy sounds-like spelling (`LAN·turn`)
- Word forms a reader meets (`bees`, `ran`) pointing to their headword

</td>
<td width="50%" valign="top">

### 📚 The full dictionary

**226,000 entries** with everything Lumin Lookup knows.

- 415,121 meanings in plain words, with the original wording kept
- 127,537 example sentences and thousands of quotations
- Word origins, synonyms, opposites and rhymes
- "Often mixed up" tips and "Choosing the right word" notes
- 284,880 spellings, forms and abbreviations that point to the right entry

</td>
</tr>
</table>

<p align="center">
  <img src="site/img/preview-kids.jpg" alt="The kids' dictionary entry for lantern" width="49%">
  <img src="site/img/preview-full.jpg" alt="The full dictionary entry for serendipity" width="49%">
</p>

## How the kids' dictionary is made

Most "kid-safe" word lists start from a big dictionary and try to block the bad parts. That never ends: there is always another phrasing nobody thought of. This one works the other way round.

1. **Start from what children read.** The word list comes from the words kids meet in Lumin's children's books, vocabulary lessons and reading themes.
2. **Keep the everyday meanings.** At most three meanings per part of speech, the ones a young reader needs.
3. **Write fresh examples.** Every example sentence was written for Lumin. None is scraped from the web.
4. **Review it like a children's dictionary.** Calm, factual entries about history, illness, faith and families stay, the way they do in published children's dictionaries. Crude or sexual meanings, drinking and smoking scenes, graphic violence, horror and slurs are left out.

No filter is perfect. If you spot something that doesn't belong, please [open an issue](https://github.com/karimabaz/lumin-dictionaries/issues) and it will come out.

## Download

| File | What it is | Size |
|---|---|---|
| [`data/kids/kids.tsv`](data/kids/kids.tsv) | Kids' dictionary as a table: word, part of speech, meaning, example, label | 5 MB |
| [`data/kids/kids.jsonl`](data/kids/kids.jsonl) | Kids' dictionary with pronunciations, one word per line | 8 MB |
| [`data/kids/forms.json`](data/kids/forms.json) | Kids' word forms and the headword each belongs to | 1 MB |
| [`data/full/simple.tsv.gz`](data/full/simple.tsv.gz) | Full dictionary, one meaning per word and part of speech | 8 MB |
| [`data/full/`](data/full) | Full dictionary with every field, one file per letter (`a.jsonl.gz` to `z.jsonl.gz`) | 45 MB |

Or take it all: `git clone https://github.com/karimabaz/lumin-dictionaries.git`

Every field is explained in the [data guide](SCHEMA.md).

## Use it

**Python**

```python
import gzip, json

with gzip.open("data/full/s.jsonl.gz", "rt", encoding="utf-8") as f:
    for line in f:
        entry = json.loads(line)
        if entry["w"] == "serendipity":
            for meaning in entry["p"][0]["s"]:
                print("-", meaning["d"])
```

**JavaScript (Node)**

```js
import { readFileSync } from "node:fs";

const kids = readFileSync("data/kids/kids.jsonl", "utf8")
  .split("\n").filter(Boolean).map((line) => JSON.parse(line));

const lantern = kids.find((e) => e.w === "lantern");
console.log(lantern.m[0].d, "|", lantern.m[0].e);
```

**The command line**

```sh
grep -P "^lantern\t" data/kids/kids.tsv
zcat data/full/simple.tsv.gz | grep -P "^serendipity\t"
```

## Sharing and credit

The data is free to use, share and build on, including in paid products, under [CC BY-SA 4.0](LICENSE). Two things in return:

- **Give credit**, for example: *Lumin Dictionaries by B7 Collective LLC, from Wiktionary, Open English WordNet, Tatoeba, the CMU Pronouncing Dictionary, wordfreq and the Moby Thesaurus. CC BY-SA 4.0.*
- **Share alike.** If you change the data and share it, share your version under CC BY-SA 4.0 too.

These dictionaries are built on the work of thousands of volunteers at [Wiktionary](https://en.wiktionary.org), [Open English WordNet](https://en-word.net) and [Tatoeba](https://tatoeba.org), and on the [CMU Pronouncing Dictionary](https://github.com/cmusphinx/cmudict), [wordfreq](https://github.com/rspeer/wordfreq) and the Moby Thesaurus. Some example sentences and notes were written with AI help and reviewed. Full details are in [CREDITS.md](CREDITS.md).

The look-up page's code (`index.html` and `site/`) is under the [Apache License 2.0](LICENSE-CODE), so you can reuse it freely too. The Lumin name, seal and logo belong to B7 Collective LLC and are not covered by either license. The Lumin apps themselves are not open source; only the dictionaries and this page are.

## Updates

The kids' dictionary is still growing: new example sentences are being written for the most common words, and they will land here as they are reviewed. Watch or star the repository to hear about new releases.

<br>

## About Lumin Literacy

These dictionaries come from [Lumin Literacy](https://luminliteracy.com), a family of free reading apps for kids and adults: **Lumin Reader** for the great books, **Lumin Vocab** for building your vocabulary, **Lumin Lookup** for the word you meant, and **Lumin Coach** for close reading and clear thinking. They are free, with no ads, and made to help people become well-read, well-spoken, well-informed and well-written.

## Ownership

Lumin Dictionaries are owned by **B7 Collective LLC**, the company behind [Lumin Literacy](https://luminliteracy.com), and released to everyone under the licenses above. The parts that come from Wiktionary, Open English WordNet, Tatoeba, the CMU Pronouncing Dictionary, wordfreq and the Moby Thesaurus still belong to their contributors and keep their own licenses, as listed in [CREDITS.md](CREDITS.md).

<p align="center">
  <img src="site/img/seal-256.webp" width="56" alt=""><br>
  <sub>&copy; 2026 B7 Collective LLC. Made by <a href="https://github.com/karimabaz">Karim Baz</a> for <a href="https://luminliteracy.com">Lumin Literacy</a>. Free, for every reader.</sub>
</p>

#!/usr/bin/env python3
"""Récupère, découpe et vérifie la fraîcheur du RGPD et de l'AI Act.

Source : Office des publications de l'UE (Cellar), données ouvertes, réutilisation
autorisée (décision 2011/833/UE). Seule la version publiée au JOUE fait foi.

Usage :
  python3 scripts/legal_texts.py check            # compare avec sources.lock.json, code 10 si nouveauté
  python3 scripts/legal_texts.py update           # télécharge la dernière version consolidée et régénère
  python3 scripts/legal_texts.py build --from DIR # régénère depuis des fichiers déjà téléchargés

Bibliothèque standard uniquement.
"""
from __future__ import annotations

import datetime as dt
import hashlib
import json
import re
import sys
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
KNOWLEDGE = ROOT / "knowledge"
LOCK = KNOWLEDGE / "sources.lock.json"
SPARQL = "https://publications.europa.eu/webapi/rdf/sparql"
CELLAR = "http://publications.europa.eu/resource/celex/"
UA = "rgpd-ai-act-kit (+https://github.com/RoYaL63/rgpd-ai-act-kit)"
NS = "{http://www.w3.org/1999/xhtml}"

TEXTS = {
    "rgpd": {
        "celex": "32016R0679",
        "nom": "Règlement (UE) 2016/679 (RGPD)",
        "court": "RGPD",
        "eli": "http://data.europa.eu/eli/reg/2016/679/oj",
    },
    "ai-act": {
        "celex": "32024R1689",
        "nom": "Règlement (UE) 2024/1689 (AI Act / règlement sur l'intelligence artificielle)",
        "court": "AI Act",
        "eli": "http://data.europa.eu/eli/reg/2024/1689/oj",
    },
}


# --------------------------------------------------------------------------- réseau
def http_get(url: str, accept: str, lang: str | None = "fra") -> bytes:
    headers = {"Accept": accept, "User-Agent": UA}
    if lang:
        headers["Accept-Language"] = lang
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=120) as r:
        return r.read()


def latest_versions(celex: str) -> dict:
    """Dernière version consolidée et liste des corrigenda connus de Cellar."""
    base = celex[1:]  # 2016R0679
    q = f"""PREFIX cdm: <http://publications.europa.eu/ontology/cdm#>
SELECT DISTINCT ?celex WHERE {{ ?w cdm:resource_legal_id_celex ?celex .
FILTER(STRSTARTS(STR(?celex), "0{base}-") || STRSTARTS(STR(?celex), "3{base}R")) }}"""
    url = SPARQL + "?" + urllib.parse.urlencode({"query": q})
    data = json.loads(http_get(url, "application/sparql-results+json", None))
    ids = sorted({b["celex"]["value"] for b in data["results"]["bindings"]})
    conso = sorted(i for i in ids if i.startswith("0"))
    corr = sorted(i for i in ids if "R(" in i)
    return {"consolidee": conso[-1] if conso else None, "corrigenda": corr}


def amending_acts(xhtml: bytes) -> list[str]:
    acts = re.findall(rb'title="(3\d{4}[A-Z]\d{4}[^:"]*): (?:INSERTED|REPLACED|DELETED|AMENDED)"', xhtml)
    return sorted({a.decode() for a in acts})


# --------------------------------------------------------------------------- rendu
def cls(el) -> str:
    return el.get("class", "")


def clean(t: str) -> str:
    t = t.replace(" ", " ")
    t = re.sub(r"▼\w+|►\w+|◄", "", t)
    return re.sub(r"\s+", " ", t).strip()


def text_of(el) -> str:
    parts = []
    # itertext en évitant les renvois de modification (▼M1…)
    def walk(e):
        if "modref" in cls(e) or cls(e) == "arrow":
            if e.tail:
                parts.append(e.tail)
            return
        if e.text:
            parts.append(e.text)
        for c in e:
            walk(c)
        if e is not el and e.tail:
            parts.append(e.tail)
    walk(el)
    return clean("".join(parts))


def render(el, depth: int = 0) -> list[str]:
    """Convertit un sous-arbre XHTML EUR-Lex (consolidé ou JO) en lignes Markdown."""
    out: list[str] = []
    ind = "  " * depth
    c = cls(el)
    tag = el.tag.replace(NS, "")

    if "modref" in c or c in ("arrow", "footnote", "title-article-norm", "oj-ti-art") or "eli-title" in c:
        return out
    if "grid-list" in c and "grid-container" in c:
        label = ""
        body = []
        for ch in el:
            cc = cls(ch)
            if "grid-list-column-1" in cc:
                label = text_of(ch)
            elif "grid-list-column-2" in cc:
                body = block_children(ch, depth + 1)
        first = body[0].strip() if body else ""
        out.append(f"{ind}- {label} {first}".rstrip())
        out.extend(body[1:])
        return out
    if tag == "table":
        rows = []
        for tr in el.iter(NS + "tr"):
            cells = [text_of(td) for td in tr if td.tag in (NS + "td", NS + "th")]
            cells = [x for x in cells if x]
            if cells:
                rows.append(cells)
        # tableau de liste (JO) : 2 colonnes "a)" + texte
        if rows and all(len(r) == 2 and len(r[0]) <= 8 for r in rows):
            for r in rows:
                out.append(f"{ind}- {r[0]} {r[1]}")
        else:
            for r in rows:
                out.append(ind + " | ".join(r))
                out.append("")
        return out
    if "norm" in c and tag == "div" and any(cls(ch) == "no-parag" for ch in el):
        num = ""
        rest = []
        for ch in el:
            if cls(ch) == "no-parag":
                num = text_of(ch)
            else:
                rest.extend(render(ch, depth))
        first = rest[0].strip() if rest else ""
        out.append(f"{ind}{num} {first}".strip())
        out.extend(rest[1:])
        out.append("")
        return out
    if tag == "p" or (tag == "div" and not list(el)):
        t = text_of(el)
        if t:
            out.append(ind + t)
            out.append("")
        return out
    # conteneur
    if el.text and el.text.strip():
        out.append(ind + clean(el.text))
    for ch in el:
        out.extend(render(ch, depth))
        if ch.tail and ch.tail.strip():
            out.append(ind + clean(ch.tail))
    return out


def block_children(el, depth):
    lines = []
    if el.text and el.text.strip():
        lines.append("  " * depth + clean(el.text))
    for ch in el:
        lines.extend(render(ch, depth))
    lines = [l for l in lines if l.strip()]
    return lines


def tidy(lines: list[str]) -> str:
    txt = "\n".join(lines)
    txt = re.sub(r"\n{3,}", "\n\n", txt)
    return txt.strip() + "\n"


# --------------------------------------------------------------------------- extraction
def parse(xhtml: bytes):
    # les fichiers Cellar sont du XHTML bien formé
    return ET.fromstring(xhtml)


def find_by_id(root, prefix):
    return [e for e in root.iter() if (e.get("id") or "").startswith(prefix)]


def chapters_map(root):
    """Associe chaque id d'article à son chapitre (titre)."""
    res = {}
    for cpt in root.iter():
        i = cpt.get("id") or ""
        if re.fullmatch(r"cpt_[IVXLC]+", i):
            ttl = cpt.find(f"./{NS}div[@class='eli-title']")
            heads = [text_of(p) for p in cpt if p.tag == NS + "p" and "title-division" in cls(p)]
            if not heads:
                heads = [text_of(p) for p in cpt.iter(NS + "p") if "title-division" in cls(p) or "oj-ti-section" in cls(p)][:2]
            label = " – ".join(h for h in heads[:2] if h)
            for art in cpt.iter():
                ai = art.get("id") or ""
                if re.fullmatch(r"art_\w+", ai):
                    res.setdefault(ai, label)
    return res


def article_title(div):
    num = ""
    sub = ""
    for p in div.iter(NS + "p"):
        c = cls(p)
        if c in ("title-article-norm", "oj-ti-art") and not num:
            num = text_of(p)
        if c in ("stitle-article-norm", "oj-sti-art") and not sub:
            sub = text_of(p)
    return num, sub


def modified_by(div, prev_siblings):
    acts = set()
    for e in list(div.iter()) + prev_siblings:
        if "modref" in cls(e):
            for a in e.iter(NS + "a"):
                m = re.match(r"(3\d{4}[A-Z]\d{4})", a.get("title", ""))
                if m:
                    acts.add(m.group(1))
    return sorted(acts)


def slug_num(n: str) -> str:
    m = re.match(r"(\d+)([a-z]*)", n)
    return f"{int(m.group(1)):03d}{m.group(2)}" if m else n


def eurlex_url(celex: str, anchor: str = "") -> str:
    u = f"https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:{celex}"
    return u + (f"#{anchor}" if anchor else "")


def write_articles(key: str, conso_celex: str, xhtml: bytes):
    meta = TEXTS[key]
    root = parse(xhtml)
    chap = chapters_map(root)
    out_dir = KNOWLEDGE / key / "articles"
    out_dir.mkdir(parents=True, exist_ok=True)
    for f in out_dir.glob("*.md"):
        f.unlink()
    parent = {c: p for p in root.iter() for c in p}
    index = []
    for div in find_by_id(root, "art_"):
        aid = div.get("id")
        if not re.fullmatch(r"art_\w+", aid):
            continue
        num = aid[4:]
        title_num, title = article_title(div)
        par = parent.get(div)
        sibs = list(par) if par is not None else []
        k = sibs.index(div) if div in sibs else 0
        prev = []
        for s in reversed(sibs[:k]):
            if "modref" in cls(s):
                prev.append(s)
            else:
                break
        mods = [m for m in modified_by(div, prev) if m != meta["celex"]]
        body = tidy(block_children(div, 0))
        fm = {
            "texte": meta["court"],
            "article": num,
            "titre": title,
            "chapitre": chap.get(aid, ""),
            "source": eurlex_url(conso_celex, aid),
            "version_consolidee": conso_celex,
            "modifie_par": mods,
        }
        head = f"# {meta['court']} – Article {num}" + (f" – {title}" if title else "")
        (out_dir / f"art-{slug_num(num)}.md").write_text(frontmatter(fm) + "\n" + head + "\n\n" + body, encoding="utf8")
        index.append((num, title, fm["chapitre"], mods))
    # annexes
    anx_dir = KNOWLEDGE / key / "annexes"
    anx_dir.mkdir(parents=True, exist_ok=True)
    for f in anx_dir.glob("*.md"):
        f.unlink()
    annexes = []
    for div in find_by_id(root, "anx_"):
        aid = div.get("id")
        if not re.fullmatch(r"anx_[IVXLC]+", aid):
            continue
        n = aid[4:]
        titles = [text_of(p) for p in div.iter(NS + "p") if "title-annex" in cls(p)][:2]
        title = " – ".join(titles)
        body = tidy(block_children(div, 0))
        fm = {"texte": meta["court"], "annexe": n, "titre": title, "source": eurlex_url(conso_celex, aid), "version_consolidee": conso_celex}
        (anx_dir / f"annexe-{n}.md").write_text(frontmatter(fm) + f"\n# {meta['court']} – {title or 'Annexe ' + n}\n\n" + body, encoding="utf8")
        annexes.append((n, title))
    return index, annexes


def write_recitals(key: str, xhtml: bytes):
    meta = TEXTS[key]
    root = parse(xhtml)
    lines = []
    count = 0
    for div in find_by_id(root, "rct_"):
        rid = div.get("id")
        if not re.fullmatch(r"rct_\d+", rid):
            continue
        n = rid[4:]
        t = text_of(div)
        t = re.sub(r"^\(\d+\)\s*", "", t)
        lines.append(f"## Considérant {n}\n\n{t}\n")
        count += 1
    fm = {
        "texte": meta["court"],
        "contenu": "considérants (version publiée au JO ; non consolidée)",
        "source": eurlex_url(meta["celex"]),
        "nombre": count,
    }
    d = KNOWLEDGE / key / "considerants"
    d.mkdir(parents=True, exist_ok=True)
    (d / "considerants.md").write_text(
        frontmatter(fm) + f"\n# {meta['court']} – Considérants\n\n"
        "Les considérants éclairent l'interprétation des articles mais n'ont pas de valeur contraignante propre.\n\n"
        + "\n".join(lines),
        encoding="utf8",
    )
    return count


def frontmatter(d: dict) -> str:
    lines = ["---"]
    for k, v in d.items():
        if isinstance(v, list):
            lines.append(f"{k}: [{', '.join(json.dumps(x, ensure_ascii=False) for x in v)}]")
        elif isinstance(v, int):
            lines.append(f"{k}: {v}")
        else:
            lines.append(f"{k}: {json.dumps(v, ensure_ascii=False)}")
    lines.append("---")
    return "\n".join(lines) + "\n"


def write_index(key, conso, index, annexes, n_rct, amend):
    meta = TEXTS[key]
    L = [
        f"# {meta['nom']}",
        "",
        f"- Version consolidée utilisée : `{conso}` – {eurlex_url(conso)}",
        f"- Texte d'origine (JO) : {eurlex_url(meta['celex'])}",
        f"- Actes modificatifs intégrés : {', '.join(f'`{a}`' for a in amend) or 'aucun'}",
        f"- Considérants : {n_rct} (version JO d'origine, `considerants/considerants.md`)",
        f"- Généré le : {dt.date.today().isoformat()} par `scripts/legal_texts.py`",
        "",
        "> Seule la version publiée au Journal officiel de l'UE fait foi. Les versions consolidées sont des outils documentaires.",
        "",
        "## Articles",
        "",
        "| Art. | Titre | Chapitre | Modifié par |",
        "|---|---|---|---|",
    ]
    for num, title, chapter, mods in index:
        L.append(f"| [{num}](articles/art-{slug_num(num)}.md) | {title} | {chapter} | {', '.join(mods)} |")
    if annexes:
        L += ["", "## Annexes", ""]
        for n, t in annexes:
            L.append(f"- [Annexe {n}](annexes/annexe-{n}.md) – {t}")
    (KNOWLEDGE / key / "INDEX.md").write_text("\n".join(L) + "\n", encoding="utf8")


# --------------------------------------------------------------------------- commandes
def load_lock():
    return json.loads(LOCK.read_text()) if LOCK.exists() else {}


def cmd_check() -> int:
    lock = load_lock()
    changed = []
    for key, meta in TEXTS.items():
        latest = latest_versions(meta["celex"])
        known = lock.get(key, {})
        if latest["consolidee"] != known.get("version_consolidee"):
            changed.append(f"{meta['court']} : nouvelle version consolidée {latest['consolidee']} (base : {known.get('version_consolidee')})")
        new_corr = sorted(set(latest["corrigenda"]) - set(known.get("corrigenda", [])))
        if new_corr:
            changed.append(f"{meta['court']} : nouveaux rectificatifs {', '.join(new_corr)}")
    if changed:
        print("\n".join(changed))
        return 10
    print("Textes à jour.")
    return 0


def build(key, conso, conso_xhtml, oj_xhtml, corrigenda):
    index, annexes = write_articles(key, conso, conso_xhtml)
    n = write_recitals(key, oj_xhtml)
    amend = amending_acts(conso_xhtml)
    write_index(key, conso, index, annexes, n, amend)
    return {
        "celex": TEXTS[key]["celex"],
        "version_consolidee": conso,
        "actes_modificatifs": amend,
        "corrigenda": corrigenda,
        "sha256_consolidee": hashlib.sha256(conso_xhtml).hexdigest(),
        "articles": len(index),
        "annexes": len(annexes),
        "considerants": n,
        "genere_le": dt.date.today().isoformat(),
    }


def cmd_update() -> int:
    lock = {}
    for key, meta in TEXTS.items():
        latest = latest_versions(meta["celex"])
        conso = latest["consolidee"] or meta["celex"]
        cx = http_get(CELLAR + conso, "application/xhtml+xml")
        oj = http_get(CELLAR + meta["celex"], "application/xhtml+xml")
        lock[key] = build(key, conso, cx, oj, latest["corrigenda"])
        print(f"{meta['court']}: {lock[key]['articles']} articles, {lock[key]['annexes']} annexes, {lock[key]['considerants']} considérants ({conso})")
    LOCK.write_text(json.dumps(lock, indent=2, ensure_ascii=False) + "\n")
    return 0


def cmd_build(src: Path) -> int:
    """Fichiers attendus : <key>_conso.xhtml, <key>_oj.xhtml et <key>.json ({consolidee, corrigenda})."""
    lock = load_lock()
    for key in TEXTS:
        info = json.loads((src / f"{key}.json").read_text())
        lock[key] = build(key, info["consolidee"], (src / f"{key}_conso.xhtml").read_bytes(), (src / f"{key}_oj.xhtml").read_bytes(), info["corrigenda"])
        print(key, lock[key]["articles"], lock[key]["annexes"], lock[key]["considerants"])
    LOCK.write_text(json.dumps(lock, indent=2, ensure_ascii=False) + "\n")
    return 0


if __name__ == "__main__":
    a = sys.argv[1:]
    if not a or a[0] not in ("check", "update", "build"):
        print(__doc__)
        sys.exit(2)
    if a[0] == "check":
        sys.exit(cmd_check())
    if a[0] == "update":
        sys.exit(cmd_update())
    sys.exit(cmd_build(Path(a[a.index("--from") + 1])))

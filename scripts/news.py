#!/usr/bin/env python3
"""Relève les nouvelles publications CNIL, EDPB et Commission (DG CNECT / AI Office).

Compare aux éléments déjà vus (knowledge/news-state.json) et affiche en Markdown
les nouveautés dont le titre touche aux sujets du kit. Bibliothèque standard uniquement.
"""
from __future__ import annotations

import json
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
STATE = ROOT / "knowledge" / "news-state.json"
UA = "rgpd-ai-act-kit veille (+https://github.com/RoYaL63/rgpd-ai-act-kit)"

FEEDS = {
    "CNIL": "https://www.cnil.fr/fr/rss.xml",
    "EDPB": "https://www.edpb.europa.eu/feed/news_en",
    "Commission (numérique, AI Office)": "https://digital-strategy.ec.europa.eu/en/rss.xml",
}

# Filtre de pertinence (titres) — large volontairement
KEYWORDS = re.compile(
    r"rgpd|gdpr|donn[ée]es|data|intelligence artificielle|\bia\b|\bai\b|ai act|cookie|traceur|consentement|consent|"
    r"sant[ée]|health|hds|sanction|amende|fine|transfer|transfert|recommandation|guideline|lignes directrices|"
    r"pseudonym|anonym|prospection|marketing|omnibus|ePrivacy|privacy|algorithm|biom[ée]tri|enfant|minor|sous-traitan|processor",
    re.I,
)


def fetch(url: str) -> list[dict]:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        root = ET.fromstring(r.read())
    items = []
    for it in root.iter():
        tag = it.tag.split("}")[-1]
        if tag not in ("item", "entry"):
            continue
        get = lambda name: next((c for c in it if c.tag.split("}")[-1] == name), None)
        title = (get("title").text or "").strip() if get("title") is not None else ""
        link_el = get("link")
        link = ""
        if link_el is not None:
            link = (link_el.text or link_el.get("href") or "").strip()
        guid = get("guid") if get("guid") is not None else get("id")
        date = get("pubDate") if get("pubDate") is not None else get("updated")
        items.append({
            "id": (guid.text.strip() if guid is not None and guid.text else link) or title,
            "titre": title,
            "lien": link,
            "date": (date.text or "").strip() if date is not None else "",
        })
    return items


def main() -> int:
    state = json.loads(STATE.read_text()) if STATE.exists() else {}
    first_run = not state
    out = []
    for name, url in FEEDS.items():
        try:
            items = fetch(url)
        except Exception as e:  # un flux en panne ne doit pas bloquer la veille
            out.append(f"\n> {name} : flux indisponible ({e.__class__.__name__})")
            continue
        seen = set(state.get(name, []))
        new = [i for i in items if i["id"] not in seen]
        relevant = [i for i in new if KEYWORDS.search(i["titre"])]
        state[name] = sorted(seen | {i["id"] for i in items})[-500:]
        if relevant and not first_run:
            out.append(f"\n## {name}\n")
            out += [f"- [{i['titre']}]({i['lien']}) — {i['date']}" for i in relevant]
    STATE.write_text(json.dumps(state, indent=1, ensure_ascii=False) + "\n")
    if first_run:
        print("Première exécution : état initialisé, aucune alerte.")
    elif any(l.startswith("- ") for l in out):
        print("# Nouvelles publications à examiner\n")
        print("Vérifier si une fiche de `knowledge/themes/` ou du registre des fournisseurs doit être mise à jour.")
        print("\n".join(out))
    else:
        print("Aucune nouvelle publication pertinente." + "".join(out))
    return 0


if __name__ == "__main__":
    sys.exit(main())

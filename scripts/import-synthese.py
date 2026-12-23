#!/usr/bin/env python3
"""Régénère src/data/synthese.js à partir du tableau de synthèse officiel (.xlsx).

Usage :  pip install openpyxl
         python3 scripts/import-synthese.py public/tableau-synthese-E5.xlsx
"""
import json, re, sys
from pathlib import Path
import openpyxl

src = Path(sys.argv[1] if len(sys.argv) > 1 else 'public/tableau-synthese-E5.xlsx')
ws = openpyxl.load_workbook(src, data_only=True).active
v = lambda c: (str(ws[c].value).strip() if ws[c].value is not None else '')
after = lambda s: s.split(':', 1)[1].strip() if ':' in s else ''

# Lien vers la page de la réalisation (src/data/missions.js) : RP3 -> rp3
MISSIONS = {f'RP{i}': f'rp{i}' for i in range(1, 30)}
COLS = 'CDEFGH'

entete = {
    'formation': v('A1'), 'session': v('G1'), 'titre': v('A2'),
    'nom': after(v('A3')), 'numeroCandidat': after(v('F3')),
    'centre': after(v('A4')), 'option': 'SLAM' if '☒ SLAM' in v('H4') else 'SISR',
    'url': after(v('A5')),
}
colonnes = [{'titre': v(f'{c}6'), 'items': [i.strip(' \n▸') for i in v(f'{c}7').split('▸') if i.strip()]} for c in COLS]

sections, current = [], None
for r in range(8, ws.max_row + 1):
    a = v(f'A{r}')
    merged = any(str(m).startswith(f'A{r}:') for m in ws.merged_cells.ranges)
    if merged and a:
        current = {'titre': a.strip(), 'lignes': []}
        sections.append(current)
        continue
    if current is None or not a:
        continue
    texte, _, prods = a.partition('Productions :')
    m = re.match(r'^(RP[\d\s/RP]*?)\s*[–-]\s*(.*)$', texte.strip(), re.S)
    code, intitule = (m.group(1).strip(), m.group(2).strip()) if m else ('', texte.strip())
    current['lignes'].append({
        'code': code, 'mission': MISSIONS.get(code, ''), 'intitule': intitule,
        'productions': prods.strip(), 'periode': v(f'B{r}'),
        'coches': [v(f'{c}{r}').upper() == 'X' for c in COLS],
    })

out = Path(__file__).resolve().parent.parent / 'src/data/synthese.js'
out.write_text(
    '// Fichier généré depuis le tableau Excel officiel : python3 scripts/import-synthese.py\n'
    '// Ne pas modifier à la main : modifier le .xlsx puis relancer le script.\n'
    f'export const synthese = {json.dumps({"entete": entete, "colonnes": colonnes, "sections": sections}, ensure_ascii=False, indent=2)}\n',
    encoding='utf-8')
print(f'✔ {out} ({sum(len(s["lignes"]) for s in sections)} réalisations)')

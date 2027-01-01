"""ML-09. Run from the project root with Python 3.9+."""
import csv
import re
from collections import Counter
from pathlib import Path
from xml.etree import ElementTree as ET
from zipfile import ZipFile

source = Path("dataset/processed/Mealytics.xlsx")
target = Path("dataset/cleaned/Mealytics.xlsx")
aliases = {
    "cabe": "cabai", "bawang bombay": "bawang bombai", "sereh": "serai",
    "langkuas": "lengkuas", "saos": "saus", "toge": "tauge",
}
pattern = re.compile(r"\b(" + "|".join(aliases) + r")\b", re.I)


def normalize(text):
    def replace(match):
        word = match.group()
        value = aliases[word.lower()]
        return value.capitalize() if word[0].isupper() else value

    return pattern.sub(replace, " ".join(text.split()))


def clean():
    with ZipFile(source) as book:
        parts = {name: book.read(name) for name in book.namelist()}
    ns = "http://schemas.openxmlformats.org/spreadsheetml/2006/main"
    ET.register_namespace("", ns)
    ET.register_namespace("r", "http://schemas.openxmlformats.org/officeDocument/2006/relationships")
    strings = ["".join(item.itertext()) for item in ET.fromstring(parts["xl/sharedStrings.xml"])]
    paths = [f"xl/worksheets/sheet{i}.xml" for i in range(1, 4)]
    sheets = [ET.fromstring(parts[path]) for path in paths]
    rows = [sheet.findall(".//{*}row")[1:] for sheet in sheets]

    def values(row):
        for cell in row.findall("{*}c"):
            v = cell.findtext("{*}v")
            yield strings[int(v)] if cell.get("t") == "s" else v

    menus = {r[7]: r[1] for r in map(list, map(values, rows[0]))}
    prices = {r[0]: (r[1], r[3]) for r in map(list, map(values, rows[1]))}
    if len(menus) != len(rows[0]) or len(prices) != len(rows[1]):
        raise ValueError("Duplicate source ID")
    changes, pairs = [], Counter()
    for row in rows[2]:
        recipe, menu, item, name, qty, unit, text, cost = values(row)
        if menus[recipe] != menu or prices[item] != (name, unit):
            raise ValueError(f"Check reference at row {row.get('r')}")
        pairs[recipe, item] += 1
        cleaned = normalize(text)
        if cleaned == text:
            continue
        changes.append([row.get("r"), recipe, item, text, cleaned])
        # Inline only edited cells so shared strings elsewhere remain untouched.
        cell = row.findall("{*}c")[6]
        if cell.get("r") != "G" + row.get("r") or cell.get("t") != "s":
            raise ValueError("Unexpected recipe text column")
        cell.remove(cell.find("{*}v"))
        cell.set("t", "inlineStr")
        inline = ET.SubElement(cell, f"{{{ns}}}is")
        ET.SubElement(inline, f"{{{ns}}}t").text = cleaned

    parts[paths[2]] = ET.tostring(sheets[2], encoding="utf-8", xml_declaration=True)
    target.parent.mkdir(exist_ok=True)
    with ZipFile(target, "w", compression=8) as out:
        for path, data in parts.items():
            out.writestr(path, data)
    with Path("docs/ml09-changes.csv").open("w", newline="", encoding="utf-8-sig") as f:
        writer = csv.writer(f)
        writer.writerow(["Baris Takaran Bahan", "ID resep", "ID bahan", "Sebelum", "Sesudah"])
        writer.writerows(changes)
    print(len(changes), "changed rows,", sum(n > 1 for n in pairs.values()), "repeated pairs retained")


if __name__ == "__main__":
    clean()

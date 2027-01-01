"""Extract the ML-10 workbook and recover categories by original recipe ID."""
from pathlib import Path
import json
from openpyxl import load_workbook

root = Path(__file__).resolve().parents[1] / "dataset"
raw = load_workbook(root / "raw/Pilihan_160_Menu_Indonesia.xlsx", data_only=True)
categories = {}
for sheet in raw.worksheets[:8]:
    for row in sheet.iter_rows(min_row=7, values_only=True):
        key = row[10]
        if not key or key in categories:
            raise ValueError(f"Invalid source ID in {sheet.title}")
        categories[key] = sheet.title

book = load_workbook(root / "normalized/Mealytics.xlsx", data_only=True)


def rows(sheet):
    for i, row in enumerate(book[sheet].iter_rows(min_row=2, values_only=True), 2):
        if any(x is None or x == "" for x in row):
            raise ValueError(f"Missing data: {sheet} {i}")
        yield row


recipes, ingredients, details = [], [], []
names, units = {}, {}
for _, name, likes, keys, portions, total, per_person, key in rows("Menu"):
    names[key] = name
    recipes.append([key, name, categories.pop(key), likes, keys, portions, total, per_person])

for key, name, base, unit, price, rate in rows("Harga Bahan"):
    if key in units or abs(price / base - rate) > 1e-6:
        raise ValueError(key)
    units[key] = (name, unit, rate)
    ingredients.append([key, name, base, unit, price])

for recipe, title, key, name, qty, unit, text, cost in rows("Takaran Bahan"):
    if names[recipe] != title or units[key][:2] != (name, unit) or abs(qty * units[key][2] - cost) > 1e-6:
        raise ValueError((recipe, key))
    details.append([recipe, key, qty, text])

if categories or (len(recipes), len(ingredients), len(details)) != (160, 159, 2176):
    raise ValueError("Unexpected ML-10 dataset size")
print(json.dumps(dict(recipes=recipes, ingredients=ingredients, details=details), allow_nan=False))

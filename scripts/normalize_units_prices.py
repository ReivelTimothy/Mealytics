"""ML-10. Run from repo root with Python 3.9+ and openpyxl 3.1."""
from collections import defaultdict
from decimal import Decimal as D, ROUND_HALF_UP
from io import BytesIO
from pathlib import Path
from xml.etree import ElementTree as ET
from zipfile import ZipFile, ZIP_DEFLATED

from openpyxl import load_workbook
from openpyxl.worksheet.datavalidation import DataValidation

SOURCE = Path("dataset/cleaned/Mealytics.xlsx")
OUTPUT = Path("dataset/normalized/Mealytics.xlsx")
BASE = dict(g=100, ml=100, butir=1, lembar=1, buah=1, kaleng=1, kantong=1)
NS = "http://schemas.openxmlformats.org/spreadsheetml/2006/main"


def rule(sheet, column, kind, formula):
    validation = DataValidation(type=kind, formula1=formula, showErrorMessage=True,
                                errorTitle="Data tidak valid", error="Periksa satuan atau nilai acuan.")
    sheet.add_data_validation(validation)
    validation.add(f"{column}2:{column}{sheet.max_row}")


def number(value):
    if not isinstance(value, (float, int)) or isinstance(value, bool):
        raise ValueError(f"Expected number: {value!r}")
    return D(str(value))


def check(condition, location):
    if not condition:
        raise ValueError(location)


def normalize():
    book = load_workbook(SOURCE)
    original = load_workbook(SOURCE, data_only=True)
    menu, prices, detail = book
    cache = [{}, {}, {}]

    def formula(index, address, expression, value):
        cell = book.worksheets[index][address]
        check(cell.value == expression, cell.coordinate)
        old = original.worksheets[index][address].value
        check(abs(number(old) - value) < D("0.000001"), (index, address, old, value))
        cache[index][address] = value

    rates, totals = {}, defaultdict(D)
    for i, (key, name, base, unit, price, _) in enumerate(prices.values, 1):
        if i == 1:
            continue
        check(key not in rates and number(base) == BASE[unit], f"Harga Bahan {i}")
        check(number(price) > 0 or (key == "air" and price == 0), key)
        rate = number(price) / number(base)
        rates[key] = (unit, rate)
        formula(1, f"F{i}", f"=E{i}/C{i}", rate)

    for i, row in enumerate(detail.iter_rows(min_row=2, values_only=True), 2):
        recipe, _, key, _, qty, unit, _, _ = row
        expected, rate = rates[key]
        check(unit == expected and number(qty) > 0, f"Takaran Bahan {i}")
        amount = number(qty) * rate
        totals[recipe] += amount
        formula(2, f"H{i}", f"=E{i}*VLOOKUP(C{i},'Harga Bahan'!$A$2:$F${prices.max_row},6,FALSE)", amount)

    for i, row in enumerate(menu.iter_rows(min_row=2, values_only=True), 2):
        servings, recipe = number(row[4]), row[7]
        check(servings > 0 and recipe in totals, recipe)
        total = totals.pop(recipe).quantize(D(1), rounding=ROUND_HALF_UP)
        portion = (total / servings).quantize(D(1), rounding=ROUND_HALF_UP)
        formula(0, f"F{i}", f"=ROUND(SUMIF('Takaran Bahan'!$A$2:$A${detail.max_row},H{i},'Takaran Bahan'!$H$2:$H${detail.max_row}),0)", total)
        formula(0, f"G{i}", f"=ROUND(F{i}/E{i},0)", portion)
    check(not totals, "Unmatched recipe")

    rule(prices, "D", "list", '"' + ",".join(BASE) + '"')
    rule(prices, "C", "custom", '=AND(ISNUMBER(C2),C2=IF(OR(D2="g",D2="ml"),100,1))')
    rule(prices, "E", "custom", '=AND(ISNUMBER(E2),OR(E2>0,AND(A2="air",E2=0)))')
    rule(detail, "E", "custom", '=AND(ISNUMBER(E2),E2>0)')
    # INDIRECT allows cross-sheet references in Excel validation rules.
    rule(detail, "F", "custom", f"""=EXACT(F2,VLOOKUP(C2,INDIRECT("'Harga Bahan'!$A$2:$D${prices.max_row}"),4,FALSE))""")
    for sheet, columns, digits in [(prices, "E", ""), (prices, "F", ".00####"),
                                   (detail, "H", ".00####"), (menu, "FG", "")]:
        for column in columns:
            for cell in sheet[column][1:]:
                cell.number_format = '"Rp" #,##0' + digits

    # openpyxl clears formula caches on save. Restore verified Decimal results.
    buf, output = BytesIO(), BytesIO()
    book.save(buf)
    ET.register_namespace("", NS)
    ET.register_namespace("r", "http://schemas.openxmlformats.org/officeDocument/2006/relationships")
    sheets = {f"xl/worksheets/sheet{i}.xml": data for i, data in enumerate(cache, 1)}
    with ZipFile(buf) as z, ZipFile(output, "w", ZIP_DEFLATED) as dest:
        for path in z.namelist():
            data = z.read(path)
            if path in sheets:
                root = ET.fromstring(data)
                for cell in root.iter(f"{{{NS}}}c"):
                    if cell.get("r") in sheets[path]:
                        cell.find(f"{{{NS}}}v").text = str(sheets[path][cell.get("r")])
                data = ET.tostring(root, encoding="utf-8")
            dest.writestr(path, data)

    for cached, prior in [(True, original), (False, book)]:
        result = load_workbook(output, data_only=cached)
        for old, new in zip(prior, result):
            check(old.dimensions == new.dimensions, old.title)
            for a, b in zip(old.values, new.values):
                for x, y in zip(a, b):
                    if x != y:
                        check(abs(number(x) - number(y)) < D("0.000001"), (x, y))
    OUTPUT.parent.mkdir(exist_ok=True)
    OUTPUT.write_bytes(output.getvalue())
    print("Verified formulas:", [len(c) for c in cache])


if __name__ == "__main__":
    normalize()

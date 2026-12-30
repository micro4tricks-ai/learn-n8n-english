// Python week 22, day 6 — review, the project (an old script taken over: the settlement with a courier, at the quality of a team), test bank.
// Checked 2026-12-30 on Python 3.14.10 with pytest 9.1.1, coverage 7.18.1, mypy 2.5.0, ruff 0.17.8 and pre-commit 4.7.0: check.py is green, the hooks ran, and sixteen changes on purpose were each caught by a test.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مشروع الأسبوع: استلام أداة قديمة', 'The week project: taking over an old tool'),
  goal: B('تستلم سكربتاً يستعمله متجر كل شهر، وفيه أخطاء لا يعرفها أحد. تكتب الاختبارات من العقد، وتجد الأخطاء، وتسلّم أداة يثق بها غيرك. ثم تختبر نفسك.', 'Take over a script that a shop uses each month, with mistakes in it that nobody knows about. Write the tests from the contract, find the mistakes, and hand over a tool that others can trust. Then test yourself.'),
  review: [
    B('الاختبار مثال من الطلب، لا وصف للكود. واختبار لا يفشل حين يُكسر الكود لا يحرس شيئاً.', 'A test is an example from the request, and not a description of the code. A test that does not fail when the code is broken guards nothing.'),
    B('ما يتغير يدخل من الباب: اليوم، والشبكة، والملف، والانتظار. وعندها يصير الاختبار سطرين.', 'What changes comes in by the door: the day, the network, the file, the waiting. Then a test is two lines.'),
    B('`| None` سؤال على من ينادي أن يجيب عنه. و`or` ليست جواباً حين يكون الصفر قيمة.', '`| None` is a question that the caller has to answer. `or` is no answer when zero is a value.'),
    B('الأنواع لا تفحص بيانات الخارج. افحصها عند الباب، ثم ثق بالنوع في الداخل.', 'Types do not check data from outside. Check it at the door, and then trust the type inside.'),
    B('`ruff format` للشكل، و`ruff check` للأخطاء الشائعة، و`mypy` للأنواع، والاختبارات للمعنى.', '`ruff format` is for the look, `ruff check` for common mistakes, `mypy` for types, and tests for the meaning.'),
    B('أمر واحد، ورمز خروج واحد، على جهازك وعلى الخادم. وما كتبه مساعد يمر من الباب نفسه.', 'One command and one exit code, on your computer and on the server. What an assistant wrote goes through the same door.')
  ],
  project: B('**المشروع: `settle/`**، تسوية الشهر مع شركة التوصيل. تجمع الشركة النقد من العملاء، وتخصم رسومها، وتحوّل الباقي. فكم يجب أن يصل؟\n\nيستعمل المتجر `old_settle.py` منذ سنة. شغّله: يعطي رقماً، ولا يشتكي. وهذا هو العقد:\n\n1. في ملف الشركة سطر لكل شحنة: رقم الطلب، و`delivered` أو `returned`، والنقد، والوزن.\n2. الرسوم 18 ريالاً حتى 5 كيلو، والخمسة منها. وفوقها ريالان لكل كيلو **بدأ**.\n3. الشحنة الراجعة رسومها كغيرها، ولا نقد لها.\n4. ضريبة 15% على مجموع الرسوم.\n5. المستحق = النقد − الرسوم − الضريبة. وقد يكون لهم علينا.\n\n**وما لا يطابق يُذكر بالاسم، ولا يُسكت عنه:** سطر لا يُقرأ، وطلب ليس لنا (لا يُحسب)، وطلب مكرر (يُحسب مرة)، ونقد يخالف ما في قائمتنا (يُحسب ما حصّلوه)، وطلب لم يذكروه.\n\n**اعمل بهذا الترتيب:**\n\n1. احسب المستحق **بيدك** من الملفين. عشر دقائق، وهي أهم ما في المشروع.\n2. راجع السكربت القديم، واكتب ما وجدته. ثم شغّل عليه `ruff check`: ماذا وجد، وماذا لم يجد؟\n3. اكتب اختبارات من العقد، لدوال لم تكتبها بعد.\n4. اكتب الكود في أربعة ملفات: `app/money.py` للمبالغ، و`app/settle.py` للقواعد وحدها، و`app/files.py` للقراءة، و`app/__main__.py` للأمر والتقرير.\n5. أضف `pyproject.toml` و`check.py` و`requirements-dev.txt` و`.pre-commit-config.yaml` و`.github/workflows/checks.yml` وREADME.\n6. اكسر قاعدة في كل مرة، وتأكد أن اختباراً يفشل.\n\nالمال بالهللات، أعداداً صحيحة. ولا `float` في المشروع كله.\n\nوإن أردت أكثر: افعل الشيء نفسه بخدمة `tools_api` من الأسبوع 21.',
    '**The project: `settle/`**, settling the month with the courier. The courier collects the cash from the customers, takes off its fees, and sends the rest. How much has to arrive?\n\nThe shop has used `old_settle.py` for a year. Run it: it gives a number, and does not complain. This is the contract:\n\n1. The courier’s file has a line for each shipment: the order number, `delivered` or `returned`, the cash, and the weight.\n2. The fee is 18 riyals up to 5 kg, with the five included. Above that it is two riyals for each kg that has been **started**.\n3. A shipment that came back has the same fee, and no cash.\n4. VAT of 15% on the sum of the fees.\n5. What is due = the cash − the fees − the VAT. It may be that we owe them.\n\n**What does not match is named, and not passed over:** a line that cannot be read, an order that is not ours (not counted), an order that comes twice (counted once), cash that differs from our list (what they collected is counted), and an order that they did not mention.\n\n**Work in this order:**\n\n1. Work out what is due **by hand**, from the two files. It takes ten minutes, and it is the most important part of the project.\n2. Review the old script, and write down what you found. Then run `ruff check` on it: what did it find, and what not?\n3. Write tests from the contract, for functions that you have not written yet.\n4. Write the code in four files: `app/money.py` for amounts, `app/settle.py` for the rules alone, `app/files.py` for reading, and `app/__main__.py` for the command and the report.\n5. Add `pyproject.toml`, `check.py`, `requirements-dev.txt`, `.pre-commit-config.yaml`, `.github/workflows/checks.yml` and a README.\n6. Break one rule at a time, and make sure that a test fails.\n\nMoney is in halalas, as whole numbers. There is no `float` in the whole project.\n\nIf you want more: do the same with the service `tools_api` from week 21.'),
  data: `# ----- old_settle.py -----
import csv, os
from datetime import date

def read(name, rows=[]):
    for r in csv.DictReader(open(name, encoding="utf-8")):
        rows.append(r)
    return rows

def fee(w):
    if w > 5:
        return 18 + int(w - 5) * 2
    return 18

orders = read("orders.csv")
courier = read("courier.csv")
total = 0
fees = 0
for r in courier :
    try:
        w = float(r["weight"])
        if r["status"] == "delivered":
            total = total + float(r["cash"])
            fees = fees + fee(w)
    except:
        pass
vat = fees*0.15
print("The courier owes us:", round(total - fees - vat, 2))

# ----- orders.csv -----
number,cash
A-1001,230.00
A-1002,115.50
A-1003,0.00
A-1004,980.00
A-1005,75.25
A-1006,340.00
A-1007,60.00
A-1008,1250.00
A-1009,410.00
A-1010,99.90

# ----- courier.csv -----
order,status,cash,weight
A-1001,delivered,230.00,1.2
A-1002,delivered,115.50,5
A-1003,delivered,0.00,0.4
A-1004,delivered,890.00,5.3
A-1006,returned,0.00,2
A-1007,delivered,60.00,7.0
A-1008,delivered,"1,250.00",12.1
A-1009,delivered,410.00,3
A-1009,delivered,410.00,3
A-1010,delivered,99.90,?
A-2077,delivered,50.00,1
# commands
python old_settle.py
python -m app orders.csv courier.csv --month 2027-01
# expected answers
The courier owes us: 1995.3
Settlement for 2027-01
shipments counted              8
cash collected          2,955.50
fees                      166.00
VAT on the fees            24.90
the courier owes us     2,764.60

To ask about: 6
- courier.csv line 11 (A-1010): not a number: '?'
- A-1004: collected 890.00, and our order says 980.00
- A-1009: twice in the file, and counted once
- A-2077: not one of our orders, and not counted
- A-1005: no usable line from the courier
- A-1010: no usable line from the courier`,
  doneIf: [
    B('رقمك المحسوب بيدك يساوي رقم الأداة الجديدة، وتعرف سبب كل ريال اختلف فيه السكربت القديم.', 'The number that you worked out by hand is the number of the new tool, and you know the reason for each riyal by which the old script differs.'),
    B('`python check.py` ينتهي بـ `all checks passed`، ورمز الخروج 0.', '`python check.py` ends with `all checks passed`, and the exit code 0.'),
    B('كسرت خمس قواعد، واحدة في كل مرة، وفشل اختبار في كل مرة.', 'You broke five rules, one at a time, and each time a test failed.'),
    B('حاولت أن تحفظ ملفاً غير مرتب فتوقف الحفظ، ثم مر بعد `git add`.', 'You tried to commit an untidy file, the commit stopped, and it went through after a `git add`.'),
    B('ظهرت العلامة الخضراء على GitHub، بعد أن رأيتها حمراء مرة بخطأ مقصود.', 'The green mark shows on GitHub, after you have seen it red once, with a mistake on purpose.'),
    B('شخص آخر شغّل الأداة من README وحده، دون أن يسألك.', 'Somebody else ran the tool from the README alone, without asking you.')
  ],
  solution: B('الحل أدناه جُرّب كما هو: 39 اختباراً، والفحوص كلها خضراء، وستة عشر كسراً مقصوداً كشفها اختبار في كل مرة.\n\n**ما كان في السكربت القديم؟** أعطى 1,995.30 والصحيح 2,764.60، أي أن المتجر كان سيرضى بأقل من حقه بـ 769.30 ريالاً:\n\n- `"1,250.00"` فيها فاصلة، فرفعت `float` خطأً، وابتلعته `except: pass`. ضاع أكبر مبلغ في الشهر.\n- الشحنة الراجعة بلا رسوم.\n- الطلب المكرر `A-1009` حُسب مرتين، والطلب الغريب `A-2077` حُسب.\n- 5.3 كيلو حُسبت كأنها 5: `int` تقطع، والعقد يقول «بدأ».\n- لم يقارن شيئاً بقائمتنا أصلاً: لا نقص `A-1004` تسعين ريالاً، ولا غياب `A-1005`.\n- و`rows=[]` جعلت القائمتين قائمة واحدة! ولم يظهر ذلك لأن `except` ابتلعت الأسطر الغريبة. خطأ يخفي خطأً.\n\nوجدت `ruff` ثلاثة أشياء مهمة: القائمة الافتراضية، و`except` المجردة، والملف المفتوح. **أما الرسوم والمكرر والراجع فلا تجدها أداة**: تحتاج إلى من قرأ العقد.\n\n**اقرأ الحل بهذا الترتيب:** `tests/test_settle.py` أولاً، فهو العقد مكتوباً بأمثلة، ثم `app/settle.py`.\n\nولاحظ:\n\n- `settle` لا تفتح ملفاً ولا تطبع، فاختباراتها سطر أو سطران.\n- قائمتنا إن كان فيها خطأ توقف البرنامج، وقائمة الشركة لا توقفه: خطؤهم سؤال لهم، وخطؤنا نصلحه أولاً.\n- `old_settle.py` مستثنى من `ruff` في `pyproject.toml`. احذفه حين تعرف سبب كل فرق في شهر كامل.\n\nما ليس فيه: قراءة إكسل، وإرسال التقرير. والأول تعرفه من الأسبوع 11.',
    'The solution below was tried as it is: 39 tests, all of the checks green, and sixteen changes on purpose, each caught by a test.\n\n**What was wrong with the old script?** It gave 1,995.30, and the right number is 2,764.60. So the shop would have been content with 769.30 riyals less than it should get:\n\n- `"1,250.00"` has a comma, so `float` raised an error, and `except: pass` swallowed it. The largest amount of the month was lost.\n- A shipment that came back had no fee.\n- `A-1009`, which comes twice, was counted twice, and the strange order `A-2077` was counted.\n- 5.3 kg was charged like 5: `int` cuts off, and the contract says “started”.\n- It compared nothing with our own list: not the ninety riyals missing for `A-1004`, and not `A-1005`, which is absent.\n- `rows=[]` made the two lists one and the same! That did not show, because the `except` swallowed the strange lines. One mistake hides another.\n\n`ruff` found three things that matter: the default list, the bare `except` and the open file. **But no tool finds the fees, the repeat and the returned one**: that takes somebody who has read the contract.\n\n**Read the solution in this order:** `tests/test_settle.py` first, which is the contract written as examples, and then `app/settle.py`.\n\nNotice:\n\n- `settle` opens no file and prints nothing, so its tests are a line or two.\n- A mistake in our own list stops the program, and one in the courier’s list does not: their mistake is a question for them, and ours has to be repaired first.\n- `old_settle.py` is left out of `ruff` in `pyproject.toml`. Delete it when you understand each difference for a full month.\n\nWhat is not in it: reading Excel, and sending the report. You know the first one from week 11.'),
  solutionCode: `# ----- app/__init__.py -----
"""Settling the month with the courier."""

# ----- app/money.py -----
"""Amounts are whole halalas, so that nothing gets lost in decimals."""

from decimal import Decimal, InvalidOperation


def number(text: str) -> Decimal:
    """'1,250.50' as a Decimal of zero or more; anything else is a ValueError."""
    try:
        value = Decimal(text.replace(",", "").strip())
    except InvalidOperation:
        raise ValueError(f"not a number: {text!r}") from None
    if not value.is_finite() or value < 0:
        raise ValueError(f"not a number of zero or more: {text!r}")
    return value


def halalas(text: str) -> int:
    """'12.50' becomes 1250. A third decimal is refused, not rounded."""
    amount = number(text) * 100
    if amount != int(amount):
        raise ValueError(f"more than two decimals: {text!r}")
    return int(amount)


def riyals(amount: int) -> str:
    """1250 becomes '12.50'."""
    sign = "-" if amount < 0 else ""
    whole, rest = divmod(abs(amount), 100)
    return f"{sign}{whole:,}.{rest:02d}"

# ----- app/settle.py -----
"""The rules of the contract with the courier. No files here, and nothing is printed."""

import math
from collections.abc import Iterable, Mapping
from dataclasses import dataclass, field
from decimal import Decimal

from app.money import riyals

BASE_FEE = 1800  # halalas, for a shipment of up to BASE_WEIGHT
BASE_WEIGHT = 5  # kg
EXTRA_FEE = 200  # for each kg above it that has been started
VAT_PERCENT = 15


@dataclass(frozen=True)
class Shipment:
    order: str
    delivered: bool  # if not, it came back
    cash: int
    weight: Decimal


@dataclass
class Settlement:
    counted: int = 0
    cash: int = 0
    fees: int = 0
    problems: list[str] = field(default_factory=list)

    @property
    def vat(self) -> int:
        return self.fees * VAT_PERCENT // 100  # exact: the fees are whole riyals

    @property
    def due(self) -> int:
        """What the courier owes us; below zero, we owe the courier."""
        return self.cash - self.fees - self.vat


def fee(weight: Decimal) -> int:
    return BASE_FEE + EXTRA_FEE * max(0, math.ceil(weight - BASE_WEIGHT))


def settle(orders: Mapping[str, int], shipments: Iterable[Shipment]) -> Settlement:
    """orders: what each customer had to pay, by order number."""
    result, seen = Settlement(), set[str]()
    for shipment in shipments:
        name = shipment.order
        if name not in orders:
            result.problems.append(f"{name}: not one of our orders, and not counted")
            continue
        if name in seen:
            result.problems.append(f"{name}: twice in the file, and counted once")
            continue
        seen.add(name)
        result.counted += 1
        result.fees += fee(shipment.weight)
        if not shipment.delivered:
            continue
        result.cash += shipment.cash
        if shipment.cash != orders[name]:
            result.problems.append(
                f"{name}: collected {riyals(shipment.cash)}, and our order says {riyals(orders[name])}"
            )
    result.problems += [
        f"{name}: no usable line from the courier" for name in orders if name not in seen
    ]
    return result

# ----- app/files.py -----
"""The door: two CSV files come in, and only checked values go on."""

import csv
from collections.abc import Iterator
from pathlib import Path

from app.money import halalas, number
from app.settle import Shipment


def rows(path: Path, columns: set[str]) -> Iterator[tuple[int, dict[str, str]]]:
    """(line number, row) for each line; a missing column is a ValueError."""
    with path.open(encoding="utf-8-sig", newline="") as file:
        reader = csv.DictReader(file)
        missing = columns - set(reader.fieldnames or [])
        if missing:
            raise ValueError(f"{path.name} has no column {', '.join(sorted(missing))}")
        for row in reader:
            yield reader.line_num, {name: (row[name] or "").strip() for name in columns}


def read_orders(path: Path) -> dict[str, int]:
    """Our own list has to be right: the first mistake stops the program."""
    orders: dict[str, int] = {}
    for line, row in rows(path, {"number", "cash"}):
        name = row["number"]
        if not name or name in orders:
            raise ValueError(
                f"{path.name} line {line}: the order number is empty or there already: {name!r}"
            )
        try:
            orders[name] = halalas(row["cash"])
        except ValueError as error:
            raise ValueError(f"{path.name} line {line}: {error}") from None
    return orders


def read_shipments(path: Path) -> tuple[list[Shipment], list[str]]:
    """The courier's list may have bad lines: they become problems, and the rest goes on."""
    shipments: list[Shipment] = []
    problems: list[str] = []
    for line, row in rows(path, {"order", "status", "cash", "weight"}):
        try:
            if row["status"] not in {"delivered", "returned"}:
                raise ValueError(f"unknown status {row['status']!r}")
            shipment = Shipment(
                row["order"],
                row["status"] == "delivered",
                halalas(row["cash"]),
                number(row["weight"]),
            )
        except ValueError as error:
            problems.append(f"{path.name} line {line} ({row['order']}): {error}")
        else:
            shipments.append(shipment)
    return shipments, problems

# ----- app/__main__.py -----
"""python -m app orders.csv courier.csv --month 2027-01"""

import argparse
import sys
from collections.abc import Sequence
from pathlib import Path

from app.files import read_orders, read_shipments
from app.money import riyals
from app.settle import Settlement, settle


def report(month: str, result: Settlement) -> str:
    who = "the courier owes us" if result.due >= 0 else "we owe the courier"
    lines = [
        f"Settlement for {month}",
        f"{'shipments counted':<20}{result.counted:>12}",
        f"{'cash collected':<20}{riyals(result.cash):>12}",
        f"{'fees':<20}{riyals(result.fees):>12}",
        f"{'VAT on the fees':<20}{riyals(result.vat):>12}",
        f"{who:<20}{riyals(abs(result.due)):>12}",
    ]
    if result.problems:
        lines += [
            "",
            f"To ask about: {len(result.problems)}",
            *(f"- {problem}" for problem in result.problems),
        ]
    return "\\n".join(lines)


def main(arguments: Sequence[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="app", description="Settle a month with the courier.")
    parser.add_argument("orders", type=Path)
    parser.add_argument("courier", type=Path)
    parser.add_argument("--month", required=True)
    given = parser.parse_args(arguments)
    try:
        orders = read_orders(given.orders)
        shipments, bad_lines = read_shipments(given.courier)
    except (OSError, ValueError) as error:
        print(f"cannot go on: {error}", file=sys.stderr)
        return 1
    result = settle(orders, shipments)
    result.problems = bad_lines + result.problems
    print(report(given.month, result))
    return 0


if __name__ == "__main__":
    sys.exit(main())

# ----- tests/test_money.py -----
import pytest

from app.money import halalas, riyals


@pytest.mark.parametrize(
    "text, expected",
    [("230.00", 23000), ("115.5", 11550), ("0", 0), (" 1,250.00 ", 125000), ("0.07", 7)],
)
def test_an_amount_becomes_halalas(text: str, expected: int) -> None:
    assert halalas(text) == expected


@pytest.mark.parametrize("text", ["", "?", "-5", "12.345", "nan", "inf", "12 SAR"])
def test_what_is_not_an_amount_is_refused(text: str) -> None:
    with pytest.raises(ValueError):
        halalas(text)


@pytest.mark.parametrize(
    "amount, expected", [(1250, "12.50"), (7, "0.07"), (12345678, "123,456.78"), (-150, "-1.50")]
)
def test_halalas_are_shown_as_riyals(amount: int, expected: str) -> None:
    assert riyals(amount) == expected

# ----- tests/test_settle.py -----
"""The cases come from the contract, and not from the code."""

from decimal import Decimal

import pytest

from app.settle import Shipment, fee, settle


def shipment(
    order: str = "A-1", cash: int = 10000, weight: str = "1", delivered: bool = True
) -> Shipment:
    return Shipment(order, delivered, cash, Decimal(weight))


@pytest.mark.parametrize(
    "weight, expected",
    [("0.4", 1800), ("5", 1800), ("5.01", 2000), ("6", 2000), ("7.0", 2200), ("12.1", 3400)],
)
def test_the_fee_counts_each_kg_that_was_started(weight: str, expected: int) -> None:
    assert fee(Decimal(weight)) == expected


def test_one_shipment() -> None:
    result = settle({"A-1": 10000}, [shipment()])
    assert (result.counted, result.cash, result.fees, result.vat) == (1, 10000, 1800, 270)
    assert result.due == 7930
    assert result.problems == []


def test_a_returned_shipment_costs_a_fee_and_brings_no_cash() -> None:
    result = settle({"A-1": 10000}, [shipment(delivered=False)])
    assert (result.cash, result.fees, result.problems) == (0, 1800, [])
    assert result.due == -2070


def test_vat_is_worked_out_once_on_all_of_the_fees() -> None:
    orders = {f"A-{n}": 0 for n in range(3)}
    result = settle(orders, [shipment(name, cash=0, weight="5.5") for name in orders])
    assert (result.fees, result.vat) == (6000, 900)


def test_an_order_that_comes_twice_is_counted_once() -> None:
    result = settle({"A-1": 10000}, [shipment(), shipment()])
    assert (result.counted, result.cash, result.fees) == (1, 10000, 1800)
    assert result.problems == ["A-1: twice in the file, and counted once"]


def test_a_strange_order_is_not_counted() -> None:
    result = settle({}, [shipment("B-7")])
    assert (result.counted, result.cash, result.fees) == (0, 0, 0)
    assert result.problems == ["B-7: not one of our orders, and not counted"]


def test_the_cash_that_was_collected_counts_and_the_difference_is_named() -> None:
    result = settle({"A-1": 10000}, [shipment(cash=9000)])
    assert result.cash == 9000
    assert result.problems == ["A-1: collected 90.00, and our order says 100.00"]


def test_an_order_that_the_courier_forgot() -> None:
    assert settle({"A-1": 10000}, []).problems == ["A-1: no usable line from the courier"]

# ----- tests/test_program.py -----
"""The whole program, with real files in a temporary folder."""

from pathlib import Path

import pytest

from app.__main__ import main

HEAD = "order,status,cash,weight\\n"


@pytest.fixture
def orders(tmp_path: Path) -> Path:
    path = tmp_path / "orders.csv"
    path.write_text("number,cash\\nA-1,100.00\\nA-2,50.00\\n", encoding="utf-8-sig")  # as Excel does
    return path


def run(orders: Path, courier: str) -> int:
    path = orders.with_name("courier.csv")
    path.write_text(courier, encoding="utf-8")
    return main([str(orders), str(path), "--month", "2027-01"])


def test_a_clean_month(orders: Path, capsys: pytest.CaptureFixture[str]) -> None:
    code = run(orders, HEAD + 'A-1,delivered,"100.00",1\\nA-2,delivered,50.00,1\\n')
    said = capsys.readouterr().out
    assert code == 0
    assert "Settlement for 2027-01" in said
    assert "the courier owes us       108.60" in said
    assert "To ask about" not in said


def test_we_may_owe_the_courier(orders: Path, capsys: pytest.CaptureFixture[str]) -> None:
    run(orders, HEAD + "A-1,returned,0,1\\nA-2,returned,0,1\\n")
    assert "we owe the courier         41.40" in capsys.readouterr().out


@pytest.mark.parametrize("bad", ["A-2,delivered,abc,1", "A-2,lost,50.00,1", "A-2,delivered,50.00,"])
def test_a_bad_line_is_named_and_the_rest_goes_on(
    orders: Path, capsys: pytest.CaptureFixture[str], bad: str
) -> None:
    code = run(orders, HEAD + bad + "\\nA-1,delivered,100.00,1\\n")
    said = capsys.readouterr().out
    assert code == 0
    assert "courier.csv line 2 (A-2)" in said
    assert "the courier owes us        79.30" in said


def test_a_missing_column_stops_it(orders: Path, capsys: pytest.CaptureFixture[str]) -> None:
    assert run(orders, "order,status,cash\\nA-1,delivered,100.00\\n") == 1
    assert capsys.readouterr().err == "cannot go on: courier.csv has no column weight\\n"


@pytest.mark.parametrize("bad", ["A-1,5", ",5", "A-3,five"])
def test_our_own_list_must_be_right(
    orders: Path, capsys: pytest.CaptureFixture[str], bad: str
) -> None:
    with orders.open("a", encoding="utf-8") as file:
        file.write(bad + "\\n")
    assert run(orders, HEAD) == 1
    assert "orders.csv line 4" in capsys.readouterr().err


def test_a_file_that_is_not_there(tmp_path: Path, capsys: pytest.CaptureFixture[str]) -> None:
    assert main([str(tmp_path / "no.csv"), str(tmp_path / "no.csv"), "--month", "2027-01"]) == 1
    assert "cannot go on" in capsys.readouterr().err

# ----- check.py -----
"""All of the checks, in one command: python check.py"""

import subprocess
import sys

CHECKS = {
    "format": ["ruff", "format", "--check", "."],
    "lint": ["ruff", "check", "."],
    "types": ["mypy"],
    "tests": ["coverage", "run", "-m", "pytest", "-q"],
    "coverage": ["coverage", "report", "--fail-under=90"],
}

failed = []
for name, command in CHECKS.items():
    print(f"== {name}", flush=True)
    if subprocess.run([sys.executable, "-m", *command], check=False).returncode != 0:
        failed.append(name)

print("FAILED: " + ", ".join(failed) if failed else "all checks passed")
sys.exit(1 if failed else 0)

# ----- pyproject.toml -----
[project]
name = "settle"
version = "1.0"
requires-python = ">=3.12"

[tool.pytest]
testpaths = ["tests"]
pythonpath = ["."]

[tool.mypy]
files = ["app", "tests"]
strict = true

[tool.ruff]
line-length = 100
extend-exclude = ["old_settle.py"]   # it goes away soon
force-exclude = true                 # pre-commit names each file, and this keeps the old one out there too

[tool.ruff.lint]
extend-select = ["S", "C90"]

[tool.ruff.lint.per-file-ignores]
"tests/*" = ["S101"]
"check.py" = ["S603"]

[tool.coverage.run]
branch = true
source = ["app"]

# ----- requirements-dev.txt -----
pytest==9.2.0
coverage==7.18.1
mypy==2.5.0
ruff==0.17.8
pre-commit==4.7.0

# ----- .pre-commit-config.yaml -----
repos:
  - repo: local
    hooks:
      - id: ruff-check
        name: ruff check
        entry: python -m ruff check --fix
        language: system
        types: [python]
      - id: ruff-format              # after the check, because --fix may leave untidy lines
        name: ruff format
        entry: python -m ruff format
        language: system
        types: [python]
      - id: secrets
        name: no keys in the code
        entry: '(sk-ant-|-----BEGIN [A-Z ]*PRIVATE KEY)'
        language: pygrep
        types: [text]
        exclude: '^\\.pre-commit-config\\.yaml$'

# ----- .github/workflows/checks.yml -----
name: checks
on:
  push:
    branches: [main]
  pull_request:

permissions:
  contents: read

jobs:
  checks:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-python@v7
        with:
          python-version: "3.14"
          cache: pip
      - run: python -m pip install -r requirements-dev.txt
      - run: python check.py

# ----- .gitignore -----
.venv/
.env
__pycache__/
.coverage
*_cache/

# ----- README.md -----
# The settlement with the courier

What does the courier owe us for a month, and what do we have to ask about?

    python -m app orders.csv courier.csv --month 2027-01

- \`orders.csv\`: \`number,cash\`, what each customer had to pay.
- \`courier.csv\`: \`order,status,cash,weight\`, as the courier sends it.

Checks: \`python -m pip install -r requirements-dev.txt\`, and then \`python check.py\`.

What it does not do: it does not read Excel files, and it sends nothing to anybody.`,
  pitfalls: [
    B('بدأت بتجميل السكربت القديم سطراً سطراً. فبقيت أخطاؤه، وصارت أنيقة. ابدأ بالعقد وبالحساب باليد.', 'You began by making the old script pretty, line by line. Its mistakes stayed, and now they are elegant. Begin with the contract, and with the sum by hand.'),
    B('أخذت ناتج السكربت القديم رقماً متوقعاً في الاختبار. الاختبار أخضر الآن، ويحرس الخطأ.', 'You took the output of the old script as the expected number of a test. The test is green now, and guards the mistake.'),
    B('`ModuleNotFoundError: No module named \'app\'` في pytest: السطر `pythonpath = ["."]` ناقص، أو شغّلته من داخل `tests`.', '`ModuleNotFoundError: No module named \'app\'` in pytest: the line `pythonpath = ["."]` is missing, or you started it from inside `tests`.'),
    B('سطر لا يُقرأ أُسقط بصمت لأن «البقية أهم». اذكره بالاسم والرقم، وأكمل. الصمت هو ما أضاع 1,250 ريالاً.', 'A line that could not be read was dropped quietly, because “the rest matters more”. Name it, with its line number, and go on. It was silence that lost the 1,250 riyals.')
  ],
  test: [
    Q(B('كتبت اختباراً ونجح من أول مرة. كيف تعرف أنه يحرس شيئاً؟', 'You wrote a test, and it passed at once. How do you know that it guards something?'), [B('تكسر الكود عمداً وتراه يفشل', 'Break the code on purpose and see it fail'), B('تشغّله مرة ثانية بالترتيب نفسه', 'Run it a second time, in the same order'), B('تضيف إليه سطر `assert True` في آخره', 'Add an `assert True` line at the end of it'), B('تتأكد أن اسمه يبدأ بـ `test_`', 'Make sure that its name starts with `test_`')], B('اختبار لا يفشل أبداً يشبه جرس إنذار بلا بطارية. وإرجاع السطر بعدها يأخذ ثانية.', 'A test that never fails is like an alarm without a battery. Putting the line back takes a second.')),
    Q(B('الرسوم 18 حتى 5 كيلو. أي أوزان تختارها أولاً للاختبار؟', 'The fee is 18 up to 5 kg. Which weights do you choose first for a test?'), [B('5 و5.01، على جانبي الحد', '5 and 5.01, on both sides of the limit'), B('1 و2 و3، وكلها قيم معتادة وشائعة', '1, 2 and 3, which are all usual and common'), B('أوزان عشوائية في كل تشغيل', 'Random weights in each run'), B('100 و200، لأنها كبيرة', '100 and 200, because they are large')], B('أكثر الأخطاء عند الحد: `>` مكان `>=`. والقيم المعتادة تنجح مع الصحيح والخاطئ.', 'Most mistakes sit at the limit: a `>` in the place of `>=`. Usual values pass with both the right and the wrong code.')),
    Q(B('`assert total == 0.3` يفشل، و`total` هي `0.1 + 0.2`. ما الإصلاح؟', '`assert total == 0.3` fails, and `total` is `0.1 + 0.2`. What is the repair?'), ['`assert total == pytest.approx(0.3)`', '`assert int(total) == int(0.3)`', '`assert str(total) == "0.3"`', '`assert total is 0.3`'], B('وللمال أفضل من ذلك: أعداد صحيحة بالهللات، فلا تحتاج إلى التقريب أصلاً.', 'For money there is something better: whole numbers in halalas, and then you need no rounding at all.')),
    Q(B('`with pytest.raises(ValueError):` وتحتها ثلاثة أسطر. ما الخطر؟', '`with pytest.raises(ValueError):`, with three lines under it. What is the danger?'), [B('قد يأتي الخطأ من سطر غير المقصود', 'The error may come from another line than you meant'), B('لا يقبل `raises` أكثر من سطر واحد', '`raises` does not take more than one line'), B('الأسطر الثلاثة تعمل بالتوازي', 'The three lines run at the same time'), B('يتوقف pytest عند أول خطأ', 'pytest stops at the first error')], B('ضع التجهيز قبلها، والنداء المقصود وحده داخلها، ومعه `match` بكلمة من الرسالة.', 'Put the preparation before it and only the call that you mean inside, with a `match` for a word of the message.')),
    Q(B('عشر حالات للدالة نفسها، تختلف في المدخل والناتج فقط. ما الأنسب؟', 'Ten cases for the same function, which differ only in what goes in and comes out. What fits best?'), ['`@pytest.mark.parametrize`', '`@pytest.fixture(scope="session")`', '`monkeypatch.setattr`', '`for` inside one test'], B('كل حالة اختبار وحدها باسمها. والحلقة تتوقف عند أول فشل، فلا ترى البقية.', 'Each case is a test of its own, with its name. A loop stops at the first failure, so you do not see the rest.')),
    Q(B('ما الذي تعطيه `capsys`؟', 'What does `capsys` give you?'), [B('ما طُبع على الشاشة أثناء الاختبار', 'What was printed during the test'), B('صورة من الشاشة عند الفشل فقط', 'A picture of the screen after a failure'), B('سرعة الجهاز في كل اختبار', 'The speed of the computer in each test'), B('الملفات التي تركها الاختبار وراءه', 'The files that the test left behind')], B('`capsys.readouterr()` فيها `.out` و`.err`، منذ آخر قراءة.', '`capsys.readouterr()` has an `.out` and an `.err`, since the last time you read it.')),
    Q(B('دالة تقرأ `os.environ["KEY"]`. لماذا `monkeypatch.setenv` خير من `os.environ["KEY"] = "x"` في الاختبار؟', 'A function reads `os.environ["KEY"]`. Why is `monkeypatch.setenv` better in a test than `os.environ["KEY"] = "x"`?'), [B('تعيد القيمة القديمة بعد الاختبار', 'It puts the old value back after the test'), B('تكتب القيمة في ملف `.env` أيضاً', 'It writes the value into the `.env` file too'), B('تشفر القيمة في الذاكرة', 'It encrypts the value in memory'), B('تعمل على ويندوز وحده', 'It works on Windows only')], B('وإلا بقيت القيمة لكل الاختبارات التالية، فينجح اختبار كان يجب أن يفشل.', 'If not, the value stays for all of the tests that follow, and one passes that should have failed.')),
    Q(B('اختبار إرسال البريد ينجح، ومع ذلك وصلت رسالة إلى عميل. ما السبب الأقرب؟', 'The test for sending mail passes, and yet a message arrived at a customer. What is the most likely reason?'), [B('البديل وُضع في غير مكان استعماله', 'The stand-in was not put where the name is used'), B('الاختبار عمل مرتين متتاليتين', 'The test ran twice, one after the other'), B('تحفظ pytest الرسائل وترسلها لاحقاً', 'pytest keeps the messages and sends them later'), B('العميل مسجل في القائمة مرتين', 'The customer is on the list twice')], B('`from mail import send` ينسخ الاسم. فالمكان الصحيح هو الوحدة التي تستعمله. والأسلم أن تدخل `send` متغيراً.', '`from mail import send` copies the name. So the right place is the module that uses it. It is safer to hand `send` over as a parameter.')),
    Q(B('لماذا `create_autospec(send)` خير من `Mock()`؟', 'Why is `create_autospec(send)` better than `Mock()`?'), [B('ترفض نداءً لا تقبله الدالة الحقيقية', 'It refuses a call that the real function would refuse'), B('ترسل الرسالة الحقيقية ثم تحذفها', 'It sends the real message and then deletes it'), B('أسرع بكثير في الاختبارات الطويلة', 'It is much faster in long tests'), B('لا تحتاج إلى أي استيراد', 'It needs no import')], B('`Mock` تقبل كل شيء، حتى نداءً ينقصه متغير، فيخضر الاختبار ويفشل البرنامج.', 'A `Mock` takes everything, even a call with a parameter missing, so the test is green and the program fails.')),
    Q(B('دالة تعيد المحاولة وتنتظر 1 ثم 2 ثم 4 ثوان. كيف تختبرها في لحظة؟', 'A function tries again, and waits 1, then 2, then 4 seconds. How do you test it in a moment?'), [B('تعطيها `sleep=waits.append` وتفحص القائمة', 'Give it `sleep=waits.append`, and check the list'), B('تنتظر سبع ثوان، فالصدق أهم من السرعة', 'Wait seven seconds: honesty matters more than speed'), B('تحذف الانتظار من الدالة قبل الاختبار', 'Take the waiting out of the function before the test'), B('تختبر أول محاولة فقط', 'Test the first try only')], B('لا انتظار، وتتحقق من المدد نفسها: `[1, 2, 4]`.', 'There is no waiting, and you check the times themselves: `[1, 2, 4]`.')),
    Q(B('التغطية تقول `Missing: 41`، والسطر 41 هو `raise ValueError(...)`. ماذا تفعل؟', 'The coverage says `Missing: 41`, and line 41 is a `raise ValueError(...)`. What do you do?'), [B('تكتب اختباراً يتوقع هذا الخطأ', 'Write a test that expects this error'), B('تحذف السطر لأنه لا يعمل', 'Delete the line, because it does not run'), B('ترفع الرقم المطلوب إلى 100%', 'Set the number that is asked for to 100%'), B('تتركه، فالأخطاء لا تُختبر', 'Leave it: errors are not tested')], B('الرفض جزء مما طُلب. و`pytest.raises` تختبره في سطرين.', 'Refusing is a part of what was asked for. `pytest.raises` tests it in two lines.')),
    Q(B('`def find(name: str) -> Order | None`. ماذا يقول هذا لمن يناديها؟', '`def find(name: str) -> Order | None`. What does it tell whoever calls it?'), [B('قد لا يوجد، فاسأل قبل أن تستعمل', 'It may not be there, so ask before you use it'), B('الدالة لم تكتمل بعد', 'The function is not finished yet'), B('الناتج طلب أو خطأ مرفوع دائماً', 'The result is always an order, or an error that is raised'), B('يمكن أن تُمرر `None` اسماً', 'One may pass `None` as the name')], B('و`mypy` تذكّرك في كل مكان نسيت فيه السؤال.', 'And `mypy` reminds you in each place where you forgot to ask.')),
    Q(B('أي متغير يقبل قائمة ومجموعة وملفاً مفتوحاً؟', 'Which parameter takes a list, a set and an open file?'), ['`lines: Iterable[str]`', '`lines: list[str]`', '`lines: tuple[str, ...]`', '`lines: str`'], B('لا تحتاج إلا إلى المرور عليها. وإن احتجت إلى `len` فاكتب `Sequence`.', 'You only need to go through them. If you need `len`, write `Sequence`.')),
    Q(B('ماذا يحدث عند التشغيل إن نقص مفتاح من قاموس نوعه `TypedDict`؟', 'What happens at run time if a key is missing from a dictionary whose type is a `TypedDict`?'), [B('لا شيء، حتى تقرأ المفتاح', 'Nothing, until you read the key'), B('`TypeError` عند إنشاء القاموس', 'A `TypeError` when the dictionary is made'), B('يُضاف المفتاح بقيمة `None`', 'The key is added with the value `None`'), B('يُحذف القاموس كله', 'The whole dictionary is deleted')], B('هو قاموس عادي عند التشغيل، والوصف لـ `mypy` وللقارئ. لذلك تفحص ما يأتي من الخارج.', 'At run time it is a normal dictionary, and the description is for `mypy` and the reader. That is why you check what comes from outside.')),
    Q(B('برنامجك يرسل ببريد، وغداً برسالة نصية، وفي الاختبار إلى قائمة. ما النوع المناسب للمتغير؟', 'Your program sends by mail, tomorrow by text message, and in a test into a list. Which type fits the parameter?'), [B('`Protocol` فيه دالة `send`', 'A `Protocol` with a `send` method'), B('`dict[str, object]` بكل الإعدادات', 'A `dict[str, object]` with all of the settings'), B('`Any`، فهي تقبل كل شيء', '`Any`, because it takes everything'), B('اسم الصنف `Mail` نفسه', 'The name of the class `Mail` itself')], B('يصف ما تحتاجه فقط، ولا يلزم أحداً أن يرث. و`Any` تسكت الأداة عن كل خطأ بعدها.', 'It describes only what you need, and nobody has to inherit. `Any` makes the tool silent about each mistake that follows.')),
    Q(B('ما معنى `# type: ignore[arg-type]`؟', 'What does `# type: ignore[arg-type]` mean?'), [B('تجاهل هذه القاعدة وحدها في السطر', 'Ignore only this rule in the line'), B('تجاهل كل أخطاء الملف بعد هذا السطر', 'Ignore all mistakes in the file after this line'), B('حوّل نوع المتغير تلقائياً', 'Convert the type of the parameter by itself'), B('لا تشغّل هذا السطر أبداً', 'Never run this line')], B('وبعدها اكتب السبب. وبلا اسم القاعدة تخفي أيضاً الخطأ الذي سيأتي غداً.', 'Write the reason after it. Without the name of the rule it also hides the mistake that comes tomorrow.')),
    Q(B('`data = json.loads(text)` ثم `data.anything.goes`، ولا تشتكي `mypy`. لماذا؟', '`data = json.loads(text)`, then `data.anything.goes`, and `mypy` does not complain. Why?'), [B('نوع `data` هو `Any`', 'The type of `data` is `Any`'), B('لا تفحص `mypy` الأسطر القصيرة', '`mypy` does not check short lines'), B('كل ما في JSON له هذه الأسماء', 'All that is in JSON has these names'), B('الملف ليس فيه دوال', 'The file has no functions in it')], B('`Any` ثقب يمر منه كل شيء. أغلقه بدالة تفحص وتعيد نوعاً معروفاً.', '`Any` is a hole that everything passes through. Close it with a function that checks, and returns a known type.')),
    Q(B('أي أداة تجد أن ضريبتك 5% وليست 15%؟', 'Which tool finds that your tax is 5%, and not 15%?'), [B('الاختبار الذي كتبته من الطلب', 'The test that you wrote from the request'), B('`mypy --strict`، لأنها تفحص الأرقام', '`mypy --strict`, because it checks numbers'), B('`ruff check` مع كل المجموعات', '`ruff check`, with all of its groups'), B('`coverage`، لأن السطر سيظهر ناقصاً', '`coverage`, because the line shows as missing')], B('الرقم من النوع الصحيح، والسطر سليم ويعمل. لا يعرف أن المعنى خاطئ إلا مثال من الطلب.', 'The number has the right type, and the line is sound and runs. Only an example from the request knows that the meaning is wrong.')),
    Q(B('ما الفرق بين `ruff format` و`ruff check`؟', 'What is the difference between `ruff format` and `ruff check`?'), [B('الأول يرتب الشكل، والثاني يجد الأخطاء', 'The first tidies the look, the second finds mistakes'), B('الأول لبايثون، والثاني لكل اللغات', 'The first is for Python, the second for all languages'), B('الأول قبل التشغيل، والثاني أثناءه', 'The first is before running, the second while running'), B('لا فرق، وهما اسمان للشيء نفسه', 'None, they are two names for the same thing')], B('وكلاهما يقرأ الكود ولا يشغّله. شغّلهما معاً في `check.py`.', 'Both read the code and do not run it. Run the two of them in `check.py`.')),
    Q(B('`def add(item, basket=[])`. ماذا تقول `ruff`، ولماذا؟', '`def add(item, basket=[])`. What does `ruff` say, and why?'), [B('`B006`: القائمة نفسها في كل نداء', '`B006`: it is the same list at each call'), B('`F401`: القائمة لا تُستعمل أبداً', '`F401`: the list is never used'), B('`E722`: القائمة فارغة عند البداية', '`E722`: the list is empty at the start'), B('لا تقول شيئاً، فالسطر سليم', 'It says nothing, because the line is sound')], B('تُصنع مرة عند `def`، فتحمل ما أضافه النداء السابق. والعلاج `basket=None`.', 'It is made once, at the `def`, so it carries what the call before put in. The cure is `basket=None`.')),
    Q(B('أول مرة ترتب فيها مشروعاً قديماً تغيرت 60 ملفاً. كيف تحفظها؟', 'The first time you tidy an older project, 60 files change. How do you commit that?'), [B('في حفظ وحدها، بلا أي تعديل آخر', 'In a commit of its own, with no other change'), B('مع إصلاح الخطأ الذي كنت تعمل عليه', 'Together with the repair that you were working on'), B('ملفاً في كل يوم، حتى تنتهي', 'One file a day, until it is finished'), B('لا تحفظها، فالشكل لا يهم', 'Not at all: the look does not matter')], B('وإلا اختفى الإصلاح الحقيقي بين آلاف الأسطر التي تغيرت مسافاتها.', 'If not, the real repair disappears among thousands of lines whose spaces changed.')),
    Q(B('ماذا يفعل `[*]` بجانب رمز القاعدة في ناتج `ruff check`؟', 'What does the `[*]` next to the code of a rule tell you in the output of `ruff check`?'), [B('تستطيع `--fix` أن تصلحه', '`--fix` can repair it'), B('خطأ خطير يوقف البرنامج', 'It is a serious mistake that stops the program'), B('يتكرر في أكثر من ملف', 'It comes up in more than one file'), B('مستثنى في الإعداد', 'There is an exception for it in the settings')], B('وهو إصلاح آمن لا يغير المعنى. وغير الآمن يحتاج إلى `--unsafe-fixes` وعينيك.', 'It is a safe repair that does not change the meaning. An unsafe one needs `--unsafe-fixes`, and your eyes.')),
    Q(B('`S101` تمنع `assert`، واختباراتك كلها `assert`. ما الحل النظيف؟', '`S101` forbids `assert`, and your tests are full of them. What is the clean solution?'), [B('استثناء `tests/*` في الإعداد', 'An exception for `tests/*` in the settings'), B('`# noqa` في كل سطر `assert`', 'A `# noqa` in each `assert` line'), B('حذف كل قواعد الأمان من المشروع', 'Taking all of the security rules out of the project'), B('كتابة الاختبارات بلا `assert`', 'Writing the tests without `assert`')], B('`per-file-ignores` تحصر الاستثناء في المجلد، ويبقى الفحص لبقية الكود.', '`per-file-ignores` keeps the exception to that folder, and the check stays for the rest of the code.')),
    Q(B('دخل مفتاح سري في حفظ قديم في Git ورُفع. ما أول ما تفعله؟', 'A secret key got into an older commit in Git, and was pushed. What do you do first?'), [B('تلغيه عند الخدمة وتصنع غيره', 'Cancel it at the service, and make another'), B('تحذف السطر وتحفظ مرة أخرى', 'Delete the line, and commit again'), B('تجعل المستودع خاصاً وتنتظر قليلاً', 'Make the repository private, and wait a little'), B('تضيف `.env` إلى `.gitignore`', 'Add `.env` to `.gitignore`')], B('هو باقٍ في التاريخ، وربما نسخه أحد في دقائق. البقية مفيدة، لكن بعد الإلغاء.', 'It is still in the history, and somebody may have copied it within minutes. The other steps are useful, but after cancelling it.')),
    Q(B('أين تضع اختبارات تأخذ أربع دقائق؟', 'Where do you put tests that take four minutes?'), [B('على الخادم، لا في `pre-commit`', 'On the server, not in `pre-commit`'), B('في `pre-commit`، قبل كل حفظ', 'In `pre-commit`, before each commit'), B('في ملف لا يشغّله أحد إلا المدير', 'In a file that only the manager runs'), B('تحذفها، فهي طويلة', 'You delete them, because they are long')], B('فحص بطيء قبل كل حفظ يعلّم الناس `--no-verify`. وعلى الخادم لا ينتظره أحد.', 'A slow check before each commit teaches people `--no-verify`. On the server nobody waits for it.')),
    Q(B('لماذا يحتاج العمل على GitHub إلى `permissions: contents: read`؟', 'Why does the workflow on GitHub have `permissions: contents: read`?'), [B('كي لا يستطيع أكثر مما يحتاج', 'So that it can do no more than it needs'), B('كي يصير المستودع عاماً للقراءة', 'So that anybody may read the repository'), B('كي تعمل الفحوص بسرعة أكبر', 'So that the checks run faster'), B('كي يستطيع أن يصلح الكود ويحفظه', 'So that it can repair the code and commit it')], B('هو يقرأ ويفحص فقط. فإن تسلل كود ضار إلى مكتبة، لا يستطيع أن يكتب في مستودعك.', 'It only reads and checks. If harmful code gets into a library, it cannot write to your repository.')),
    Q(B('صارت الفحوص حمراء اليوم، ولم يتغير في المشروع شيء. ما السبب الأقرب؟', 'The checks turned red today, and nothing in the project changed. What is the most likely reason?'), [B('أداة بلا إصدار ثابت تحدّثت', 'A tool without a fixed version was updated'), B('GitHub حذف ملف العمل من المستودع', 'GitHub deleted the workflow file of the project'), B('انتهت صلاحية ملف `check.py`', 'The file `check.py` has expired'), B('الاختبارات تتعب مع الوقت', 'Tests get tired as time goes by')], B('ثبّت الإصدارات في `requirements-dev.txt`، وحدّثها في يوم تختاره أنت.', 'Fix the versions in `requirements-dev.txt`, and update them on a day that you choose.')),
    Q(B('كل الفحوص خضراء على طلب دمج. ماذا بقي على المراجع؟', 'All of the checks are green on a pull request. What is left for the reviewer?'), [B('هل يفعل ما طُلب، وماذا لو فشلت خطوة', 'Whether it does what was asked, and what if a step fails'), B('لا شيء، فالأخضر يكفي للدمج', 'Nothing: green is enough to merge'), B('أن يعيد تشغيل الفحوص بيده للتأكد', 'Running the checks again by hand, to be sure'), B('أن يرتب المسافات والاستيرادات', 'Putting spaces and imports in order')], B('الأدوات تعرف الشكل والنوع والأمثلة المكتوبة. ولا تعرف ما نُسي.', 'The tools know the form, the types and the examples that were written. They do not know what was forgotten.')),
    Q(B('أي ملاحظة مراجعة أنفع؟', 'Which review remark is the most useful?'), [B('«هذا السطر يفشل بقائمة فارغة: `average([])`»', '“This line fails for an empty list: `average([])`”'), B('«الكود سيئ، أعد كتابته كله من البداية»', '“The code is bad, write all of it again from the start”'), B('«أنا كنت سأكتبها بطريقة أخرى تماماً»', '“I would have written it in a completely different way”'), B('«جميل»', '“Nice”')], B('عن الكود لا عن صاحبه، ومعها مثال يستطيع أن يجربه في عشر ثوان.', 'It is about the code and not its author, and has an example that can be tried in ten seconds.')),
    Q(B('طلبت من المساعد إصلاح اختبار فاشل، فصار أخضر. ماذا تفحص أولاً؟', 'You asked the assistant to repair a failing test, and it is green now. What do you check first?'), [B('هل غيّر الاختبار بدل الكود', 'Whether it changed the test instead of the code'), B('هل كتب توثيقاً كافياً للدالة', 'Whether it wrote enough documentation'), B('هل صار الكود أقصر مما كان', 'Whether the code is shorter than before'), B('هل استعمل أحدث نسخة من بايثون', 'Whether it used the newest version of Python')], B('`git diff tests/` يجيب في ثانية. الاختبار هو الطلب، ولا يُلمس إلا إن كان هو الخطأ.', '`git diff tests/` answers in a second. The test is the request, and is touched only if the test itself is wrong.')),
    Q(B('كود يسجل «أُرسل» ثم يرسل. ماذا يحدث إن انقطع بينهما؟', 'Code notes “sent”, and then sends. What happens if it breaks between the two?'), [B('لن تصل الرسالة أبداً، ولن يعرف أحد', 'The message never arrives, and nobody knows'), B('ستصل الرسالة مرتين إلى العميل', 'The message arrives twice'), B('يعيد البرنامج المحاولة وحده', 'The program tries again by itself'), B('يُحذف العميل من القائمة', 'The customer is taken off the list')], B('والعكس، أن ترسل ثم تسجل، قد يكرر الرسالة. فاختر أي الضررين أخف، أو استعمل رقماً يمنع التكرار.', 'The other way round, sending and then noting, may repeat the message. Choose the smaller harm, or use a number that stops repeats.')),
    T(B('أي خيار في pytest يعيد الاختبارات التي فشلت آخر مرة فقط؟', 'Which option of pytest runs only the tests that failed the last time?'), ['--lf', '--last-failed', 'pytest --lf', 'python -m pytest --lf'], B('ومع `-x` يتوقف عند أول فشل. ثم شغّل الكل قبل الحفظ.', 'With `-x` it stops at the first failure. Then run all of them before you commit.')),
    T(B('أكمل: `@pytest.____` فوق دالة تجهز شيئاً لعدة اختبارات.', 'Complete it: `@pytest.____` above a function that prepares something for several tests.'), ['fixture', 'fixture()', '@pytest.fixture', 'pytest.fixture'], B('والاختبار يطلبه باسمه متغيراً، ولكل اختبار نسخة جديدة.', 'The test asks for it by name, as a parameter, and each test gets a new one.')),
    T(B('ما الرمز الذي يعيده برنامج الفحص حين ينجح كل شيء؟ اكتب الرقم.', 'Which exit code does a check return when all is well? Write the number.'), ['0', 'zero'], B('وأي رقم آخر فشل. هكذا يفهم Git وGitHub وn8n نتيجة أي أمر.', 'Any other number is a failure. That is how Git, GitHub and n8n understand the result of any command.')),
    T(B('أي كلمة بين الفراغ تجعل `mypy` تفحص بأشد القواعد؟ `python -m mypy --____`', 'Which word makes `mypy` check with its strictest rules? `python -m mypy --____`'), ['strict', '--strict'], B('وفي `pyproject.toml` تكتبها `strict = true`، مع استثناءات للملفات القديمة بأسمائها.', 'In `pyproject.toml` you write `strict = true`, with exceptions for the old files, by name.')),
    T(B('اكتب نوع: قاموس من نص إلى عدد صحيح.', 'Write the type: a dictionary from a text to a whole number.'), ['dict[str, int]', 'dict[str,int]', 'Dict[str, int]'], B('الأول نوع المفتاح والثاني نوع القيمة. مثل أسعار الأصناف بالهللات.', 'The first is the type of the key, and the second of the value. Prices in halalas, for one.')),
    T(B('أي أمر Git يتجاوز به أحدهم فحوص `pre-commit`؟ اكتب الخيار وحده.', 'Which option of `git commit` goes around the `pre-commit` checks? Write only the option.'), ['--no-verify', '-n', 'git commit --no-verify'], B('لذلك تعمل الفحوص نفسها على الخادم أيضاً، حيث لا يتجاوزها أحد.', 'That is why the same checks run on the server too, where nobody goes around them.')),
    T(B('أي ملف يجعل التجهيزات متاحة لكل ملفات مجلد `tests`؟ اكتب اسمه.', 'Which file makes fixtures available to all of the files in the folder `tests`? Write its name.'), ['conftest.py', 'tests/conftest.py', 'conftest'], B('يقرؤه pytest وحده، فلا تستورده في أي مكان.', 'pytest reads it by itself, so you do not import it anywhere.')),
    T(B('`total = 7 // 2`. ما قيمة `total`؟ اكتب الرقم. (سؤال عن الكيلو الذي «بدأ»: لماذا لا تكفي هذه القسمة؟)', '`total = 7 // 2`. What is `total`? Write the number. (It is about the kg that has been “started”: why is this division not enough?)'), ['3'], B('تقطع الباقي، والعقد يحسب الجزء كاملاً. لذلك `math.ceil`، أي 4.', 'It cuts off the rest, and the contract counts a part as a whole. So it is `math.ceil`, which gives 4.')),
    O(B('رتّب استلام سكربت قديم لا اختبار له.', 'Put in order: taking over an old script that has no test.'), [B('تقرأ ما يجب أن يفعله', 'Read what it should do'), B('تحسب مثالاً بيدك', 'Work out one example by hand'), B('تقارن ناتجه بحسابك', 'Compare its output with yours'), B('تكتب اختبارات من الطلب', 'Write tests from the request'), B('تعيد كتابته حتى تنجح', 'Write it again until they pass')], B('الطلب قبل الكود، والحساب قبل الاختبار. وإلا حرست الاختبارات الخطأ القديم.', 'The request comes before the code, and the sum before the tests. If not, the tests guard the old mistake.')),
    O(B('رتّب ما يفعله GitHub حين ترفع تغييراً.', 'Put in order what GitHub does when you push a change.'), [B('يبدأ جهازاً نظيفاً', 'It starts a clean computer'), B('ينسخ المشروع', 'It copies the project'), B('يثبت بايثون والأدوات', 'It installs Python and the tools'), B('يشغّل `check.py`', 'It runs `check.py`'), B('يضع علامة حسب رمز الخروج', 'It sets a mark according to the exit code')], B('لذلك كل ما تحتاجه الفحوص يجب أن يكون في المشروع: الملفات، وقائمة الأدوات.', 'So all that the checks need has to be in the project: the files, and the list of tools.'))
  ]
};

"""Builds the free downloads offered on /downloads/ (original content, English + Arabic).

Run:  python3 scripts/build-downloads.py
Out:  public/downloads/month-end-close-checklist.xlsx
      public/downloads/month-end-close-checklist.pdf   (needs LibreOffice: soffice)
      public/downloads/close-calendar-template.xlsx

The task list is generic SAP S/4HANA Finance practice. T-codes are standard SAP GUI
transactions; many companies run the same steps through Fiori apps or a closing cockpit.
"""
from __future__ import annotations

import html
import shutil
import subprocess
import tempfile
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

OUT = Path(__file__).resolve().parent.parent / "public" / "downloads"
NAVY = "0B2545"
AMBER = "F2A541"
THIN = Side(style="thin", color="C9D3DD")

# (working day offset from month end, area, task EN, task AR, T-code, check EN)
TASKS = [
    (-2, "Prepare", "Send the close calendar and cut-off dates to all teams", "إرسال تقويم الإقفال ومواعيد الـ cut-off لكل الإدارات", "", "Everyone knows the last posting date"),
    (-2, "Prepare", "Review parked and held documents and ask owners to post or delete them", "مراجعة المستندات المؤجلة (Parked) ومتابعة أصحابها للترحيل أو الحذف", "FBV0 / FBV3", "No forgotten parked documents"),
    (-1, "Prepare", "Check that recurring entries and accrual documents for the month are ready", "التأكد من جاهزية القيود المتكررة وقيود المستحقات للشهر", "FBD3 / FBS1", "Templates match this month's amounts"),
    (0, "Periods", "Open the new materials management period", "فتح فترة المخازن الجديدة (MM)", "MMPV", "Goods movements can post in the new month"),
    (0, "Periods", "Open the new FI posting period; keep the closing month open for close entries only", "فتح فترة الترحيل الجديدة في FI مع ترك الشهر الجاري مفتوحًا لقيود الإقفال فقط", "OB52", "Period variant shows both months correctly"),
    (1, "Subledgers", "Import and post bank statements, then clear open bank items", "استيراد وترحيل كشوف البنوك ومقاصة البنود المفتوحة", "FF_5 / FEBAN", "Bank G/L equals the bank statement balance"),
    (1, "Subledgers", "Run the recurring entries for the month", "تشغيل القيود المتكررة للشهر", "F.14", "Batch input session processed without errors"),
    (1, "Subledgers", "Post accruals and deferrals with an automatic reversal date", "ترحيل المستحقات والمقدمات مع تاريخ عكس تلقائي", "FBS1", "Reversal date set to day 1 of next month"),
    (1, "Subledgers", "Review the GR/IR account and clear small differences after approval", "مراجعة حساب GR/IR ومعالجة الفروق الصغيرة بعد الاعتماد", "MR11", "Old open GR/IR items explained"),
    (1, "Subledgers", "Settle assets under construction that went into use", "تسوية الأصول تحت الإنشاء التي دخلت الخدمة", "AIBU", "AuC balance only holds unfinished projects"),
    (2, "Valuation", "Run depreciation in test mode, check errors, then post", "تشغيل الإهلاك تجريبيًا ومراجعة الأخطاء ثم الترحيل الفعلي", "AFAB", "Depreciation posted for every depreciation area"),
    (2, "Valuation", "Value open items and balances in foreign currency", "تقييم البنود المفتوحة والأرصدة بالعملات الأجنبية", "FAGL_FCV", "Exchange rates for the key date are maintained"),
    (2, "Controlling", "Run cost center assessments and distributions", "تشغيل توزيعات وتحميلات مراكز التكلفة", "KSU5 / KSV5", "Sender cost centers are zero after the cycle"),
    (2, "Controlling", "Settle internal orders and projects", "تسوية الأوامر الداخلية والمشروعات", "KO8G / CJ8G", "No unsettled balances on released orders"),
    (3, "Reconcile", "Reconcile accounts payable line items to the reconciliation account", "مطابقة أرصدة الموردين مع حساب المراقبة في الأستاذ العام", "FBL1N / FAGLB03", "Subledger total equals G/L"),
    (3, "Reconcile", "Reconcile accounts receivable line items to the reconciliation account", "مطابقة أرصدة العملاء مع حساب المراقبة في الأستاذ العام", "FBL5N / FAGLB03", "Subledger total equals G/L"),
    (3, "Reconcile", "Reconcile the asset register to the asset G/L accounts", "مطابقة سجل الأصول مع حسابات الأصول في الأستاذ العام", "AR01 / FAGLB03", "Asset values equal G/L balances"),
    (3, "Reconcile", "Agree intercompany balances with each partner company", "مطابقة الأرصدة بين الشركات الشقيقة مع كل شركة", "FBL3N", "Differences listed with an owner"),
    (3, "Reconcile", "Run the sales and purchase tax report and agree it to the tax G/L accounts", "تشغيل تقرير ضريبة المبيعات والمشتريات ومطابقته مع حسابات الضريبة", "S_ALR_87012357", "Report total equals tax accounts"),
    (4, "Report", "Run the trial balance and check unusual balances", "تشغيل ميزان المراجعة ومراجعة الأرصدة غير الطبيعية", "S_ALR_87012277", "No accounts with the wrong sign"),
    (4, "Report", "Produce the balance sheet and income statement", "إعداد الميزانية وقائمة الدخل", "F.01", "Financial statement version has no unassigned accounts"),
    (4, "Report", "Compare actuals with budget and last month, and explain large variances", "مقارنة الفعلي مع الموازنة والشهر السابق وشرح الفروق الكبيرة", "S_ALR_87013611", "Each large variance has a written reason"),
    (5, "Close", "Close the finished month in the FI posting period variant", "إقفال الشهر المنتهي في فترات الترحيل", "OB52", "Only the new month is open for normal users"),
    (5, "Close", "Lock the controlling period for actual postings", "قفل فترة الـ Controlling للترحيلات الفعلية", "OKP1", "Plan and actual locks set as agreed"),
    (5, "Close", "Get sign-off and file the close evidence", "الحصول على الاعتماد وحفظ مستندات الإقفال", "", "Checklist signed by preparer and reviewer"),
]

AREA_AR = {"Prepare": "التحضير", "Periods": "الفترات", "Subledgers": "الدفاتر الفرعية", "Valuation": "التقييم",
           "Controlling": "الـ Controlling", "Reconcile": "المطابقات", "Report": "التقارير", "Close": "الإقفال"}


def day_label(offset: int) -> str:
    return "Month end" if offset == 0 else (f"WD{offset:+d}" if offset else "")


def style_header(ws, row: int, cols: int) -> None:
    for col in range(1, cols + 1):
        cell = ws.cell(row=row, column=col)
        cell.font = Font(bold=True, color="FFFFFF")
        cell.fill = PatternFill("solid", fgColor=NAVY)
        cell.alignment = Alignment(vertical="center", wrap_text=True)
        cell.border = Border(top=THIN, bottom=THIN, left=THIN, right=THIN)


def status_validation(ws, rng: str) -> None:
    dv = DataValidation(type="list", formula1='"Not started,In progress,Done,N/A"', allow_blank=True)
    ws.add_data_validation(dv)
    dv.add(rng)


def checklist_xlsx(path: Path) -> None:
    wb = Workbook()
    ws = wb.active
    ws.title = "Checklist"
    ws.sheet_view.showGridLines = False
    ws["A1"] = "Month-end close checklist for SAP S/4HANA Finance  |  قائمة مراجعة إقفال نهاية الشهر"
    ws["A1"].font = Font(bold=True, size=14, color=NAVY)
    ws["A2"] = "amralaa.site  ·  Free resource. Adapt the steps, T-codes and owners to your company."
    ws["A2"].font = Font(italic=True, color="5A6B7B")
    headers = ["#", "Day", "Area", "Task", "المهمة", "T-code", "Check", "Owner", "Status", "Done on", "Notes"]
    ws.append([])
    ws.append(headers)
    style_header(ws, 4, len(headers))
    for i, (offset, area, en, ar, tcode, check) in enumerate(TASKS, start=1):
        ws.append([i, day_label(offset), f"{area} / {AREA_AR[area]}", en, ar, tcode, check, "", "Not started", "", ""])
        r = ws.max_row
        for col in range(1, len(headers) + 1):
            cell = ws.cell(row=r, column=col)
            cell.alignment = Alignment(vertical="top", wrap_text=True, horizontal="right" if col == 5 else None)
            cell.border = Border(bottom=THIN)
    status_validation(ws, f"I5:I{ws.max_row}")
    for col, width in zip("ABCDEFGHIJK", [4, 10, 20, 46, 44, 18, 32, 14, 13, 12, 24]):
        ws.column_dimensions[col].width = width
    ws.freeze_panes = "D5"
    ws.auto_filter.ref = f"A4:K{ws.max_row}"
    ws.print_options.gridLines = False
    ws.page_setup.orientation = "landscape"
    ws.page_setup.fitToWidth = 1
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.page_setup.fitToHeight = 0
    wb.save(path)


def calendar_xlsx(path: Path) -> None:
    wb = Workbook()
    ws = wb.active
    ws.title = "Close calendar"
    ws.sheet_view.showGridLines = False
    ws["A1"] = "Month-end close calendar template  |  قالب تقويم الإقفال"
    ws["A1"].font = Font(bold=True, size=14, color=NAVY)
    ws["A2"] = "Type the last day of the month in C3 and your weekend code in C4. Dates skip weekends and the dates on the Holidays sheet."
    ws["A2"].font = Font(italic=True, color="5A6B7B")
    ws["B3"] = "Month end:"
    ws["B3"].font = Font(bold=True)
    ws["C3"] = "=DATE(2027,1,31)"
    ws["C3"].number_format = "dd mmm yyyy"
    ws["C3"].fill = PatternFill("solid", fgColor="FFF4DE")
    ws["C3"].border = Border(top=Side(style="medium", color=AMBER), bottom=Side(style="medium", color=AMBER),
                             left=Side(style="medium", color=AMBER), right=Side(style="medium", color=AMBER))
    ws["B4"] = "Weekend code:"
    ws["B4"].font = Font(bold=True)
    ws["C4"] = 7
    ws["C4"].fill = PatternFill("solid", fgColor="FFF4DE")
    ws["D4"] = "7 = Friday + Saturday (Egypt), 1 = Saturday + Sunday"
    ws["D4"].font = Font(italic=True, color="5A6B7B")
    headers = ["Working day", "Date", "Area", "Task", "المهمة", "T-code", "Owner", "Status", "Notes"]
    ws.append(headers)
    style_header(ws, 5, len(headers))
    hol = "Holidays!$A$2:$A$40"
    for offset, area, en, ar, tcode, _check in TASKS:
        date = "=$C$3" if offset == 0 else f"=WORKDAY.INTL($C$3,{offset},$C$4,{hol})"
        ws.append([day_label(offset), date, f"{area} / {AREA_AR[area]}", en, ar, tcode, "", "Not started", ""])
        r = ws.max_row
        ws.cell(row=r, column=2).number_format = "ddd dd mmm"
        for col in range(1, len(headers) + 1):
            cell = ws.cell(row=r, column=col)
            cell.alignment = Alignment(vertical="top", wrap_text=True, horizontal="right" if col == 5 else None)
            cell.border = Border(bottom=THIN)
            if offset == 0:
                cell.fill = PatternFill("solid", fgColor="FFF4DE")
    status_validation(ws, f"H6:H{ws.max_row}")
    for col, width in zip("ABCDEFGHI", [12, 14, 20, 46, 44, 18, 14, 13, 26]):
        ws.column_dimensions[col].width = width
    ws.freeze_panes = "D6"
    hs = wb.create_sheet("Holidays")
    hs["A1"] = "Public holidays (one date per row)"
    hs["A1"].font = Font(bold=True)
    hs.column_dimensions["A"].width = 34
    wb.save(path)


def checklist_pdf(path: Path) -> None:
    soffice = shutil.which("soffice")
    if not soffice:
        print("soffice not found, PDF skipped")
        return
    rows = "".join(
        f"<tr><td>{i}</td><td>{html.escape(day_label(o))}</td><td>{html.escape(a)}</td>"
        f"<td>{html.escape(en)}<div class='ar' dir='rtl'>{html.escape(ar)}</div></td>"
        f"<td>{html.escape(t)}</td><td>{html.escape(chk)}</td><td class='box'>&#9744;</td></tr>"
        for i, (o, a, en, ar, t, chk) in enumerate(TASKS, start=1)
    )
    doc = f"""<!DOCTYPE html><html><head><meta charset="utf-8"><style>
    @page {{ size: A4 landscape; margin: 12mm; }}
    body {{ font-family: 'DejaVu Sans', sans-serif; font-size: 8.5pt; color: #13202c; }}
    h1 {{ color: #{NAVY}; font-size: 15pt; margin: 0 0 2pt; }}
    p.lead {{ color: #5a6b7b; margin: 0 0 8pt; }}
    table {{ border-collapse: collapse; width: 100%; }}
    th {{ background: #{NAVY}; color: #fff; text-align: left; padding: 4pt; }}
    td {{ border-bottom: 1px solid #c9d3dd; padding: 3pt 4pt; vertical-align: top; }}
    .ar {{ color: #3c4d5c; text-align: right; }}
    .box {{ font-size: 12pt; text-align: center; }}
    </style></head><body>
    <h1>Month-end close checklist for SAP S/4HANA Finance</h1>
    <p class="lead">قائمة مراجعة إقفال نهاية الشهر &middot; amralaa.site &middot; Free resource. Adapt steps, T-codes and owners to your company.</p>
    <table><thead><tr><th>#</th><th>Day</th><th>Area</th><th>Task / المهمة</th><th>T-code</th><th>Check</th><th>Done</th></tr></thead>
    <tbody>{rows}</tbody></table>
    <p class="lead" style="margin-top:8pt">Prepared by: ____________ &nbsp; Reviewed by: ____________ &nbsp; Month: ____________</p>
    </body></html>"""
    with tempfile.TemporaryDirectory() as tmp:
        src = Path(tmp) / "month-end-close-checklist.html"
        src.write_text(doc, encoding="utf-8")
        subprocess.run([soffice, "--headless", "--convert-to", "pdf:writer_web_pdf_Export", "--outdir", tmp, str(src)],
                       check=True, capture_output=True, timeout=180)
        shutil.copy(Path(tmp) / "month-end-close-checklist.pdf", path)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    checklist_xlsx(OUT / "month-end-close-checklist.xlsx")
    calendar_xlsx(OUT / "close-calendar-template.xlsx")
    checklist_pdf(OUT / "month-end-close-checklist.pdf")
    for f in sorted(OUT.iterdir()):
        print(f.name, f.stat().st_size)

import base64
import os
import subprocess
import pymupdf

base = r"C:\Users\Admin\AppData\Local\Temp\opencode\ccms-summary"
html_path = os.path.join(base, "summary.html")
final_html = os.path.join(base, "summary-final.html")
pdf_path = os.path.join(base, "ApexCloud_CCMS_Document_Summary_v1.1.pdf")
edge = r"C:\Users\Admin\AppData\Local\Microsoft\EdgeCore\158.0.4370.61\msedge.exe"

with open(html_path, "r", encoding="utf-8") as f:
    html = f.read()

for token, filename in [("{{ARCH}}", "architecture.png"), ("{{SHOT}}", "staff-detail.png")]:
    with open(os.path.join(base, "assets", filename), "rb") as f:
        data = base64.b64encode(f.read()).decode("ascii")
    html = html.replace(token, "data:image/png;base64," + data)

with open(final_html, "w", encoding="utf-8") as f:
    f.write(html)

if os.path.exists(pdf_path):
    os.remove(pdf_path)

profile = os.path.join(base, "edge-profile")
args = [
    edge,
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--allow-file-access-from-files",
    "--run-all-compositor-stages-before-draw",
    "--virtual-time-budget=3000",
    "--user-data-dir=" + profile,
    "--print-to-pdf=" + pdf_path,
    "file:///" + final_html.replace("\\", "/"),
]
result = subprocess.run(args, capture_output=True, text=True)
print("edge exit", result.returncode)
if result.stderr.strip():
    print(result.stderr.strip()[:800])

if not os.path.exists(pdf_path):
    raise SystemExit("PDF was not written")

doc = pymupdf.open(pdf_path)
print("pages", doc.page_count)
doc.set_metadata({
    "title": "ApexCloud CCMS - Document Summary v1.1",
    "author": "Project 67",
    "subject": "Summary of the BRD, SDD, UAT and Support Document",
    "creator": "ApexCloud Solutions Inc.",
})
doc.save(pdf_path + ".tmp", garbage=3, deflate=True)
doc.close()
os.replace(pdf_path + ".tmp", pdf_path)

doc = pymupdf.open(pdf_path)
for i, page in enumerate(doc, start=1):
    page.get_pixmap(dpi=110).save(os.path.join(base, f"pdf-{i:02d}.png"))
print("rendered", doc.page_count)

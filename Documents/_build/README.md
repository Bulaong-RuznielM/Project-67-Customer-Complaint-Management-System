# Document build sources

These are the docx-js sources for the four project documents. You do not need them to read or edit the DOCX files. They exist so the set can be regenerated after a content change.

## Requirements

- Node.js 18 or newer
- The `docx` npm package (`npm install docx` in each folder)
- Microsoft Word for PDF conversion

## Build

```bash
cd brd
npm install docx
node build.js

cd ../docs
npm install docx
node build-sdd.js
node build-uat.js
node build-support.js
```

Each script writes a `.docx` in its own folder.

## Convert to PDF

Use Word COM. Kill any headless `WINWORD` process first; leftover automation instances block the conversion. Use `SaveAs2` with a string path, not a `PathInfo` object.

```powershell
Get-Process WINWORD -ErrorAction SilentlyContinue | Stop-Process -Force
$word = New-Object -ComObject Word.Application
$word.Visible = $false
$word.DisplayAlerts = 0
$doc = $word.Documents.Open("C:\path\file.docx", $false, $true)
$doc.SaveAs2("C:\path\file.pdf", 17)
$doc.Close($false)
$word.Quit()
```

## Table of contents page numbers

The build reads `toc.json` (BRD), `sdd-toc.json`, `uat-toc.json` and `support-toc.json`. After a content change:

1. Build and convert to PDF.
2. Extract the page number of each top-level heading.
3. Update the matching JSON file.
4. Rebuild and convert again so the printed TOC matches.

To get the page for each heading, open the rebuilt DOCX in Word and read `Range.Information(3)` for every Heading 1 paragraph; that returns the physical page. The heading names and keys are declared in each build script.

## Screenshots

`docs/screenshots/` holds the images used in the SDD and Support documents. Replace a file with the same name to update a figure. Desktop captures are 1440 × 1024; the mobile capture is 393 × 852.

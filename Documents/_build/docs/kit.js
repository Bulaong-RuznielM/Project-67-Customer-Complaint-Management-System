/* ============================================================
   Shared document kit — ApexCloud CCMS
   One visual system for the BRD, SDD, UAT and Support documents.
   ============================================================ */

const fs = require("fs");
const {
  Document, Paragraph, TextRun, HeadingLevel, AlignmentType,
  Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType,
  PageBreak, Header, Footer, PageNumber, TabStopType, VerticalAlign,
  LevelFormat, LeaderType, ImageRun
} = require("docx");

const FONT = "Arial";
const BODY = 21;
const TABLE = 17;
const SMALL = 16;
const H1_SIZE = 28;
const H2_SIZE = 23;
const H3_SIZE = 21;
const TITLE_SIZE = 48;

const NAVY = "274C77";
const INK = "141200";
const MUTED = "5C6B7A";
const BORDER = "D1D9E0";
const LIGHT = "F4F7F9";
const WHITE = "FFFFFF";
const ACCENT = "A3CEF1";

const CONTENT_W = 10080;
const PAGE_W = 12240;
const PAGE_H = 15840;

const line = { style: BorderStyle.SINGLE, size: 4, color: BORDER };
const cellBorders = {
  top: line, bottom: line, left: line, right: line,
  insideHorizontal: line, insideVertical: line
};

function today() {
  return new Date().toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric"
  });
}

function p(text, opts = {}) {
  return new Paragraph({
    spacing: { before: opts.before || 0, after: opts.after == null ? 120 : opts.after, line: 276 },
    alignment: opts.align,
    children: [new TextRun({
      text: String(text),
      size: opts.size || BODY,
      bold: Boolean(opts.bold),
      italics: Boolean(opts.italics),
      color: opts.color || INK
    })]
  });
}

function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 360, after: 140, line: 300 },
    keepNext: true,
    border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: ACCENT, space: 6 } },
    children: [new TextRun({ text, size: H1_SIZE, bold: true, color: NAVY })]
  });
}

function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 240, after: 80, line: 288 },
    keepNext: true,
    children: [new TextRun({ text, size: H2_SIZE, bold: true, color: NAVY })]
  });
}

function h3(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 180, after: 60, line: 276 },
    keepNext: true,
    children: [new TextRun({ text, size: H3_SIZE, bold: true, color: INK })]
  });
}

function bullet(text) {
  return new Paragraph({
    bullet: { level: 0 },
    spacing: { after: 60, line: 264 },
    children: [new TextRun({ text: String(text), size: BODY })]
  });
}

function numbered(text, reference) {
  return new Paragraph({
    numbering: { reference, level: 0 },
    spacing: { after: 60, line: 264 },
    children: [new TextRun({ text: String(text), size: BODY })]
  });
}

function pageBreak() {
  return new Paragraph({ children: [new PageBreak()] });
}

function makeCell(value, width, opts = {}) {
  const isHeader = Boolean(opts.header);
  const cellOptions = {
    width: { size: width, type: WidthType.DXA },
    margins: { top: 70, bottom: 70, left: 100, right: 100 },
    verticalAlign: VerticalAlign.TOP,
    children: [new Paragraph({
      alignment: opts.align,
      spacing: { after: 0, line: 240 },
      children: [new TextRun({
        text: String(value == null ? "" : value),
        size: opts.size || TABLE,
        bold: isHeader || Boolean(opts.bold),
        color: isHeader ? WHITE : INK
      })]
    })]
  };

  if (isHeader) {
    cellOptions.shading = { type: ShadingType.CLEAR, fill: NAVY };
  } else if (opts.shade) {
    cellOptions.shading = { type: ShadingType.CLEAR, fill: LIGHT };
  }

  return new TableCell(cellOptions);
}

function table(headers, rows, widths, opts = {}) {
  const headerRow = new TableRow({
    tableHeader: true,
    cantSplit: true,
    children: headers.map((h, i) => makeCell(h, widths[i], { header: true }))
  });

  const body = rows.map((row, r) => new TableRow({
    cantSplit: true,
    children: row.map((value, i) => makeCell(
      value,
      widths[i],
      { shade: r % 2 === 1, align: opts.align ? opts.align[i] : undefined, size: opts.size }
    ))
  }));

  return new Table({
    width: { size: widths.reduce((a, b) => a + b, 0), type: WidthType.DXA },
    columnWidths: widths,
    rows: [headerRow, ...body],
    borders: cellBorders
  });
}

function kvTable(rows, widths) {
  const w = widths || [2600, 7480];
  return new Table({
    width: { size: w[0] + w[1], type: WidthType.DXA },
    columnWidths: w,
    borders: cellBorders,
    rows: rows.map(([key, value]) => new TableRow({
      cantSplit: true,
      children: [
        new TableCell({
          width: { size: w[0], type: WidthType.DXA },
          shading: { type: ShadingType.CLEAR, fill: LIGHT },
          margins: { top: 70, bottom: 70, left: 100, right: 100 },
          children: [new Paragraph({
            spacing: { after: 0, line: 240 },
            children: [new TextRun({ text: String(key), size: TABLE, bold: true })]
          })]
        }),
        new TableCell({
          width: { size: w[1], type: WidthType.DXA },
          margins: { top: 70, bottom: 70, left: 100, right: 100 },
          children: [new Paragraph({
            spacing: { after: 0, line: 240 },
            children: [new TextRun({ text: String(value), size: TABLE })]
          })]
        })
      ]
    }))
  });
}

function figure(imagePath, widthPx, heightPx, caption) {
  return [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 120, after: 60 },
      keepNext: true,
      children: [new ImageRun({
        type: "png",
        data: fs.readFileSync(imagePath),
        transformation: { width: widthPx, height: heightPx }
      })]
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 180 },
      keepLines: true,
      children: [new TextRun({ text: caption, size: SMALL, color: MUTED, italics: true })]
    })
  ];
}

function cover(options) {
  const metaRows = options.meta || [];
  const children = [
    new Paragraph({
      spacing: { before: 2200, after: 0 },
      children: [new TextRun({ text: options.eyebrow || "PROJECT 67", size: 20, bold: true, color: NAVY, characterSpacing: 80 })]
    }),
    ...options.titleLines.map((lineText, index) => new Paragraph({
      spacing: {
        before: index === 0 ? 160 : 0,
        after: index === options.titleLines.length - 1 ? 160 : 0,
        line: 288
      },
      children: [new TextRun({ text: lineText, size: TITLE_SIZE, bold: true, color: INK })]
    })),
    new Paragraph({
      border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: ACCENT, space: 8 } },
      children: []
    }),
    new Paragraph({
      spacing: { before: 260, after: 0 },
      children: [new TextRun({ text: options.subtitle, size: 30, bold: true, color: NAVY })]
    }),
    new Paragraph({
      spacing: { before: 100, after: 0 },
      children: [new TextRun({ text: options.versionLine, size: 19, color: MUTED })]
    }),
    new Paragraph({ spacing: { before: 900, after: 0 }, children: [] })
  ];

  if (metaRows.length) children.push(kvTable(metaRows, [2200, 7880]));
  children.push(pageBreak());
  return children;
}

function tocEntries(entries, pages) {
  return entries.map(([num, title]) => {
    const key = num || "refs";
    const page = pages[key] || "—";
    return new Paragraph({
      tabStops: [{ type: TabStopType.RIGHT, position: CONTENT_W, leader: LeaderType.DOT }],
      spacing: { after: 90, line: 264 },
      children: [new TextRun({
        text: (num ? num + "   " : "") + title + "\t" + page,
        size: BODY
      })]
    });
  });
}

function contentsTitle() {
  return new Paragraph({
    spacing: { after: 240 },
    children: [new TextRun({ text: "Contents", size: 32, bold: true, color: NAVY })]
  });
}

function documentOptions(options) {
  const numberings = (options.numberings || []).map((ref) => ({
    reference: ref,
    levels: [{
      level: 0,
      format: LevelFormat.DECIMAL,
      text: "%1.",
      alignment: AlignmentType.START,
      style: { paragraph: { indent: { left: 420, hanging: 420 } } }
    }]
  }));

  return new Document({
    creator: options.creator || "Project 67",
    title: options.title,
    description: options.description || "",
    styles: {
      default: {
        document: {
          run: { font: FONT, size: BODY, color: INK },
          paragraph: { spacing: { after: 120, line: 276 } }
        },
        heading1: {
          run: { font: FONT, size: H1_SIZE, bold: true, color: NAVY },
          paragraph: { spacing: { before: 360, after: 140 }, keepNext: true, outlineLevel: 0 }
        },
        heading2: {
          run: { font: FONT, size: H2_SIZE, bold: true, color: NAVY },
          paragraph: { spacing: { before: 240, after: 80 }, keepNext: true, outlineLevel: 1 }
        },
        heading3: {
          run: { font: FONT, size: H3_SIZE, bold: true, color: INK },
          paragraph: { spacing: { before: 180, after: 60 }, keepNext: true, outlineLevel: 2 }
        }
      }
    },
    numbering: { config: numberings },
    sections: [{
      properties: {
        titlePage: true,
        page: {
          size: { width: PAGE_W, height: PAGE_H },
          margin: { top: 1080, right: 1080, bottom: 1080, left: 1080, header: 720, footer: 720 }
        }
      },
      headers: {
        first: new Header({ children: [new Paragraph({ children: [] })] }),
        default: new Header({
          children: [new Paragraph({
            alignment: AlignmentType.RIGHT,
            border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: BORDER, space: 4 } },
            children: [new TextRun({
              text: options.headerText,
              size: SMALL,
              color: MUTED
            })]
          })]
        })
      },
      footers: {
        first: new Footer({ children: [new Paragraph({ children: [] })] }),
        default: new Footer({
          children: [new Paragraph({
            tabStops: [{ type: TabStopType.RIGHT, position: CONTENT_W }],
            children: [
              new TextRun({ text: "Project 67  ·  " + (options.footerLabel || ""), size: SMALL, color: MUTED }),
              new TextRun({ text: "\tPage ", size: SMALL, color: MUTED }),
              new TextRun({ children: [PageNumber.CURRENT], size: SMALL, color: MUTED }),
              new TextRun({ text: " of ", size: SMALL, color: MUTED }),
              new TextRun({ children: [PageNumber.TOTAL_PAGES], size: SMALL, color: MUTED })
            ]
          })]
        })
      },
      children: options.children
    }]
  });
}

module.exports = {
  today, p, h1, h2, h3, bullet, numbered, pageBreak,
  table, kvTable, figure, cover, tocEntries, contentsTitle,
  documentOptions,
  CONTENT_W, PAGE_W, PAGE_H,
  NAVY, INK, MUTED, BORDER, LIGHT, WHITE, ACCENT,
  FONT, BODY, TABLE, SMALL
};

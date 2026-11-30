"""
PDF builder for the UDYAMITA 2K26 proposal.

Reproduces the official format layout (header, part headings, question blocks,
tables) on A4-ish 612x792 pages with Helvetica, and flows long answers onto
continuation pages carrying the official running header.
"""

import textwrap

from pypdf import PdfWriter
from pypdf.generic import (
    ArrayObject,
    DecodedStreamObject,
    DictionaryObject,
    NameObject,
    NumberObject,
)

PAGE_W, PAGE_H = 612, 792
LEFT = 54.0
RIGHT = 612 - 54
TOP = 734.0
BOTTOM = 52.0
HEADER_TEXT = "UDHYAMITA 2K26 | Student Business Proposal | TMIMT, TMU Moradabad"

WIDTHS = {
    " ": 278, "!": 278, '"': 355, "#": 556, "$": 556, "%": 889, "&": 667, "'": 191,
    "(": 333, ")": 333, "*": 389, "+": 584, ",": 278, "-": 333, ".": 278, "/": 278,
    "0": 556, "1": 556, "2": 556, "3": 556, "4": 556, "5": 556, "6": 556, "7": 556,
    "8": 556, "9": 556, ":": 278, ";": 278, "<": 584, "=": 584, ">": 584, "?": 556,
    "@": 1015, "A": 667, "B": 667, "C": 722, "D": 722, "E": 667, "F": 611, "G": 778,
    "H": 722, "I": 278, "J": 500, "K": 667, "L": 556, "M": 833, "N": 722, "O": 778,
    "P": 667, "Q": 778, "R": 722, "S": 667, "T": 611, "U": 722, "V": 667, "W": 944,
    "X": 667, "Y": 667, "Z": 611, "[": 278, "\\": 278, "]": 278, "^": 469, "_": 556,
    "`": 333, "a": 556, "b": 556, "c": 500, "d": 556, "e": 556, "f": 278, "g": 556,
    "h": 556, "i": 222, "j": 222, "k": 500, "l": 222, "m": 833, "n": 556, "o": 556,
    "p": 556, "q": 556, "r": 333, "s": 500, "t": 278, "u": 556, "v": 500, "w": 722,
    "x": 500, "y": 500, "z": 500, "{": 334, "|": 260, "}": 334, "~": 584,
}

UNICODE_MAP = {
    "\u20b9": "Rs. ", "\u2013": "-", "\u2014": "-", "\u2011": "-", "\u2018": "'",
    "\u2019": "'", "\u201c": '"', "\u201d": '"', "\u2026": "...", "\u2022": "-",
    "\u2610": "[ ]", "\u2611": "[x]", "\u00e9": "e", "\u00e8": "e", "\u00ea": "e",
    "\u00eb": "e", "\u00e0": "a", "\u00e2": "a", "\u00e4": "a", "\u00ee": "i",
    "\u00ef": "i", "\u00f4": "o", "\u00f6": "o", "\u00fb": "u", "\u00fc": "u",
    "\u00e7": "c", "\u00c9": "E", "\u00d7": "x", "\u2248": "approx. ", "\u2192": "->",
}


def clean(text):
    out = []
    for ch in text:
        if ch in UNICODE_MAP:
            out.append(UNICODE_MAP[ch])
        elif ord(ch) < 128:
            out.append(ch)
        else:
            out.append("?")
    return "".join(out)


def text_width(text, size, bold=False):
    total = sum(WIDTHS.get(ch, 556) for ch in text)
    width = total / 1000.0 * size
    return width * (1.045 if bold else 1.0)


def wrap(text, size, max_w, bold=False):
    words = text.split()
    lines, current = [], ""
    for word in words:
        trial = word if not current else current + " " + word
        if text_width(trial, size, bold) <= max_w:
            current = trial
        else:
            if current:
                lines.append(current)
            while text_width(word, size, bold) > max_w:
                cut = len(word)
                while cut > 1 and text_width(word[:cut], size, bold) > max_w:
                    cut -= 1
                lines.append(word[:cut])
                word = word[cut:]
            current = word
    if current:
        lines.append(current)
    return lines


def esc(text):
    return text.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")


class Doc:
    def __init__(self, out_path):
        self.out = out_path
        self.pages = []
        self.ops = []
        self.y = TOP
        self.keep = 0.0
        self.new_page()

    # ----- page plumbing -----
    def new_page(self, header=True):
        if self.ops:
            self.pages.append(self.ops)
        self.ops = []
        self.y = TOP
        self.keep = 0.0
        if header:
            self._text(LEFT, 37.5, HEADER_TEXT, 8.0)
            self._rule(LEFT, 44.5, RIGHT, 0.4, 0.35)

    def _text(self, x, y, text, size=10.5, bold=False, italic=False, gray=None):
        font = "F2" if bold else ("F3" if italic else "F1")
        if gray is not None:
            self.ops.append(f"{gray} g")
        self.ops.append(
            f"BT /{font} {size} Tf {x:.1f} {y:.1f} Td ({esc(clean(text))}) Tj ET"
        )
        if gray is not None:
            self.ops.append("0 g")

    def _rule(self, x1, y, x2, weight=0.7, gray=0.55):
        self.ops.append(f"{gray} G {weight} w {x1:.1f} {y:.1f} m {x2:.1f} {y:.1f} l S 0 G")

    def _box(self, x, y, w, h, gray=0.75, fill=None):
        if fill is not None:
            self.ops.append(f"{fill} g {x:.1f} {y:.1f} {w:.1f} {h:.1f} re f 0 g")
        self.ops.append(f"{gray} G 0.6 w {x:.1f} {y:.1f} {w:.1f} {h:.1f} re S 0 G")

    def force_need(self, h):
        """Page break when less than h remains, ignoring any reserved keep."""
        if self.y - h < BOTTOM:
            self.new_page()
        self.keep = 0.0

    def need(self, h):
        if self.y - h - self.keep < BOTTOM:
            self.new_page()
        self.keep = 0.0

    def space(self, h=6):
        self.y -= h

    # ----- content blocks -----
    def title(self, text, size=11.0):
        self.need(size + 12 + 120)
        self.y -= size + 4
        self._text(LEFT, self.y, text, size, bold=True)
        self.y -= 4
        self.keep = 96

    def subtitle(self, text, size=10.5):
        self.need(size + 8 + 56)
        self.y -= size + 2
        self._text(LEFT, self.y, text, size, bold=True, gray=0.25)
        self.y -= 3
        self.keep = 56

    def para(self, text, size=10.2, gap=3.4, indent=0.0, italic=False, bold=False):
        lines = []
        for chunk in text.split("\n"):
            lines.extend(wrap(chunk, size, RIGHT - LEFT - indent, bold) if chunk.strip() else [""])
        lead = size + 2.9
        self.need(lead * len(lines))
        for line in lines:
            self.need(lead)
            self.y -= lead
            if line:
                self._text(LEFT + indent, self.y, line, size, bold=bold, italic=italic)
        self.y -= gap

    def bullet(self, text, size=10.2, marker="-", indent=0.0, hang=13.0):
        lines = wrap(text, size, RIGHT - LEFT - indent - hang)
        lead = size + 2.9
        self.need(lead * len(lines))
        for i, line in enumerate(lines):
            self.need(lead)
            self.y -= lead
            if i == 0:
                self._text(LEFT + indent, self.y, marker, size)
            self._text(LEFT + indent + hang, self.y, line, size)
        self.y -= 1.5

    def label(self, text, size=10.5):
        self.need(size + 10 + 46)
        self.y -= size + 3
        self._text(LEFT, self.y, text, size, bold=True)
        self.y -= 1
        self.keep = 46

    def field(self, label, value, size=10.5):
        self.need(size + 24)
        self.y -= size + 5
        self._text(LEFT, self.y, label, size, bold=True)
        x = LEFT + text_width(label, size, True) + 8
        if text_width(value, size) <= RIGHT - x - 4:
            self._text(x, self.y, value, size)
            end = min(RIGHT, x + text_width(value, size) + 46)
            self._rule(x - 2, self.y - 3.2, end, 0.5, 0.75)
            self.y -= 4
        else:
            self._rule(x - 2, self.y - 3.2, RIGHT, 0.5, 0.75)
            self.y -= size + 3
            self._text(x, self.y, value, size)
            self._rule(x - 2, self.y - 3.2, RIGHT, 0.5, 0.75)
            self.y -= 4
        self.keep = 84

    def checkbox_line(self, text, size=10.5, box=True):
        self.need(size + 8)
        self.y -= size + 4
        if box:
            self._text(LEFT, self.y, "[  ]", size, bold=True)
            self._text(LEFT + 26, self.y, text, size)
        else:
            self._text(LEFT, self.y, text, size)

    def table(self, cols, rows, size=9.4, header=True, keep_all=False):
        x = LEFT
        positions = []
        for _, w in cols:
            positions.append((x, w))
            x += w
        total_w = sum(w for _, w in cols)

        def row_height(cells, bold=False):
            lines = max(len(wrap(c, size, w - 8, bold)) for c, (_, w) in zip(cells, positions))
            return max(16.0, lines * (size + 3.4) + 7)

        if keep_all:
            total = row_height([c[0] for c in cols], True) if header else 0
            total += sum(row_height(r) for r in rows) + 10
            self.force_need(total)

        if header:
            h = row_height([c[0] for c in cols], True)
            self.need(h + 30)
            self.y -= h
            self._box(LEFT, self.y, total_w, h, 0.45, fill=0.92)
            for (label, _), (px, pw) in zip(cols, positions):
                self._text(px + 4, self.y + 5.5, label, size, bold=True)

        for r_index, row in enumerate(rows):
            h = row_height(row)
            self.need(h + 6)
            if self.y - h < BOTTOM:
                self.new_page()
                if header:
                    hh = row_height([c[0] for c in cols], True)
                    self.y -= hh
                    self._box(LEFT, self.y, total_w, hh, 0.45, fill=0.92)
                    for (label, _), (px, pw) in zip(cols, positions):
                        self._text(px + 4, self.y + 5.5, label, size, bold=True)
                    h = row_height(row)
            self.y -= h
            self._box(LEFT, self.y, total_w, h, 0.72)
            for cell, (px, pw) in zip(row, positions):
                lines = wrap(cell, size, pw - 8, r_index == 0)
                for li, line in enumerate(lines):
                    self._text(px + 4, self.y + h - 11 - li * (size + 3.4), line, size)
            for px, pw in positions[:-1]:
                self.ops.append(
                    f"0.72 G 0.6 w {px + pw:.1f} {self.y:.1f} m {px + pw:.1f} {self.y + h:.1f} l S 0 G"
                )
        self.y -= 8

    def save(self):
        if self.ops:
            self.pages.append(self.ops)
        writer = PdfWriter()
        fonts = DictionaryObject()
        for name, fontname in {
            "/F1": "/Helvetica",
            "/F2": "/Helvetica-Bold",
            "/F3": "/Helvetica-Oblique",
        }.items():
            fonts[NameObject(name)] = DictionaryObject(
                {
                    NameObject("/Type"): NameObject("/Font"),
                    NameObject("/Subtype"): NameObject("/Type1"),
                    NameObject("/BaseFont"): NameObject(fontname),
                    NameObject("/Encoding"): NameObject("/WinAnsiEncoding"),
                }
            )
        resources = DictionaryObject()
        resources[NameObject("/Font")] = fonts

        for ops in self.pages:
            page = writer.add_blank_page(width=PAGE_W, height=PAGE_H)
            page[NameObject("/Resources")] = resources
            stream = DecodedStreamObject()
            stream.set_data("\n".join(ops).encode("latin-1", "replace"))
            page[NameObject("/Contents")] = writer._add_object(stream)

        writer.add_metadata(
            {
                "/Title": "UDHYAMITA 2K26 Business Proposal - Studio Ayena - Team Mirror Mavericks",
                "/Author": "Team Mirror Mavericks, TMIMT, TMU Moradabad",
                "/Subject": "Student business proposal, UDYAMITA 2K26",
            }
        )
        with open(self.out, "wb") as handle:
            writer.write(handle)
        print("WROTE", self.out, "pages:", len(self.pages))

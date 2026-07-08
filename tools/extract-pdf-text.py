from __future__ import annotations

import argparse
import hashlib
import re
from pathlib import Path

import pdfplumber


def output_name(pdf_path: Path) -> str:
    digest = hashlib.sha1(str(pdf_path).encode("utf-8")).hexdigest()[:10]
    stem = re.sub(r"[^A-Za-z0-9._-]+", "-", pdf_path.stem).strip("-._")
    if not stem:
        stem = "source"
    return f"{digest}-{stem}.txt"


def extract_pdf(pdf_path: Path, output_dir: Path) -> Path:
    output_dir.mkdir(parents=True, exist_ok=True)
    output_path = output_dir / output_name(pdf_path)

    chunks: list[str] = []
    with pdfplumber.open(pdf_path) as pdf:
        chunks.append(f"# Source: {pdf_path}\n")
        chunks.append(f"# Pages: {len(pdf.pages)}\n\n")
        for index, page in enumerate(pdf.pages, start=1):
            text = page.extract_text(x_tolerance=1, y_tolerance=3) or ""
            chunks.append(f"\n\n--- Page {index} ---\n")
            chunks.append(text.strip())

    output_path.write_text("\n".join(chunks), encoding="utf-8")
    return output_path


def main() -> None:
    parser = argparse.ArgumentParser(description="Extract text from PDFs into UTF-8 text files.")
    parser.add_argument("pdfs", nargs="+", type=Path)
    parser.add_argument("--out", type=Path, default=Path("tmp/source-extracts"))
    args = parser.parse_args()

    for pdf_path in args.pdfs:
        output_path = extract_pdf(pdf_path, args.out)
        print(output_path)


if __name__ == "__main__":
    main()

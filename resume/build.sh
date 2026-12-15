#!/bin/sh
# Gera PDF e .docx a partir dos Markdown. Requer pandoc e Google Chrome.
set -e
cd "$(dirname "$0")"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
for l in en pt-br; do
  pandoc "resume.$l.md" -f markdown-auto_identifiers -s --embed-resources --css resume.css -o "$tmp/$l.html"
  "$CHROME" --headless --disable-gpu --no-pdf-header-footer --print-to-pdf="$PWD/resume.$l.pdf" "file://$tmp/$l.html" 2>/dev/null
  pandoc "resume.$l.md" -o "resume.$l.docx"
done
# Cópias publicadas no site (link em "At a glance" do About)
cp resume.en.pdf ../public/beroni-magalhaes-resume.pdf
cp resume.pt-br.pdf ../public/beroni-magalhaes-curriculo.pdf

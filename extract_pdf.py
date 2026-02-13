import sys

try:
    import PyPDF2
    def extract_text(pdf_path):
        with open(pdf_path, 'rb') as f:
            reader = PyPDF2.PdfReader(f)
            text = ""
            for page in reader.pages:
                text += page.extract_text() + "\n"
            return text
except ImportError:
    try:
        import pdfplumber
        def extract_text(pdf_path):
            with pdfplumber.open(pdf_path) as pdf:
                text = ""
                for page in pdf.pages:
                    text += page.extract_text() + "\n"
                return text
    except ImportError:
        print("ERROR: Neither PyPDF2 nor pdfplumber is installed.")
        sys.exit(1)

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: python extract_pdf.py <pdf_path> <output_path>")
        sys.exit(1)
    text = extract_text(sys.argv[1])
    with open(sys.argv[2], 'w', encoding='utf-8') as f:
        f.write(text)
    print(f"Extracted text to {sys.argv[2]}")

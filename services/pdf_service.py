import pdfplumber

def extract_text_from_pdf(pdf_path):
    """
    Extracts plain text from a PDF file using pdfplumber.
    """
    text = ""
    try:
        with pdfplumber.open(pdf_path) as pdf:
            for page in pdf.pages:
                page_text = page.extract_text()
                if page_text:
                    text += page_text + "\n"
    except Exception as e:
        raise RuntimeError(f"Error extracting text from PDF: {str(e)}")
    return text.strip()

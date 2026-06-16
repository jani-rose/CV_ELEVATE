import os

PROMPTS_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'prompts')

def load_prompt(filename):
    """
    Loads a prompt template from the prompts/ directory.
    """
    filepath = os.path.join(PROMPTS_DIR, filename)
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            return f.read()
    except Exception as e:
        raise FileNotFoundError(f"Failed to load prompt template {filename} from {PROMPTS_DIR}: {str(e)}")

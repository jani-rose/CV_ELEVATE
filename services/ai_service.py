import os
import json
import logging
from groq import Groq

logger = logging.getLogger("cv_elevate")

class AIService:
    def __init__(self):
        self.api_key = os.environ.get("GROQ_API_KEY")
        self.client = None
        if self.api_key:
            self.client = Groq(api_key=self.api_key)
        else:
            logger.warning("GROQ_API_KEY environment variable is not configured.")

    def run_analysis(self, system_prompt, user_prompt, model="llama-3.3-70b-versatile"):
        """
        Executes a chat completion call on Groq and parses the JSON response.
        """
        if not self.client:
            raise RuntimeError("Groq API key is not configured on the server. Please check your .env file.")

        logger.info(f"Invoking Groq API using model {model}...")
        try:
            response = self.client.chat.completions.create(
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt}
                ],
                model=model,
                response_format={"type": "json_object"}
            )
            
            raw_content = response.choices[0].message.content.strip()
            logger.info("Groq API call succeeded. Parsing response...")
            
            return self._parse_json(raw_content)
        except Exception as e:
            logger.error(f"Error during Groq API call or parsing: {str(e)}")
            raise e

    def _parse_json(self, raw_content):
        # Try direct parsing
        try:
            return json.loads(raw_content)
        except Exception as json_err:
            logger.warning(f"Direct JSON parsing failed: {json_err}. Attempting cleanup...")
            # Cleanup markdown wrapper if present
            if raw_content.startswith("```"):
                lines = raw_content.splitlines()
                # remove first and last line
                cleaned_content = "\n".join(lines[1:-1]) if lines[-1].startswith("```") else "\n".join(lines[1:])
                try:
                    return json.loads(cleaned_content)
                except Exception as clean_err:
                    logger.error(f"Cleanup JSON parsing failed: {clean_err}")
                    raise clean_err
            else:
                raise json_err

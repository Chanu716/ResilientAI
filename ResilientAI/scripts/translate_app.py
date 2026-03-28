import os
import json
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()
genai.configure(api_key=os.environ["GEMINI_API_KEY"])

def convert_app_to_hi():
    app_path = "d:/RAI/ResilientAI/ResilientAI/dashboard/app.py"
    out_path = "d:/RAI/ResilientAI/ResilientAI/engines/locales/hi.json"
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    
    with open(app_path, "r", encoding="utf-8") as f:
        code = f.read()

    prompt = f"""
    Here is a Streamlit dashboard python file. 
    Extract ALL English user-facing UI strings (titles, subheaders, markdown, buttons, captions, metrics labels, selectbox options that are natural language like "kirana", "restaurant", "pharma" etc) and translate them to Hindi.
    Keep any emojis exactly as they are. If there are strings with f-string variables like `{{val}}`, keep the variable brackets `{{val}}` intact.
    DO NOT translate dictionary keys or code logic variables. Only strictly the text displayed to the user string literals.
    For words like "kirana" (business type), translate them naturally to "किराना" etc.
    "LPG" -> "एलपीजी", "Diesel" -> "डीज़ल".
    Provide the output STRICTLY as a raw, flat JSON dictionary containing ONLY the mapping: {{"English text": "Hindi text"}}. No markdown block formatting around the JSON.
    Code:
    ```python
    {code}
    ```
    """

    model = genai.GenerativeModel("gemini-1.5-flash") 
    print("Asking Gemini 1.5 Pro to extract and translate...")
    try:
        resp = model.generate_content(prompt)
        text = resp.text.strip()
        if text.startswith("```json"):
            text = text[7:-3]
        elif text.startswith("```"):
            text = text[3:-3]
        
        data = json.loads(text.strip())
        
        with open(out_path, "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
        print(f"✅ Extracted and translated {len(data)} strings to {out_path}!")

    except Exception as e:
        print(f"Error: {e}")
        # print(resp.text)

if __name__ == "__main__":
    convert_app_to_hi()

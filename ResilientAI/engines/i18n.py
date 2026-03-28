import streamlit as st
import json
from pathlib import Path

_TRANSLATIONS = {}
_loaded = False

def get_hi(text: str) -> str:
    global _loaded, _TRANSLATIONS
    if not _loaded:
        try:
            locale_path = Path(__file__).parent / "locales" / "hi.json"
            if locale_path.exists():
                with open(locale_path, "r", encoding="utf-8") as f:
                    _TRANSLATIONS = json.load(f)
        except Exception as e:
            _TRANSLATIONS = {}
        _loaded = True
    
    # Try exact match first
    if text in _TRANSLATIONS:
        return _TRANSLATIONS[text]
    
    # If not exact match, try stripping whitespace
    text_stripped = str(text).strip()
    return _TRANSLATIONS.get(text_stripped, text)

def t(text: str) -> str:
    if not isinstance(text, str):
        return text
    
    # Check session state for language
    lang = st.session_state.get("lang", "en")
    if lang == "hi":
        return get_hi(text)
    
    return text

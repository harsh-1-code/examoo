"""Examoo on Streamlit.

Runs the static Examoo page (index.html + style.css + data.js + app.js)
inside a Streamlit app. Run locally with:  streamlit run app.py
"""
from pathlib import Path

import streamlit as st
import streamlit.components.v1 as components

BASE = Path(__file__).parent


def read(name: str) -> str:
    return (BASE / name).read_text(encoding="utf-8")


def build_page() -> str:
    html = read("index.html")
    # Inline the stylesheet and scripts so the whole page is one document.
    html = html.replace(
        '<link rel="stylesheet" href="style.css" />',
        f"<style>\n{read('style.css')}\n</style>",
    )
    html = html.replace(
        '<script src="data.js"></script>',
        f"<script>\n{read('data.js')}\n</script>",
    )
    html = html.replace(
        '<script src="app.js"></script>',
        f"<script>\n{read('app.js')}\n</script>",
    )
    return html


st.set_page_config(page_title="Examoo", page_icon="🎓", layout="wide")

# Hide Streamlit's default chrome so the page looks like the site itself.
st.markdown(
    """
    <style>
      #MainMenu, header, footer { visibility: hidden; }
      .block-container { padding: 0 !important; max-width: 100% !important; }
    </style>
    """,
    unsafe_allow_html=True,
)

components.html(build_page(), height=2600, scrolling=True)

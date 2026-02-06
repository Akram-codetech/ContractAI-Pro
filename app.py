import streamlit as st
import os

# ── Page config ──────────────────────────────────────────────
st.set_page_config(
    page_title="Contract Risk Analyzer Pro",
    page_icon="🔍",
    layout="wide",
    initial_sidebar_state="collapsed",
)

# ── Hide ALL Streamlit chrome so only our site shows ─────────
st.markdown(
    """
    <style>
        /* Hide header, footer, hamburger, sidebar button */
        #MainMenu {visibility: hidden !important;}
        header {visibility: hidden !important; height: 0 !important;}
        footer {visibility: hidden !important; height: 0 !important;}
        [data-testid="stToolbar"] {display: none !important;}
        [data-testid="stDecoration"] {display: none !important;}
        [data-testid="collapsedControl"] {display: none !important;}
        [data-testid="stSidebar"] {display: none !important;}
        [data-testid="stHeader"] {display: none !important;}

        /* Remove all padding around the app */
        .stApp {
            margin: 0 !important;
            padding: 0 !important;
        }
        .stApp > div:first-child {
            padding: 0 !important;
        }
        .block-container {
            padding: 0 !important;
            max-width: 100% !important;
        }
        div[data-testid="stVerticalBlock"] {
            gap: 0 !important;
            padding: 0 !important;
        }
        .element-container {
            margin: 0 !important;
            padding: 0 !important;
        }

        /* Make the iframe fill the viewport */
        iframe {
            border: none !important;
            width: 100vw !important;
            position: fixed !important;
            top: 0 !important;
            left: 0 !important;
            z-index: 9999 !important;
        }
    </style>
    """,
    unsafe_allow_html=True,
)

# ── Resolve file paths relative to this script ──────────────
BASE = os.path.dirname(os.path.abspath(__file__))

def read(name):
    with open(os.path.join(BASE, name), "r", encoding="utf-8") as f:
        return f.read()

html_source = read("index.html")
css_source  = read("style.css")
js_source   = read("script.js")

# ── Inline CSS & JS into the HTML ────────────────────────────
full_page = html_source.replace(
    '<link rel="stylesheet" href="style.css" />',
    f"<style>\n{css_source}\n</style>",
).replace(
    '<script src="script.js"></script>',
    f"<script>\n{js_source}\n</script>",
)

# ── Render ───────────────────────────────────────────────────
st.components.v1.html(full_page, height=6000, scrolling=True)

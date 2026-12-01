import os

js_path = r"C:\Users\pilla\OneDrive\Documents\Default Project\github-site\assets\js\main.js"
with open(js_path, "r", encoding="utf-8") as f:
    content = f.read()

content = content.replace(
    "'nav.github': 'GitHub →',",
    "'nav.github': 'GitHub →',\n      'brand.name': 'Kevin Uy Pilla',"
)

content = content.replace(
    "'nav.github': 'GitHub →',\n      'hero.kicker': 'DeskRoute 作品集 · Pacific Bridge Trading',",
    "'nav.github': 'GitHub →',\n      'brand.name': 'Kevin Uy Pilla (杨松林)',\n      'hero.kicker': 'DeskRoute 作品集 · Pacific Bridge Trading',"
)

content = content.replace(
    "'footer.source': 'Demo data only — no production credentials',\n      'lang.en': 'EN',",
    "'footer.source': 'Demo data only — no production credentials',\n      'footer.name': 'Kevin Uy Pilla',\n      'lang.en': 'EN',"
)

content = content.replace(
    "'footer.source': 'Demo data only — no production credentials',\\n      'lang.en': 'EN',\\n      'lang.zh': '中文',\\n      'lang.switch': '切换语言',",
    "'footer.source': 'Demo data only — no production credentials',\\n      'footer.name': 'Kevin Uy Pilla (杨松林)',\\n      'lang.en': 'EN',\\n      'lang.zh': '中文',\\n      'lang.switch': '切换语言',"
)

with open(js_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Done!")
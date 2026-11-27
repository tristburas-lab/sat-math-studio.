from collections import Counter
import json
import re
import shutil
from pathlib import Path

domains = ["Algebra", "Advanced Math", "Problem-Solving and Data Analysis", "Geometry and Trigonometry"]
skills = [
    dict(one="Linear equations in one variable", functions="Linear functions in one variable",
         two="Linear equations in two variables", systems="Systems of two linear equations",
         inequalities="Linear inequalities in one or two variables"),
    dict(expressions="Equivalent expressions", equations="Nonlinear equations and systems",
         functions="Nonlinear functions"),
    dict(rates="Ratios, rates, proportional relationships, and units", percent="Percentages",
         distribution="One-variable data", models="Two-variable data and models",
         probability="Probability and conditional probability", inference="Inference and margin of error",
         studies="Observational studies and experiments"),
    dict(area="Area and volume", angles="Lines, angles, and triangles",
         trig="Right triangles and trigonometry", circles="Circles"),
]
questions = []
for line in Path("questions.txt").read_text().splitlines():
    if line.startswith("# "):
        domain = line[2:]
        skill_map = skills[domains.index(domain)]
        continue
    skill, prompt, answer, alternatives, explanation, *extra = line.split("|")
    assert all([prompt, answer, explanation])
    ident = len(questions) + 1
    choices = alternatives.split(";") if alternatives else []
    if choices:
        assert len(choices) == 3 and len(set([answer, *choices])) == 4, (ident, choices)
        choices.insert((ident * 31 + ident // 4) % 4, answer)
    question = dict(id=ident, domain=domain, skill=skill_map[skill], prompt=prompt, answer=answer,
                    options=choices, explanation=explanation)
    if extra == ["@lines"]:
        question["figure"] = dict(kind="lines", alt="Coordinate grid with axes x and y. One line runs from (0, 1) to (6, 4). The other runs from (0, 4) to (6, 1).")
    elif extra:
        assert len(extra) == 1
        table = [row.split(",") for row in extra[0].split("~")]
        assert all(len(row) == len(table[0]) for row in table), ident
        question["table"] = table
    if "13-foot ladder" in prompt:
        question["figure"] = dict(kind="triangle", alt="Right triangle diagram. The sloping side is a 13-foot ladder and the horizontal base is 5 feet. The vertical wall forms a right angle with the ground. Figure not drawn to scale.")
    questions.append(question)
assert len(questions) == 100 and len({q["prompt"] for q in questions}) == 100
assert Counter(q["domain"] for q in questions) == dict(zip(domains, [35, 35, 15, 15]))
assert sum(not q["options"] for q in questions) == 25
assert len({(q["domain"], q["skill"]) for q in questions}) == 19

formulas = []
for line in Path("guide.txt").read_text().splitlines():
    if line.startswith("# "):
        domain = line[2:]
        continue
    title, equation, notes, *tags = line.split("|")
    formulas.append(dict(domain=domain, title=title, equation=equation, notes=notes, provided="provided" in tags))
assert sum(f["provided"] for f in formulas) == 7
def embedded(name, data):
    return "const " + name + " = " + json.dumps(data, ensure_ascii=False, indent=2) + ";"
template = Path("page.html").read_text().replace("<!-- RULES -->", Path("rules-content.html").read_text())
data = "\n".join([embedded("domains", domains), embedded("questions", questions), embedded("formulas", formulas)])
Path("data.js").write_text(data + "\n")
dist = Path("dist")
dist.mkdir(exist_ok=True)
pages = {
    "home": ("index.html", "Schoolhouse Sessions"),
    "practice": ("practice.html", "Practice"),
    "formulas": ("formulas.html", "Formulas &amp; Concepts"),
    "rules": ("rules.html", "Rules &amp; Sources"),
}
for section, (filename, title) in pages.items():
    page = re.sub(r'<section id="(home|practice|formulas|rules)" class="view".*?</section>',
                  lambda match: match[0] if match[1] == section else "", template, flags=re.S)
    page = page.replace("<!-- TITLE -->", title + " | SAT Math Studio").replace("<!-- PAGE -->", section)
    page = page.replace(f'data-tab="{section}"', 'aria-current="page"')
    Path(filename).write_text(page.replace("<!-- ZIP LINK -->", ""))
    (dist / filename).write_text(page.replace("<!-- ZIP LINK -->", '<a href="sat-math-studio.zip" download>Download GitHub ZIP</a>'))
for filename in ["style.css", "data.js", "app.js", "sw.js"]:
    shutil.copyfile(filename, dist / filename)
print(f"{len(questions)} questions · {len(formulas)} formula cards · 19 SAT skills · {len(pages)} pages")

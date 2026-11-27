# SAT Math Studio

An independent, orange-and-white SAT Math practice site for Schoolhouse sessions. Its 100 original questions cover all 19 skill categories listed in the College Board Math Question Bank Guide.

| Domain | Questions |
| --- | ---: |
| Algebra | 35 |
| Advanced Math | 35 |
| Problem-Solving and Data Analysis | 15 |
| Geometry and Trigonometry | 15 |

The bank includes 75 multiple-choice and 25 student-produced questions. Every question includes a worked explanation. Use the domain and status filters to pull up unanswered, missed, or bookmarked questions during a session. The formula guide marks entries on the supplied SAT reference sheet. The Rules & Sources page links to College Board and OpenStax.

## Open offline

Extract the ZIP and open `index.html` in a browser. Keep the extracted files together. Home, Practice, Formulas, and Rules & Sources are separate pages and work without an internet connection. External reference links require internet.

Answers, bookmarks, and the last question are stored locally in the current browser. Some browsers restrict storage for a directly opened file. For a consistent browser storage origin, run `python3 -m http.server 8000` in this folder and open http://localhost:8000. Keep the same address and port between sessions. Browser data stays separate between devices, browser profiles, the local file, and any hosted copy. The site sends no answers to a server.

## Publish with GitHub Pages

1. Create a GitHub repository and upload the extracted files to its root.
2. In the repository's **Settings → Pages**, choose **Deploy from a branch**.
3. Choose the default branch and **/ (root)**, then save.

The hosted site caches the study pages after the first successful online visit when the browser permits service workers. The extracted ZIP is ready for offline use immediately.

## Edit the site

Edit `page.html`, `style.css`, `app.js`, `questions.txt`, `guide.txt`, or `rules-content.html`. Run `python3 build.py` to regenerate the four pages, the question data, and the preview files. The generated root `index.html` is the GitHub Pages entry point. The separate `dist/` folder is for private preview.

The practice bank is original and modeled on digital SAT question formats. College Board does not sponsor this resource.

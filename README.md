# MTU Computer Science e-Library

An e-library for the B.Sc. Computer Science program at Mountain Top University. It holds one core textbook for every course from 100 to 400 level, and students can search for the textbook that goes with a course.

**Author:** Alao David Fiyinfoluwa (24010301120)
**Status:** Phase 1 prototype (proposal stage)

## What it does now

- Search by course code (`CSC 202` or `csc202`), course title, textbook title or author.
- Filter by level: 100, 200, 300 or 400.
- Each result shows the course, its textbook and a link to open the textbook.
- Works as a static site: no server, database or build step.

## Project layout

```
index.html          page structure
style.css           styling, light and dark themes
app.js              loads the data and runs the search
data/courses.json   the catalogue: one entry per course
```

## Run it locally

The page loads `data/courses.json` with `fetch`, so open it through a small server instead of double-clicking the file:

```bash
python3 -m http.server
# then open http://localhost:8000
```

## Publish it on GitHub Pages

Push the repository, open **Settings → Pages**, choose the `main` branch and the root folder, and save. The site appears at `https://<your-username>.github.io/<repository-name>/`.

## Editing the catalogue

Every course is one object in `data/courses.json`:

```json
{
  "code": "CSC 202",
  "title": "Data Structures",
  "level": 200,
  "book": {
    "title": "Open Data Structures",
    "authors": "Pat Morin",
    "url": "https://opendatastructures.org/",
    "access": "open"
  }
}
```

**The course list is a draft.** The codes and titles follow a typical Computer Science structure and must be checked against the official MTU curriculum. Replace or add entries to match it, and confirm that each textbook link still opens.

## Copyright

The catalogue links to textbooks that are free to read legally: openly licensed books (for example OpenStax) and books their authors publish free online. It does not copy textbooks into this repository. A textbook that is not free should be added only as a catalogue entry that points to the library or the publisher, or hosted only with the publisher’s permission.

## Roadmap

1. **Phase 1 (this repository):** searchable catalogue of one textbook per course.
2. **Phase 2:** Flask or Node backend with a database, so staff can add and edit courses without touching JSON.
3. **Phase 3:** student login, bookmarks and reading lists per level.
4. **Phase 4:** extra resources per course (lecture notes, past questions) and usage statistics for the department.

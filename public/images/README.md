# Branch — Photo Assets

Place your photo files directly in this folder (`public/images/`) with the exact filenames below.
Once added, they will appear automatically in the About page gallery and Home page founder section.

---

## Required filenames

| Filename | Description |
|---|---|
| `base-baseball-coaching.jpg` | A coach working with young baseball players at The BASE Chicago indoor facility |
| `base-scholars-event.jpg` | Group photo at a scholars/awards event with The BASE Chicago branding |
| `base-campus-visit.jpg` | Group of students in The BASE Chicago hoodies on college campus steps |
| `black-star-certificates.jpg` | Students holding certificates at a Black Star Project 25th anniversary event |
| `brandon-portrait.jpg` | Brandon Williams-Orr portrait photo (used in Home page founder section) |

---

## How to add

1. Copy/move each photo file into this folder: `public/images/`
2. Rename each file to match the exact filename in the table above (lowercase, no spaces)
3. Reload the browser — no restart required, Vite serves `public/` as static assets

The gallery and founder photo will render immediately once files are present.
Placeholder colored boxes are shown until the real files are added.

---

## Notes

- **Format:** JPG or JPEG preferred; PNG also works (rename accordingly)
- **Resolution:** 1200×900px or larger recommended for gallery quality; portrait at least 600×800px
- **File size:** Keep under 2MB each for fast loading
- **Alt text** is already set in the code — do not rename files unless you update `About.tsx` to match

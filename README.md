# Saritha Tammineni — Portfolio

A dark, single-page portfolio for a full stack developer. It has a red accent, a 3D hero scene, scroll animations and a responsive layout for desktop and mobile.

All text, links, projects and certifications live in one data file, so the site can be updated without touching the components.

## Stack

| Part | Tool |
|---|---|
| Framework | React 18 |
| Build tool | Vite 5 |
| Styles | Tailwind CSS 3 |
| Animation | Framer Motion, CSS transitions |
| 3D hero | three.js with React Three Fiber and drei |
| Icons | lucide-react |
| Font | Space Grotesk |

## Run the site

You need Node.js 18 or newer.

```bash
npm install
npm run dev     
```

Other commands:

```bash
npm run build    # make the production files in dist/
npm run preview  # serve the built files locally
```


| Export | Controls |
|---|---|
| `profile` | Name, title, location, email, phone, resume file, profile photo |
| `socials` | GitHub, LinkedIn and email links |
| `navLinks` | Menu items and the section ids they jump to |
| `hero` | Greeting, headline, roles, buttons, marquee words |
| `about` | Paragraphs, stats and traits |
| `education` | Degree list |
| `skillGroups` | Grouped skills |
| `softSkills` | Soft skills, each with a real example and its source |
| `projects` | Project cards, features, stack, images, demo and repo links |
| `experience` | Internship, programmes and learning entries |
| `certifications` | Certificate cards and images |
| `contact` | Contact heading and optional form endpoint |

The section order is set in `src/App.jsx`. The section numbers (01, 02, ...) are written in each component, so update them if you move or add a section.



## Colours and fonts

Colours, fonts and keyframe animations are set in `tailwind.config.js`. The main values:

- Background: `void` `#080808`
- Accent red: `#FF3B30`, soft red `#FF8A80`
- Text greys: the neutral `slate` ramp


## Accessibility

- Skip link to the main content.
- The mobile menu closes with the Escape key and returns focus to the menu button.
- The menu button reports its state with `aria-expanded` and controls the panel with `aria-controls`.

## Project layout

```
public/
  Tammineni_Saritha_Resume.pdf
src/
  App.jsx                 Page order and page chrome
  index.css               Base styles, utility classes, reveal styles
  data/site.js            All site content
  assets/                 Images and certificate scans
  hooks/useReveal.js      Reports when an element scrolls into view
  components/
    Navbar.jsx            Header, mobile menu, scroll progress bar
    Chrome.jsx            Back to top button
    Hero.jsx              Hero text and the 3D panel
    About.jsx  Education.jsx  Skills.jsx  SoftSkills.jsx
    Projects.jsx  Experience.jsx  Certifications.jsx
    Contact.jsx  Footer.jsx
    three/                HeroScene.jsx, Workspace.jsx, textures.js
    ui/                   Reveal, SectionHeading, TiltCard, ImageFrame,
                          Counter, TypingText, CursorGlow
```


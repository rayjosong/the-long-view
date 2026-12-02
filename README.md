# The Long View

The Long View is an interactive atlas of world history designed for seeing how civilizations, ideas, and turning points unfolded alongside one another across time. It brings together parallel regional timelines, interactive chapter diagrams, a historical movement atlas, thematic threads, and 394 historical person profiles across five modules.

Live site: https://the-long-view.pages.dev

## Features

- **Five modules, 106 chapters**: World History (40 chapters), Korea (14 chapters), China (18 chapters), Church History (16 chapters), and North America (18 chapters).
- **Parallel timelines**: Horizontal and vertical swimlane chronologies with both compressed Deep Time and Chapter Pace scales, era zoom presets, theme filters, and simultaneous "Meanwhile" context.
- **Interactive chapter diagrams**: Step-by-step mechanism diagrams for each chapter paired with narrative summaries, key questions, focused reading mode, and shareable direct chapter links.
- **Historical movement atlas**: A coastline world map built with D3 and TopoJSON that traces empires, migrations, cities, and trade routes across historical epochs.
- **Connected breakthrough threads**: Interactive concept graphs linking long-arc ideas across chapters, including the cross-module Church in East Asia thread.
- **394 person profiles**: First-appearance portrait strips on every chapter, tappable names inside chapter text, a searchable portrait directory, and historical portraits sourced from Wikimedia Commons.
- **Reading journal**: Chapter exploration progress and personal margin notes saved locally in `localStorage`.

## Screenshots

### Parallel Timeline

![The Long View parallel timeline](public/screenshots/timeline.png)

### Chapter View and Interactive Diagram

![Chapter 12 interactive diagram](public/screenshots/chapter.png)

### Historical Movement Atlas

![Historical World Atlas](public/screenshots/atlas.png)

### Person Profile

![Alexander the Great person profile](public/screenshots/person.png)

## Tech

- React 19
- Vite
- Tailwind CSS
- D3 (`d3-geo`, `topojson-client`, `world-atlas`)
- TypeScript
- Static client-side application with no backend required

## Run locally

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

## Content and sources

- **World History**: Structured after E. H. Gombrich's *A Little History of the World*, translated by Caroline Mustill. All chapter summaries, diagram notes, and annotations are original paraphrases, not the book text.
- **Korea**: Original 14-chapter module structured along Michael J. Seth, *A History of Korea: From Antiquity to the Present*.
- **China**: Original 18-chapter module structured along John Keay, *China: A History*, and Jonathan Spence, *The Search for Modern China*.
- **Church History**: Original 16-chapter module structured along Bruce Shelley, Justo González, and Diarmaid MacCulloch, plus the 10-stop Church in East Asia thread.
- **North America**: Original 18-chapter module structured along Alan Taylor, *American Colonies*, and Jill Lepore, *These Truths*, covering Indigenous nations, Mexico, the United States, Canada, and the Caribbean.
- **Portraits**: Historical portraits in the People directory and chapter cards are loaded directly from Wikimedia Commons. Figures with no surviving historical likeness are rendered with archival monogram tiles.

Full per-module spine credits are maintained in `src/data/modules.ts`.

## License

MIT License. Copyright (c) 2026 Raymond Ong. See [LICENSE](LICENSE) for details.

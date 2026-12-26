# Portfolio photograph

Home, About and Contact use one original photograph of Aashish outside Exhibition Hall H2. There is no generated portrait or stock-photo fallback.

To publish the photo, add the original file as `src/assets/aashish-h2.jpg` and run `npm run build`. PNG, WebP and `.jpeg` are also supported with the same `aashish-h2` basename. Keep just one file. Vite includes it in the production portfolio without cropping, filtering or re-encoding it.

If the original has not been added yet, the pages use their text-only layouts. **About > Choose original photo** provides a local preview across all three pages. The preview stores the file on that browser only; it does not publish it or send it to a server. The photo picker is hidden once a photograph is included in the project.
# MyBike — e-bike landing page

A responsive landing page for MyBike, a fictional city e-bike brand. The page presents three bike models, the key features of the bikes and a contact form for booking a test ride.

**[Live demo](https://arkatovnikita.github.io/mybike/)**

![Desktop preview](docs/preview-desktop.jpg)

![Mobile preview](docs/preview-mobile.jpg)

## Features

- **Responsive layout** for phones, tablets and desktops (320px and up), tested from 320 to 2560px wide
- **Sharp images on any screen**: every photo is exported in several sizes and pixel densities (1x–4x) and served through `srcset`, `<picture>` and `image-set()` in WebP
- **Full-screen hero** that always shows the whole bike, with a soft zoom-in on load
- **Slide-out menu** built with CSS only (`:target`), page scroll is locked while it is open
- **Scroll animations**: sections fade in once with `IntersectionObserver`, the bike cards appear one after another
- **Contact form** with HTML validation, inline error hints (`:user-invalid`) and a success message
- **Sticky footer** with a reveal effect behind the page content
- **Link previews** in messengers and social networks via Open Graph tags
- **Accessibility**: semantic markup, keyboard focus states, `prefers-reduced-motion` support

## Tech stack

- HTML5 with BEM naming
- SCSS: one file per block, shared variables and mixins
- Vanilla JavaScript (no libraries)
- Vite for development and the production build
- Stylelint, ESLint and Prettier
- GitHub Actions for automatic deployment to GitHub Pages

## Lighthouse

Measured on the live demo with Lighthouse 12:

|         | Performance | Accessibility | Best Practices | SEO |
| ------- | ----------- | ------------- | -------------- | --- |
| Mobile  | 95–99       | 100           | 100            | 100 |
| Desktop | 99–100      | 100           | 100            | 100 |

## Getting started

```bash
git clone https://github.com/arkatovnikita/mybike.git
cd mybike
npm install
npm run dev
```

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the development server         |
| `npm run build`   | Build the site into `dist`           |
| `npm run preview` | Preview the production build         |
| `npm run lint`    | Check styles, scripts and formatting |
| `npm run format`  | Format the code with Prettier        |

Every push to `main` is linted, built and deployed to GitHub Pages automatically.

## Project structure

```
├── index.html
├── public/              Open Graph preview image
└── src/
    ├── images/          WebP photos in several sizes, SVG icons and logo
    ├── scripts/main.js  Scroll animations and form behaviour
    └── styles/
        ├── main.scss    Entry point
        ├── utils/       Variables and mixins
        └── blocks/      One file per BEM block
```

## Credits

MyBike is a fictional brand and this is a non-commercial portfolio project. The visual design is based on a third-party Figma mockup, the photos are used for demonstration purposes only. The Poppins font is self-hosted under the [SIL Open Font License](src/fonts/OFL.txt).

## License

The source code is available under the [MIT License](LICENSE). The images are not covered by this license.

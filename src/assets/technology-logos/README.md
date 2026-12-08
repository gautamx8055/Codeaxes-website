# Technology logo assets

These assets identify technologies in the existing Codeaxes catalogue. They are served locally with hashed filenames; only images near the viewport are downloaded. Concepts without a vendor mark use the neutral ecosystem symbol in `TechnologyLogo.astro`.

- `devicon-*`: [Devicon](https://github.com/devicons/devicon), revision `32fe1d3b3f36ad11f90ab94f7db59738139c2bf6`. MIT license reproduced in `LICENSE-DEVICON`. Linux uses the lightweight plain variant.
- `simple-*`: [Simple Icons](https://github.com/simple-icons/simple-icons), revision `51aa779cf8c16e1a902f543be406688d22fa7db9`. [CC0 1.0](https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md). Monochrome paths use the supplied brand color, with a dark version for near-white marks on white tiles.
- `zephyr.svg`: [Zephyr branding assets](https://www.zephyrproject.org/wp-content/uploads/2023/03/Zephyr_color-10.svg).
- `freertos.webp`: [FreeRTOS website logo](https://www.freertos.org/media/2023/logo.png), resized and encoded as WebP.
- `microsoft.svg`: [Microsoft logo, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Microsoft_logo.svg).
- `ibm.svg`: [IBM logo, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:IBM_logo.svg).

SVGs are optimized without changing their viewBox or artwork. Existing client and partner artwork remains in `src/assets/logos`.

Name aliases are recorded in `src/data/technology-logo-map.json`. The registry is used at build time and adds no browser JavaScript.

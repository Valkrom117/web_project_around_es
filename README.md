# Tripleten web_project_around_es

"Around The U.S." is an interactive photo gallery page where users can edit their profile, add and delete image cards, like them, and open them in a full-size view. Forms are validated in real time, and popups close with the close button, the overlay or the Esc key.

The project is written in TypeScript with an object-oriented structure: `Card`, `Section`, `Popup` (with `PopupWithImage` and `PopupWithForm`), `UserInfo` and `FormValidator`.

## Running it

```bash
npm install
npm run dev    # compile src/ to public/ and recompile on save
npm run build  # compile once
```

Then open `public/index.html` through a local server, such as VS Code's Live Server.

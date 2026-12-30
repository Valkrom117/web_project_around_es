# Tripleten web_project_around_es

"Around The U.S." is an interactive photo gallery page where users can edit their profile, add and delete image cards, like them, and open them in a full-size view. Forms are validated in real time, and popups close with the close button, the overlay or the Esc key.

## Technologies and techniques

- **TypeScript** in strict mode, compiled to ES modules that the browser loads directly
- **Object-oriented design**: one class per file, each with a single responsibility (`Card`, `Section`, `Popup` with its subclasses `PopupWithImage` and `PopupWithForm`, `UserInfo` and `FormValidator`)
- **Inheritance**: `Popup` is an abstract parent class, and its subclasses override `open()`, `close()` and `setEventListeners()`
- **Loose coupling**: classes receive callbacks (card click, form submit, renderer) instead of creating or knowing about each other
- **Generics**: `Section<T>` and `PopupWithForm<T>` work with any data type, such as `CardData` or `UserData`
- **Form validation** with the browser's Constraint Validation API (`validity`, `validationMessage`)
- **HTML `<template>`** cloned to build each card before it's inserted into the page
- **BEM** naming for HTML and CSS, with responsive layouts

## Running it

```bash
npm install
npm run dev    # compile src/ to public/ and recompile on save
npm run build  # compile once
```

Then open `public/index.html` through a local server, such as VS Code's Live Server.

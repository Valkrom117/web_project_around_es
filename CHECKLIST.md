# Assignment checklist

Taken from the requirement comments in `src/`.

## TypeScript environment

- [x] TypeScript installed as a dev dependency
- [x] `.gitignore` excludes `node_modules`
- [x] `tsconfig.json` has `strict`, `target`, `rootDir` and `outDir`
- [ ] `module` in `tsconfig.json` outputs ES modules (`commonjs` doesn't run in the browser)
- [ ] `"type"` in `package.json` matches the ES modules setup
- [ ] Imports use the extension the browser needs after compiling
- [x] Entry point written in TypeScript (`src/index.ts`)
- [x] Build script and watch script in `package.json`
- [x] `<script>` in `public/index.html` loads the compiled entry file
- [ ] Decide whether the compiled output is committed, based on how the project is reviewed or deployed

## `Card.ts`

- [x] Private, typed method to get and work with the markup (`getTemplate`)
- [x] Private, typed method to add event listeners (`setEventListener`)
- [x] Public `generateCard()` that returns a fully working card as an `HTMLElement`

## `Popup.ts`

- [x] Public `open()`, which opens the popup
- [x] Public `close()`, which closes the popup
- [x] Private `handleEscClose()` that closes the popup with Esc, with the event typed as `KeyboardEvent`
- [x] Public `setEventListeners()`, with click listeners on the close icon and on the overlay

## `PopupWithForm.ts`

- [x] The constructor receives a form submit callback as well as the popup selector
- [x] Create a type for that callback
- [x] Private `getInputValues()` that collects all field values and returns a typed object
- [x] Override `setEventListeners()` to add a submit handler (`SubmitEvent`)
- [x] Override `close()` to reset the form when the popup closes

## `PopupWithImage.ts`

- [x] Override `open()` to set the image's `src` and the caption

## `Section.ts`

- [x] Public `renderItems()` that renders every item using `renderer()`
- [x] Public `addItem()` that takes an `HTMLElement` and adds it to the container

## `UserInfo.ts`

- [x] Public `getUserInfo()` that returns a typed object with the user's information
- [x] Public `setUserInfo()` that takes new user data and puts it on the page

## `FormValidator.ts`

- [x] The constructor takes two parameters: a config object and the form to validate (`HTMLFormElement`)
- [ ] Private method that checks whether a field is valid (`validateInput`)
- [x] Private method that changes the state of the submit button (`toggleButtonState`)
- [x] Private method that adds all the necessary handlers (`setEventListeners`)
- [x] Event types added to the handlers (for example `Event` or `InputEvent`)
- [x] Public `enableValidation()`, which turns on validation for the form
- [x] Public `resetValidation()`, which clears the inputs' visible errors and updates the submit button's state
- [x] `resetValidation()` called every time the user opens a form popup

## Wiring it together in `index.ts`

Instances

- [x] Create the `PopupWithImage` and call its `setEventListeners()` once
- [x] Create both `PopupWithForm`s with their data type (`<UserData>` and `<CardData>`) and call `setEventListeners()` once on each
- [x] Create one `UserInfo` with the selectors of the profile name and description
- [x] Create one `FormValidator` per form, with `defaultFormConfig`, and call `enableValidation()` on each
- [x] Create the `Section` for the initial cards and call `renderItems()`

Cards

- [x] Move card creation into one reusable function, used by both the `Section` renderer and the new card form (no duplicated code)
- [x] A card's image click opens `imagePopup` with that card's data

Edit profile flow

- [x] The edit button fills the form's inputs with the current data from `getUserInfo()` before opening
- [x] The edit button resets the profile form's validation, then opens the popup
- [x] The submit callback passes the form data to `setUserInfo()` and closes the popup

New card flow

- [x] The add button resets the card form's validation, then opens the popup
- [x] The submit callback creates a card from the form data, adds it with the `Section`'s `addItem()` and closes the popup

Final checks

- [ ] `index.ts` only imports what it uses, and uses `import type` for types
- [x] `npx tsc` compiles without errors
- [ ] Everything tested in the browser: open and close each popup (X, overlay, Esc), edit the profile, add a card, like, delete, open an image, and validation errors on each form

## Other

- [x] Fill in the values of `defaultFormConfig` in `utils/constants.ts`
- [x] `CardData` matches the card data (`name` and `link`)
- [x] Check whether `UserInfo` should receive selectors instead of the name and job text
- [x] Replace the old `src/index.js` and `src/validate.js` with the new classes
- [ ] Put `disabled` back on the "Crear" submit button (`public/index.html`, line 137), removed for testing

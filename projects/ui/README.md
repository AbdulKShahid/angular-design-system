# Angular design system UI

Text field and button for Angular 21.2, with a Blue theme in Light and Dark modes.

## Try a local package

Install the tarball from the library production build in your Angular app. Load the theme in the app's global CSS.

```css
@import '@abdulkshahid/ui/theme.css';
```

Set `data-theme="blue"` on the app root. Set `data-mode="dark"` for Dark mode. Light is the default.

Import `UiTextField`, `UiButton`, and Angular's `ReactiveFormsModule` into your standalone form component. Bind a string `FormControl` to the field.

```html
<ui-text-field inputId="display-name" label="Display name" [formControl]="name" />
<button uiButton type="submit">Save</button>
```

Place the submit button inside a form that handles submission with `ngSubmit`. Omit `type` for a regular action button.

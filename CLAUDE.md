# PLANORA — coding conventions

Angular 21 (standalone components, signals, SSR + hydration, Tailwind CSS v4).
These conventions follow Amira's own Angular style (reference project: AmiraTamer/E-commerce-app),
plus the PLANORA-specific rules at the end. Follow them for all new and changed code.

## Folder structure

```
src/app/
  app.ts / app.config.ts / app.routes.ts / app.routes.server.ts
  core/
    i18n/            en.ts, ar.ts (translation dictionaries), translate.pipe.ts
    interceptors/    functional interceptors (xxx-interceptor.ts)
    guards/          functional guards (xxx-guard.ts)
    models/          shared interfaces (xxx.interface.ts)
    services/        app-wide services (xxx.service.ts)
  layouts/
    navbar/          navbar.component.ts/html/css
    footer/          footer.component.ts/html/css
    public-layout/   navbar + <router-outlet> + footer
  shared/components/ small reusable UI pieces (section-heading, svg-icon)
  features/
    <page>/          <page>.component.ts/html/css   (the routed page)
      components/    sections of that page, one folder each
      models/        interfaces used only by this feature (xxx.interface.ts)
      data/          static content (structure + translation keys, no copy text)
```

## Naming

- Components: `name.component.ts`, `name.component.html`, `name.component.css`;
  class `NameComponent`; selector `app-name`.
  Always `templateUrl` + `styleUrl` (the css file may stay empty — Tailwind lives in the HTML).
  Exception: `SvgIconComponent` has no template (it is drawn through host styles).
- Services: `name.service.ts`, class `NameService`, `@Injectable({ providedIn: 'root' })`.
- Models: `name.interface.ts` with `export interface ...` (union types may live next to them).
- Interceptors / guards: `name-interceptor.ts` / `name-guard.ts`, functional (`HttpInterceptorFn`, `CanActivateFn`).

## Components

- Dependencies: `private readonly xxxService = inject(XxxService);` (no constructor injection).
- State: `signal<T>()`, derived state: `computed()`. Read signals in templates as `value()`.
- Template-facing members are plain public (no `protected`), e.g. `productsList = signal<Product[]>([]);`.
- Methods have explicit return types: `getProductsData(): void { ... }`.
- Data loading: a `getXxxData(): void` method called from `ngOnInit`, subscribing with
  `{ next: (res) => ..., error: (err) => ... }`.
- Browser-only APIs (`localStorage`, `window`, `document`, `IntersectionObserver`) only behind
  `isPlatformBrowser(PLATFORM_ID)` or inside `afterNextRender()` — the app is server-rendered.
- Control flow: `@if`, `@for (x of list; track ...)`, `@else if` — no `*ngIf` / `*ngFor`.
- Routing in templates: `routerLink`, `[routerLink]="['/details', id]"`.

## Forms (reactive)

- `private readonly fb = inject(FormBuilder);` and `form: FormGroup = this.fb.group({ ... })`.
- Submit: `submitForm(): void { if (this.form.valid) { ... } else { this.form.markAllAsTouched(); } }`.
- Validation messages are written in the template, per field:
  ```html
  @if (form.get('email')?.invalid && (form.get('email')?.dirty || form.get('email')?.touched)) {
    @if (form.get('email')?.hasError('required')) { <p class="field-error">{{ 'common.required' | t }}</p> }
    @else if (form.get('email')?.hasError('email')) { <p class="field-error">{{ 'contact.form.errorEmail' | t }}</p> }
  }
  ```

## Services / HTTP

- No base-URL interceptor: services build URLs themselves with
  `environment.baseUrl + '/path'` (see `src/environments`).
- Methods return a typed `Observable<T>` (not `Observable<any>`): `getAllProjects(): Observable<Project[]>`.
- Routes: every page is registered in `app.routes.ts` with `loadComponent` + `title`.

## Styling

- Tailwind utility classes directly in the HTML; design tokens / shared classes live in
  `src/styles/tokens.css`, `base.css`, `components.css` (use the existing tokens, no raw hex colours).
- Prettier: `printWidth: 100`, `singleQuote: true` (see `.prettierrc`).

## PLANORA-specific rules (agreed exceptions)

- No `console.log` left in committed code.
- No hard-coded UI text: every visible string is a translation key in `core/i18n/en.ts` and
  `core/i18n/ar.ts` (add both), rendered with the `t` pipe. Mark translatable text with `data-i18n`.
- Icons: use the original SVG icons exported from Figma (`public/assets/icons`, `<app-svg-icon>`).
  Font Awesome only where Figma has no icon (it is already used for menu, sun, chevron, form states).
- i18n is runtime only (`LanguageService`): no `/ar` URLs, no page reload; it updates `<html lang dir>`
  and the font. The DOM must be identical in both languages (only text differs) so hydration stays safe.
  Use logical Tailwind classes (`ms-`, `me-`, `ps-`, `start-`, `end-`, `rtl:`) for RTL.
- Keep the SSR / hydration setup and the render modes in `app.routes.server.ts` unchanged
  (the landing page is prerendered). Do not change unrelated configuration files.
- The carbon calculator is illustrative only — never present its numbers as official results.
- Before committing: `npx tsc --noEmit -p tsconfig.app.json` and `npx ng build` must pass, and check
  the page in English + Arabic and light + dark.

## Git Workflow

Repository: `https://github.com/AmiraTamer/PLANORA.git`, branch `main`.

1. Complete the feature or task first.
2. Run the relevant checks: `npx ng build`, the related unit tests (`npx ng test --watch=false`) and
   `npx tsc --noEmit -p tsconfig.app.json`.
3. Review every changed file with `git status` and `git diff`; leave out unrelated or unintended changes.
4. Summarize what was done, the files changed, the build/test results and any remaining issues, then ask
   Amira for explicit approval before committing and pushing.
5. Never commit or push without her approval. If she approves: stage only the relevant files, use a
   meaningful commit message, `git push origin main`, verify it and report the commit hash.

Never use `git push --force`, reset or discard existing work, change remotes or switch branches
without asking. Keep unrelated features in separate commits, and do not ask to push while a build or
test is failing.

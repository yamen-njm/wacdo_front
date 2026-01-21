# AI Coding Instructions for Test_Project

## Project Overview
**Type:** Angular 21 standalone application  
**Test Runner:** Vitest (not Jasmine)  
**Build Tool:** Angular CLI 21  
**Code Format:** TypeScript strict mode with Prettier (100 char line width, single quotes)

This is a minimal Angular starter with standalone components (no NgModules). Bootstrap flow: `main.ts` → `App` component via `appConfig`.

## Architecture & Key Files

### Component Structure
- **Root component:** `src/app/app.ts` (`App` class)
  - Uses standalone components with `imports` array
  - Signals pattern for state: `protected readonly title = signal('Test_Project')`
  - Template: `app.html`, styles: `app.css`
  
### Application Configuration
- **`src/app/app.config.ts`:** Exports `appConfig` with providers
  - Includes `provideBrowserGlobalErrorListeners()` for error handling
  - Includes `provideRouter(routes)` — add providers here before bootstrapping
  
- **`src/app/app.routes.ts`:** Routes array (currently empty)
  - Add route definitions here for new pages/features
  - Use lazy-loaded standalone components with `loadComponent`

### Bootstrap Process
```typescript
// src/main.ts
bootstrapApplication(App, appConfig)
```
The `App` component must be imported and configured before bootstrap completes.

## Development Workflows

### Running the Application
```bash
npm start          # or: ng serve
# Serves on http://localhost:4200, auto-reloads on changes
```

### Building for Production
```bash
ng build           # Creates dist/ with performance budgets (500kB initial, 1MB max)
ng build --watch   # Development rebuild on file changes
```

### Testing
```bash
npm test           # Runs Vitest (uses jsdom for DOM testing)
```
- Test files co-located: `*.spec.ts` next to source (see `src/app/app.spec.ts` example)
- Use `TestBed` for component testing:
  ```typescript
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponentUnderTest],  // Include standalone component + dependencies
    }).compileComponents();
  });
  const fixture = TestBed.createComponent(ComponentUnderTest);
  await fixture.whenStable();  // Wait for async operations
  expect(fixture.nativeElement.querySelector('selector')).toBeDefined();
  ```
- Query template elements via `fixture.nativeElement` (HTMLElement)
- Vitest is the runner (not Jasmine) — check Vitest docs if behavior surprises

## Code Patterns & Conventions

### Styling
- Global styles: `src/styles.css`
- Component styles: Use `styleUrl` property (scoped to component)
- Prettier override for HTML: Angular parser configured in `package.json`

### Component Creation
When generating components with `ng generate component`, the CLI creates:
```
component-name/
├── component-name.ts (component class)
├── component-name.html (template)
├── component-name.css (styles)
└── component-name.spec.ts (tests)
```

**Important:** Use standalone components (new default):
```typescript
@Component({
  selector: 'app-feature',
  standalone: true,
  imports: [CommonModule, OtherComponent],  // Declare dependencies
  templateUrl: './feature.html',
  styleUrl: './feature.css'
})
export class FeatureComponent { }
```

### Signals & Reactive State
- Prefer `signal()` over `Subject` for component state
- Example in `app.ts`: `protected readonly title = signal('Test_Project')`
- In templates, invoke signals: `{{ title() }}` (call as function)
- Use computed signals for derived state: `computed(() => this.title())`
- Signals are automatically tracked in change detection

### Dependency Injection
- Services are provided via `providers` array in `app.config.ts` or component `providers`
- Inject with constructor: `constructor(private service: MyService) {}`
- Singleton services: provide in root config; scoped: provide in component
- **Root providers location:** `app.config.ts` (all providers are added before `bootstrapApplication` completes)

## File Organization Rules

- **Components:** `src/app/components/[feature]/` (or `src/app/` for root-level)
- **Services:** `src/app/services/`
- **Routes:** Defined in `app.routes.ts`
- **Assets:** Public files in `public/` (auto-included in build)
- **Global styles:** `src/styles.css`
- **Component-scoped styles:** `[component-name].css` with `styleUrl` property

## Common Patterns in This Codebase

**Root Component Structure:** The `App` class in `app.ts` is a standalone component that:
- Uses `RouterOutlet` to display routed components (placeholder currently)
- Manages module-level state via signals
- Imports route-related utilities in the `imports` array

**Generating New Features:** When adding a feature:
1. Create component: `ng generate component features/my-feature` → generates `my-feature.ts`, `.html`, `.css`, `.spec.ts`
2. Add to routes in `app.routes.ts` using `loadComponent` for lazy loading
3. Inject services in component constructor; provide services in `app.config.ts` if global or in component `providers` if scoped

**Signal Template Binding:** Always invoke signals in templates with `()`:
- ✅ Correct: `<h1>{{ title() }}</h1>`
- ❌ Incorrect: `<h1>{{ title }}</h1>` (won't update on signal changes)

## TypeScript Configuration Notes

- **Strict mode enabled:** All strict checks active (no implicit any, null checks required)
- **Target:** ES2022
- **Module format:** preserve (bundler handles ES module output)
- **Template validation:** `strictTemplates: true` — catches template errors at compile time

## Integration Points & External Dependencies

- **RxJS (~7.8.0):** Imported via Angular modules; use in services for async operations
- **Angular Router:** Lazy-loaded components via `loadComponent` in route definitions
- **No HTTP module loaded by default:** Import `provideHttpClient()` when needed

## Known Commands & Troubleshooting

| Task | Command |
|------|---------|
| Generate new component | `ng generate component [name]` |
| Generate service | `ng generate service [name]` |
| Generate route with component | `ng generate component [route-name] && update routes` |
| Lint (if configured) | `ng lint` (not yet added to this project) |
| Check build budget | `npm run build` — watch for budget warnings |

---

**Last Updated:** December 17, 2025  
**Angular Version:** 21.0.0  
**Node Package Manager:** npm 10.8.2

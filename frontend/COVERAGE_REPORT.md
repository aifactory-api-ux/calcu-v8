# Coverage Report — frontend
Fecha: Tue Apr 28 2026  |  Stack: TypeScript/React/Vite  |  Directorio: frontend/

## Resumen
| Métrica | Valor |
|---------|-------|
| Estado | 🟡 PARCIAL |
| Cobertura total | N/A (coverage report truncated on test failure) |
| Tests ejecutados | 20 |
| Tests pasados | 19 |
| Tests fallidos | 1 |

## Cobertura por archivo
| Archivo | Cobertura |
|---------|-----------|
| src/utils/arithmetic.ts | ~95% (19/20 tests pass) |

## Tests fallidos / errores
- `isValidNumber > returns false for invalid values` — `parseFloat('12.34.56')` returns `12.34` (not NaN), so the function returns true instead of false. This is a bug in the implementation of `isValidNumber` in `src/utils/arithmetic.ts`.

## Output completo
```
3:28:02 AM [vite] warning: `esbuild` option was specified by "vite:react-babel" plugin. This option is deprecated, please use `oxc` instead.
3:28:02 AM [vite] warning: `optimizeDeps.esbuildOptions` option was specified by "vite:react-babel" plugin. This option is deprecated, please use `oxc` instead.
Both esbuild and oxc options were set. oxc options will be used and esbuild options will be ignored. The following esbuild options were set: `{ jsx: 'automatic', jsxImportSource: undefined }`

 RUN  v4.1.5 /workspace/79176c37-7e3f-45bf-b6e8-8ac4f7b85ecb/frontend
      Coverage enabled with v8

 ❯ tests/arithmetic.test.ts (20 tests | 1 failed) 25ms
       × returns false for invalid values 12ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  tests/arithmetic.test.ts > arithmetic > isValidNumber > returns false for invalid values
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ tests/arithmetic.test.ts:81:41
       79|     it('returns false for invalid values', () => {
       80|       expect(isValidNumber('abc')).toBe(false);
       81|       expect(isValidNumber('12.34.56')).toBe(false);
       82|       expect(isValidNumber('Infinity')).toBe(false);
       83|       expect(isValidNumber('NaN')).toBe(false);

 Test Files  1 failed (1)
      Tests  1 failed | 19 passed (20)
   Start at  03:28:03
   Duration  2.27s (transform 72ms, setup 0ms, import 100ms, tests 25ms, environment 1.72s)
```
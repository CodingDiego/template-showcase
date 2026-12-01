# Architecture

All API traffic enters through `src/handler.ts`: a single `handle(Request) => Response` function
that the framework mounts under `/api/*`. Features live in `src/modules/<feature>/`:

| File | Role |
| --- | --- |
| `<feature>.routes.ts` | Controller: matches the path and method, validates input, shapes the response. |
| `<feature>.schema.ts` | Zod schemas and the types inferred from them. |
| `<feature>.service.ts` | Business rules. Knows nothing about HTTP. |
| `<feature>.repository.ts` | Storage access. The only layer that touches the database. |
| `index.ts` | Public surface of the module. |

To add a module, copy `modules/user`, rename it, and register its routes in `handler.ts`.

# CLAUDE.md

**Este archivo se versiona en el repositorio: no añadir información sensible** (datos personales, emails, claves, tokens, rutas o datos de la máquina).

## Objetivo

Web de currículum como desarrollador backend (Java, Spring, Node.js, TypeScript).
Busca causar una impresión positiva y enseñar proyectos. No es una página de freelance ni busca convertir visitas en llamadas.

## Stack y comandos

React + TypeScript con Vite. Node 22.18 o superior.

- `npm run dev`: desarrollo
- `npm test`: revisa los datos y lista los huecos `[entre corchetes]` (no falla por ellos)
- `npm run build`: comprueba tipos y genera `dist/`

Despliegue previsto en Netlify (`netlify.toml`).

## Dónde va cada cosa

- `src/data.ts`: todo el contenido, en español e inglés (`/?lang=en`). Los textos nuevos van en los dos idiomas.
- `src/App.tsx` y `src/styles.css`: interfaz.
- `index.html`: título y descripción, hay que cambiarlos a mano.
- Un área nueva necesita su id en `AreaId`, su color en `src/styles.css` y añadirse a `areas`.
- El recorrido de la cabecera (`demo` en `src/data.ts`, `src/Journey.tsx`) es un **proyecto ficticio**: sustituirlo por uno real antes de publicar.

## Estado

El contenido es todavía de relleno. Las tareas pendientes están en `PENDIENTE.md` (local, fuera del repositorio).

## Convenciones

- Con el usuario se habla en español. El código (identificadores, comentarios, nombres de tests) los commits y el `README.md` van en inglés.
- Commits: Conventional Commits (`type: description`), máximo 72 caracteres, sin punto final, un cambio lógico por commit. Cuerpo solo para explicar el porqué.
- Tipos: `feat`, `fix`, `content` (textos y datos del currículum), `style`, `refactor`, `test`, `docs`, `chore`.
- Ramas: `main` siempre publicable; cada cambio en una rama corta `type/description`.
- Sin pull requests de momento: tras pasar `npm test` y `npm run build`, `git merge --no-ff` a `main` y borrar la rama.
- Se mantiene la línea `Co-Authored-By` en los commits de Claude.
- Mantener GitHub al día: subir `main` tras cada cambio integrado, sin preguntar, salvo que el usuario indique lo contrario.

## Git

- Antes de hacer commit o subir, comprobar `gituser current`: debe estar activo el perfil `nacho`.
- Los commits van firmados con GPG.
- No versionar `PENDIENTE.md`.

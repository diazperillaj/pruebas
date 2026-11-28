# Mergestack — landing de practica

Proyecto para aprender **Git y GitHub trabajando en equipo**: ramas, commits,
pull requests, code review, merge y resolucion de conflictos.

La excusa es una landing page en Next.js. Lo que de verdad se practica es el
flujo de trabajo.

- Somos **3 integrantes**.
- Cada uno construye **un modulo** de la landing.
- Cada modulo se desarrolla en **su propia rama** y entra a `main` por **pull request**.

---

## 1. Requisitos

| Herramienta | Version minima | Como verificar |
|---|---|---|
| Node.js | 20+ | `node -v` |
| npm | 10+ | `npm -v` |
| Git | 2.40+ | `git --version` |
| Cuenta de GitHub | — | — |

Editor recomendado: VS Code.

---

## 2. Puesta en marcha

```bash
# 1. Clonar el repositorio (reemplaza la URL por la real)
git clone https://github.com/USUARIO/REPO.git
cd REPO

# 2. Instalar dependencias
npm install

# 3. Levantar el servidor de desarrollo
npm run dev
```

Abre http://localhost:3000.

Antes de entregar, siempre corre:

```bash
npm run build
```

Si el build falla, **el pull request no se aprueba**. Esa es la unica regla tecnica dura.

---

## 3. Estructura del proyecto

```
.
├── app/
│   ├── layout.js          # Estructura global (navbar + contenido + footer)
│   ├── page.js            # Landing: aqui se "montan" los modulos  ← zona compartida
│   └── globals.css        # Colores y estilos base
├── components/
│   ├── Navbar.js          # Menu superior                           ← zona compartida
│   ├── Hero.js            # Portada
│   ├── Equipo.js          # Tarjetas del equipo                     ← zona compartida
│   ├── Footer.js          # Pie de pagina
│   ├── Section.js         # Envoltorio reutilizable de secciones
│   └── sections/          # ← AQUI VA TU MODULO (un archivo por persona)
├── .github/
│   ├── workflows/ci.yml    # Revisa el build en cada pull request
│   ├── pull_request_template.md
│   └── ISSUE_TEMPLATE/
├── TAREAS.md              # Que tiene que hacer cada quien
├── GUIA-GIT.md            # Chuleta de comandos y como resolver conflictos
└── README.md
```

**Zona propia vs zona compartida**

- *Zona propia*: `components/sections/TuModulo.js`. Es tuyo, nadie mas lo toca.
- *Zona compartida*: `app/page.js`, `components/Navbar.js`, `components/Equipo.js`.
  Todos pasan por ahi. Cada archivo tiene **espacios marcados con comentarios**:
  edita **solo el tuyo**. Ahi es donde pueden aparecer conflictos, y esta bien:
  es parte del ejercicio.

---

## 4. Reparto de modulos

| # | Integrante | Modulo | Rama | Archivo a crear |
|---|---|---|---|---|
| 1 | *(poner nombre)* | Servicios | `feature/servicios` | `components/sections/Servicios.js` |
| 2 | *(poner nombre)* | Contacto | `feature/contacto` | `components/sections/Contacto.js` |
| 3 | *(poner nombre)* | Testimonios | `feature/testimonios` | `components/sections/Testimonios.js` |

El detalle de cada tarea esta en **[TAREAS.md](TAREAS.md)**.

---

## 5. Flujo de trabajo (esto es lo importante)

Siempre, para cada tarea, el mismo ciclo:

```bash
# 1. Pararse en main y traer lo ultimo
git checkout main
git pull origin main

# 2. Crear tu rama
git checkout -b feature/servicios

# 3. Trabajar... y guardar avances
git add .
git commit -m "feat(servicios): agrega seccion de servicios"

# 4. Subir tu rama
git push -u origin feature/servicios
```

Luego, en GitHub:

1. Entra al repo → aparece el boton **"Compare & pull request"**.
2. Abre el PR: base `main` ← compare `feature/servicios`.
3. Llena la plantilla del PR.
4. Pide revision a **otro integrante** (no te apruebes a ti mismo).
5. El revisor deja comentarios o aprueba.
6. Se hace **merge** y se borra la rama.

Despues de cada merge, **todos** actualizan su copia local:

```bash
git checkout main
git pull origin main
```

> Regla de oro: **nunca se hace commit directo a `main`**. Todo entra por PR.

---

## 6. Reglas del equipo

1. Una rama por tarea. Nombre: `feature/<modulo>` o `fix/<cosa>`.
2. Commits en español, en presente, con prefijo:
   `feat:` (nueva funcionalidad), `fix:` (arreglo), `docs:` (documentacion),
   `style:` (formato), `refactor:` (reordenar codigo).
3. Antes de abrir un PR: `npm run build` tiene que pasar.
4. Un PR se revisa entre personas: **mínimo 1 aprobacion** que no sea la tuya.
5. Si tu rama quedo vieja, actualizala antes del merge:
   ```bash
   git checkout feature/tu-rama
   git merge main
   ```
6. No se sube `node_modules` ni `.next` (ya estan en `.gitignore`).

---

## 7. Revision automatica (CI)

Cada vez que abres o actualizas un pull request, GitHub ejecuta `npm run build`
por su cuenta (`.github/workflows/ci.yml`).

- Check verde: el proyecto compila, se puede revisar y mergear.
- Check rojo: algo esta roto. Arreglalo, haz commit y push: el check se repite solo.

No se mergea nada en rojo.

---

## 8. Orden sugerido de la sesion

| Paso | Que hacemos | Donde |
|---|---|---|
| 0 | Calentamiento: cada quien pone su nombre en `components/Equipo.js` | [TAREAS.md § Ejercicio 0](TAREAS.md) |
| 1 | Cada quien construye su modulo en su rama | [TAREAS.md § Tareas](TAREAS.md) |
| 2 | Pull requests + revision cruzada | GitHub |
| 3 | Merges a `main`, uno por uno | GitHub |
| 4 | Conflicto provocado en `Navbar.js` y como resolverlo | [TAREAS.md § Ejercicio 4](TAREAS.md) |

---

## 9. Si algo se rompe

Todo lo de "me equivoque, ¿y ahora?" esta en **[GUIA-GIT.md](GUIA-GIT.md)**:
deshacer commits, salir de un conflicto, recuperar trabajo perdido, etc.

Nada de lo que hagan aqui es irreversible. Rompan tranquilos.

---

## 10. Configuracion del repo en GitHub (solo para quien lo crea)

Una vez subido el repo:

1. **Settings → Collaborators** → invitar a los otros 2 integrantes con permiso *Write*.
2. **Settings → Branches → Add branch ruleset** sobre `main`:
   - *Require a pull request before merging* → 1 aprobacion.
   - *Require status checks to pass* → seleccionar el check `Compilar el proyecto`.
   - *Block force pushes*.

   Con esto `main` queda protegido de verdad: Git mismo rechaza un commit directo,
   y la regla deja de depender de la buena memoria de cada quien.
3. **Issues** → crear una issue por tarea usando la plantilla, y asignarla.

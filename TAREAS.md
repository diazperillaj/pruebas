# Tareas

Cada integrante tiene **un modulo**. El objetivo no es escribir mucho codigo:
es que el codigo llegue a `main` **por el camino correcto**.

Leer antes: [README.md](README.md) y [GUIA-GIT.md](GUIA-GIT.md).

---

## Ejercicio 0 — Calentamiento (10 minutos, todos)

**Objetivo:** hacer tu primer ciclo completo rama → commit → push → PR → merge
con un cambio minusculo.

1. Crea tu rama: `git checkout -b chore/nombre-<tunombre>`
2. Abre `components/Equipo.js`.
3. Cambia **solo tu propia linea** `nombre:` por tu nombre real.
   (Integrante 1 → la primera, Integrante 2 → la segunda, Integrante 3 → la tercera.)
4. `git add components/Equipo.js`
5. `git commit -m "chore: agrega nombre de <tunombre> al equipo"`
6. `git push -u origin chore/nombre-<tunombre>`
7. Abre el PR en GitHub y pide que otro integrante lo apruebe.

**Se logra cuando:** los 3 PR estan mergeados y en `main` aparecen los 3 nombres.

> Los tres van a tocar el mismo archivo casi al mismo tiempo. Lo normal es que
> el primero entre limpio y el segundo o tercero tengan que hacer
> `git merge main` en su rama. **Eso es el ejercicio**, no un error.

---

## Tarea 1 — Modulo "Servicios" (Integrante 1)

- **Rama:** `feature/servicios`
- **Archivo a crear:** `components/sections/Servicios.js`

### Que construir

Una seccion con **3 tarjetas de servicio**. Cada tarjeta lleva: un titulo, una
descripcion corta y un precio o etiqueta.

Sugerencia de contenido (inventalo si prefieres): *Diseño web*, *Desarrollo a
medida*, *Mantenimiento*.

### Pasos

1. Crea el archivo con un componente que use `Section`:

   ```jsx
   import Section from "@/components/Section";

   const servicios = [
     { id: 1, titulo: "Diseño web", descripcion: "...", precio: "desde $900" },
     { id: 2, titulo: "Desarrollo a medida", descripcion: "...", precio: "desde $2.500" },
     { id: 3, titulo: "Mantenimiento", descripcion: "...", precio: "$180 / mes" },
   ];

   export default function Servicios() {
     return (
       <Section
         id="servicios"
         eyebrow="Que hacemos"
         title="Servicios"
         description="Lo que podemos construir para ti."
       >
         <ul className="grid gap-4 sm:grid-cols-3">
           {servicios.map((s) => (
             <li key={s.id} className="rounded-2xl border border-line bg-surface p-6">
               <h3 className="text-lg font-medium">{s.titulo}</h3>
               <p className="mt-2 text-sm leading-relaxed text-muted">{s.descripcion}</p>
               <p className="mt-6 font-mono text-sm text-accent">{s.precio}</p>
             </li>
           ))}
         </ul>
       </Section>
     );
   }
   ```

2. En `app/page.js`, **en tu espacio marcado (ESPACIO 1)**:
   - descomenta tu linea de import,
   - reemplaza el comentario del espacio por `<Servicios />`.

### Se considera terminado cuando

- [ ] Existe `components/sections/Servicios.js`.
- [ ] La seccion se ve en la landing debajo de "El equipo".
- [ ] La seccion tiene `id="servicios"`.
- [ ] `npm run build` pasa sin errores.
- [ ] El PR esta abierto, revisado por otro integrante y mergeado.

---

## Tarea 2 — Modulo "Contacto" (Integrante 2)

- **Rama:** `feature/contacto`
- **Archivo a crear:** `components/sections/Contacto.js`

### Que construir

Una seccion con un **formulario de contacto**: nombre, email, mensaje y un
boton de enviar. No tiene que enviar nada de verdad; lo importante es que se
vea bien y sea usable.

### Pasos

1. Crea el componente usando `Section` y un `<form>`:

   ```jsx
   import Section from "@/components/Section";

   export default function Contacto() {
     return (
       <Section
         id="contacto"
         eyebrow="Hablemos"
         title="Contacto"
         description="Cuentanos tu proyecto y te respondemos."
       >
         <form className="grid max-w-xl gap-4">
           <label className="grid gap-2 text-sm">
             <span className="text-muted">Nombre</span>
             <input
               type="text"
               name="nombre"
               required
               className="rounded-lg border border-line bg-surface px-4 py-2.5 outline-none focus:border-accent"
             />
           </label>

           {/* agrega aqui el campo de email y el textarea de mensaje */}

           <button
             type="submit"
             className="mt-2 justify-self-start rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-background"
           >
             Enviar mensaje
           </button>
         </form>
       </Section>
     );
   }
   ```

2. En `app/page.js`, **en tu espacio marcado (ESPACIO 2)**: import + `<Contacto />`.

### Se considera terminado cuando

- [ ] Existe `components/sections/Contacto.js`.
- [ ] El formulario tiene los 3 campos (nombre, email, mensaje) y un boton.
- [ ] Cada campo tiene su `<label>` asociado (accesibilidad).
- [ ] La seccion tiene `id="contacto"`.
- [ ] `npm run build` pasa sin errores.
- [ ] El PR esta abierto, revisado por otro integrante y mergeado.

**Reto opcional:** que el boton muestre "Enviado" al hacer click.
Pista: necesitas `"use client"` en la primera linea del archivo y `useState`.

---

## Tarea 3 — Modulo "Testimonios" (Integrante 3)

- **Rama:** `feature/testimonios`
- **Archivo a crear:** `components/sections/Testimonios.js`

### Que construir

Una seccion con **2 o 3 testimonios de clientes**: la frase, el nombre de la
persona y su cargo o empresa.

### Pasos

1. Crea el componente con un array de testimonios y recorrelo con `.map()`,
   igual que el ejemplo de la Tarea 1. Usa `<blockquote>` para la frase.

   ```jsx
   import Section from "@/components/Section";

   const testimonios = [
     { id: 1, frase: "...", autor: "Ana Rivas", cargo: "CEO, Lumen" },
     { id: 2, frase: "...", autor: "Diego Soto", cargo: "CTO, Nodo" },
   ];

   export default function Testimonios() {
     return (
       <Section id="testimonios" eyebrow="Confian en nosotros" title="Testimonios">
         {/* tu grid de testimonios aqui */}
       </Section>
     );
   }
   ```

2. En `app/page.js`, **en tu espacio marcado (ESPACIO 3)**: import + `<Testimonios />`.

### Se considera terminado cuando

- [ ] Existe `components/sections/Testimonios.js`.
- [ ] Hay al menos 2 testimonios, cada uno con frase, autor y cargo.
- [ ] La seccion tiene `id="testimonios"`.
- [ ] `npm run build` pasa sin errores.
- [ ] El PR esta abierto, revisado por otro integrante y mergeado.

---

## Ejercicio 4 — Conflicto a proposito (todos, al final)

Este ejercicio **esta diseñado para que choquen**. Es el mas util de todos.

**Objetivo:** que cada uno agregue el enlace de su modulo al menu de
`components/Navbar.js`, **todos al mismo tiempo y en la misma zona del archivo**.

### Instrucciones

1. Los tres, **a la vez**, crean su rama desde `main` actualizado:

   ```bash
   git checkout main
   git pull origin main
   git checkout -b feature/nav-<tumodulo>
   ```

2. Cada uno abre `components/Navbar.js` y, en la "ZONA COMPARTIDA DEL MENU",
   reemplaza el comentario de su modulo por su enlace:

   ```jsx
   <li>
     <a href="#servicios" className="transition-colors hover:text-foreground">
       Servicios
     </a>
   </li>
   ```

3. Los tres hacen commit y push de su rama.
4. Los tres abren su PR.
5. Se mergea **el primero**. Sin problema.
6. Los otros dos veran en GitHub: **"This branch has conflicts that must be resolved"**.

### Como se resuelve (en tu maquina, no en la web)

```bash
git checkout feature/nav-contacto
git fetch origin
git merge origin/main
```

Git te dira algo como:

```
CONFLICT (content): Merge conflict in components/Navbar.js
Automatic merge failed; fix conflicts and then commit the result.
```

Abre el archivo. Vas a ver esto:

```
<<<<<<< HEAD
  (tu version)
=======
  (la version que ya esta en main)
>>>>>>> origin/main
```

**Lo que hay que hacer:** borrar las tres lineas de marcadores
(`<<<<<<<`, `=======`, `>>>>>>>`) y dejar el codigo como debe quedar.
En este caso casi siempre es **quedarse con los dos enlaces**, no elegir uno.

Despues:

```bash
npm run build
git add components/Navbar.js
git commit
git push
```

El PR en GitHub pasa solo de "conflicto" a "listo para merge". Mergea.

### Se considera terminado cuando

- [ ] Los 3 enlaces (`Servicios`, `Contacto`, `Testimonios`) estan en el menu de `main`.
- [ ] Al hacer click, la pagina baja a la seccion correspondiente.
- [ ] Nadie perdio el enlace de otro al resolver su conflicto.
- [ ] Nadie quedo con un marcador `<<<<<<<` olvidado dentro del archivo.

---

## Entrega final

`main` debe tener:

- [ ] Los 3 nombres reales en la seccion "El equipo".
- [ ] Las 3 secciones nuevas visibles en la landing.
- [ ] Los 3 enlaces en el menu, funcionando.
- [ ] `npm run build` sin errores.
- [ ] Historial con 9 pull requests mergeados (3 del ejercicio 0, 3 de los
      modulos y 3 del ejercicio 4).
- [ ] Cero commits hechos directamente sobre `main`.

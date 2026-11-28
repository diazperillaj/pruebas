# Guia rapida de Git y GitHub

Chuleta para esta practica. No hace falta memorizar nada: ten esto abierto.

---

## 1. Conceptos en una linea

| Palabra | Que es |
|---|---|
| **repositorio (repo)** | La carpeta del proyecto con todo su historial. |
| **commit** | Una foto guardada del proyecto, con un mensaje. |
| **rama (branch)** | Una linea de trabajo paralela. `main` es la oficial. |
| **remoto (origin)** | La copia del repo que vive en GitHub. |
| **push / pull** | Subir tus commits / bajar los de los demas. |
| **pull request (PR)** | Pedir que tu rama se integre a `main`, con revision de por medio. |
| **merge** | Unir una rama con otra. |
| **conflicto** | Dos personas cambiaron las mismas lineas y Git no sabe cual dejar. |

---

## 2. Configuracion inicial (una sola vez)

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu@email.com"
git config --global init.defaultBranch main
```

Verifica con `git config --global --list`.

---

## 3. El ciclo de siempre

```bash
git checkout main                  # ir a main
git pull origin main               # traer lo ultimo
git checkout -b feature/mi-tarea   # crear mi rama y pasarme a ella

# ...editar archivos...

git status                         # ver que cambio
git add .                          # preparar todo lo cambiado
git commit -m "feat: describe el cambio"
git push -u origin feature/mi-tarea
```

Luego vas a GitHub y abres el pull request.

El `-u` solo se usa la primera vez que subes esa rama. Despues basta `git push`.

---

## 4. Comandos que mas vas a usar

### Ver donde estoy

```bash
git status            # estado actual: rama, archivos cambiados
git branch            # lista de ramas locales (* = la actual)
git log --oneline -10 # ultimos 10 commits, resumidos
```

### Moverse

```bash
git checkout main                 # cambiar a una rama existente
git checkout -b feature/nueva     # crear una rama y cambiarse a ella
git switch feature/otra           # equivalente moderno de checkout
```

### Guardar

```bash
git add archivo.js     # preparar un archivo
git add .              # preparar todos los cambios
git commit -m "mensaje"
```

### Sincronizar

```bash
git pull origin main   # bajar cambios de main
git push               # subir mis commits
git fetch origin       # bajar informacion del remoto sin mezclar nada
```

---

## 5. Mensajes de commit

Formato: `tipo: que hace el cambio` (en presente, en minuscula).

| Tipo | Cuando |
|---|---|
| `feat` | funcionalidad nueva |
| `fix` | arreglo de un error |
| `docs` | documentacion |
| `style` | formato, espacios, nombres (sin cambiar logica) |
| `refactor` | reordenar codigo sin cambiar comportamiento |
| `chore` | tareas varias (configuracion, dependencias) |

Ejemplos:

```
feat(contacto): agrega formulario con validacion basica
fix(navbar): corrige enlace roto a testimonios
docs: actualiza instrucciones de instalacion
```

Mal: `cambios`, `asdasd`, `update`, `arregle cosas`.

---

## 6. Conflictos: el manual completo

### Como se ve

```
CONFLICT (content): Merge conflict in components/Navbar.js
Automatic merge failed; fix conflicts and then commit the result.
```

Dentro del archivo:

```
<<<<<<< HEAD
    codigo de TU rama
=======
    codigo de la rama que estas trayendo
>>>>>>> origin/main
```

### Como se resuelve, paso a paso

1. `git status` te lista los archivos en conflicto.
2. Abre cada uno y busca `<<<<<<<`.
3. Decide que debe quedar. **Casi siempre: las dos cosas**, no una sola.
4. Borra las tres lineas de marcadores (`<<<<<<<`, `=======`, `>>>>>>>`).
5. Guarda. Comprueba que el proyecto sigue funcionando: `npm run build`.
6. Marca el archivo como resuelto y cierra el merge:

   ```bash
   git add components/Navbar.js
   git commit
   git push
   ```

### Si te arrepientes a mitad del merge

```bash
git merge --abort
```

Vuelves al estado exacto de antes de empezar. Sin daño.

### Como evitarlos

- Haz `git pull origin main` seguido, no una vez al dia.
- Ramas cortas: una tarea, un PR, merge rapido.
- Respeta los espacios marcados en los archivos compartidos.

---

## 7. "Me equivoque" — recetas de rescate

### Hice commit con el mensaje mal escrito

```bash
git commit --amend -m "mensaje correcto"
```

Solo si **todavia no hiciste push**.

### Quiero deshacer el ultimo commit pero conservar mis cambios

```bash
git reset --soft HEAD~1
```

### Quiero tirar a la basura los cambios de un archivo

```bash
git restore archivo.js
```

### Prepare un archivo por error (`git add`)

```bash
git restore --staged archivo.js
```

### Estoy en main y deberia estar en una rama (aun sin commit)

```bash
git checkout -b feature/donde-deberia-estar
```

Los cambios se van contigo.

### Hice commits en main por error (aun sin push)

```bash
git branch feature/rescate      # guarda los commits en una rama nueva
git reset --hard origin/main    # deja main como estaba
git checkout feature/rescate
```

### Necesito pausar lo que estoy haciendo y cambiar de rama

```bash
git stash              # guarda los cambios a un lado
git checkout otra-rama
# ...
git checkout mi-rama
git stash pop          # recupera lo guardado
```

### Mi rama esta vieja respecto a main

```bash
git checkout mi-rama
git fetch origin
git merge origin/main
```

### Lo rompi todo y quiero volver a como esta en GitHub

```bash
git fetch origin
git reset --hard origin/main
```

Cuidado: esto **borra** tus cambios locales sin vuelta atras.

---

## 8. Pull requests: como se revisa

**Quien abre el PR:**

- Titulo claro: `feat(servicios): agrega seccion de servicios`.
- Llena la plantilla.
- Revisa tu propio diff antes de pedir revision. Vas a encontrar cosas.
- Asigna a otro integrante como revisor.

**Quien revisa:**

- Baja la rama y pruebala si puedes:
  ```bash
  git fetch origin
  git checkout feature/servicios
  npm run dev
  ```
- Comenta sobre el codigo, no sobre la persona.
- Si algo no se entiende, pregunta: una duda tuya es una duda de quien lea despues.
- Aprueba solo si: se ve bien, `npm run build` pasa y cumple la lista de la tarea.

**Despues del merge:**

```bash
git checkout main
git pull origin main
git branch -d feature/servicios   # borrar la rama local ya mergeada
```

---

## 9. Glosario de mensajes de error frecuentes

| Mensaje | Significa | Solucion |
|---|---|---|
| `Updates were rejected` | el remoto tiene commits que no tienes | `git pull origin <rama>` y vuelve a hacer push |
| `fatal: not a git repository` | no estas dentro de la carpeta del repo | `cd` a la carpeta correcta |
| `Your branch is behind` | te faltan commits del remoto | `git pull` |
| `nothing to commit, working tree clean` | no hay cambios que guardar | revisa que guardaste el archivo |
| `Please tell me who you are` | falta configurar nombre y email | ver seccion 2 |
| `error: Your local changes would be overwritten` | tienes cambios sin guardar | `git stash` o haz commit primero |

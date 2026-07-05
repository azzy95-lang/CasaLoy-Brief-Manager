# Casa Loy · Brief Manager

App interna para que cualquier área solicite diseños al equipo de Marketing, con
seguimiento de estatus, analítica y archivos adjuntos reales.

Ya viene lista para desplegarse con **GitHub + Vercel + Supabase**. Sigue estos
pasos en orden — toma unos 15-20 minutos la primera vez.

## 1. Crea el proyecto en Supabase (base de datos, login y archivos)

1. Entra a [supabase.com](https://supabase.com) → crea una cuenta gratis → **New project**.
2. Ponle un nombre (ej. `casa-loy-brief-manager`) y una contraseña de base de datos (guárdala, no la necesitarás seguido).
3. Cuando el proyecto termine de crearse, ve a **SQL Editor → New query**, pega
   todo el contenido del archivo [`supabase/schema.sql`](./supabase/schema.sql)
   de este proyecto, y dale **Run**. Esto crea las tablas, los permisos y el
   espacio de almacenamiento para los archivos adjuntos.
4. Ve a **Authentication → Providers → Email** y **apaga** la opción "Confirm
   email". Como es una herramienta interna, así la gente puede registrarse y
   entrar de inmediato sin esperar un correo de confirmación. (Si prefieres
   mantenerla activa, también funciona — solo verán un mensaje pidiendo
   revisar su correo antes de poder entrar).
5. Ve a **Project Settings → API**. Ahí vas a copiar dos valores que se usan
   en el paso 3:
   - **Project URL**
   - **anon public key**

## 2. Haz admin a Christian y Pedro (y a quien más necesites)

Los usuarios se crean solos cuando alguien se registra desde la app (nombre,
correo, contraseña, área). Por default entran como "user". Para volver a
alguien administrador:

1. Pide a esa persona que se registre una vez en la app (paso 4).
2. En Supabase ve a **Table Editor → profiles**, busca su fila y cambia la
   columna `role` de `user` a `admin`.
3. (Después de eso, cualquier admin ya puede ascender a otros directamente
   desde la pestaña "Usuarios" dentro de la app, sin tocar Supabase de nuevo).

## 3. Sube el proyecto a GitHub

Si nunca has usado GitHub desde tu computadora:

1. Crea una cuenta en [github.com](https://github.com) si no tienes.
2. Crea un repositorio nuevo (botón **New**), por ejemplo `brief-manager`,
   privado o público, sin agregar README (ya trae uno).
3. Descomprime esta carpeta en tu computadora y, dentro de ella, corre:
   ```bash
   git init
   git add .
   git commit -m "Primera versión"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/brief-manager.git
   git push -u origin main
   ```

## 4. Despliega en Vercel

1. Entra a [vercel.com](https://vercel.com) → crea cuenta (puedes usar tu
   cuenta de GitHub para entrar directo).
2. **Add New → Project** → elige el repositorio que acabas de subir.
3. Vercel detecta que es un proyecto Vite automáticamente. Antes de darle
   **Deploy**, abre la sección **Environment Variables** y agrega:
   - `VITE_SUPABASE_URL` → el Project URL que copiaste en el paso 1
   - `VITE_SUPABASE_ANON_KEY` → el anon public key que copiaste en el paso 1
4. Dale **Deploy**. En un par de minutos te da una URL tipo
   `brief-manager.vercel.app` — esa es la que compartes con el equipo.
5. Cada vez que subas cambios a la rama `main` en GitHub, Vercel vuelve a
   desplegar solo, automáticamente.

## Desarrollo local (opcional)

Si quieres probar cambios en tu computadora antes de subirlos:

```bash
npm install
cp .env.example .env   # y llena tus valores de Supabase ahí
npm run dev
```

## Qué quedó resuelto vs. la versión de prueba en Claude

- **Login real** con correo y contraseña (antes era "elige tu nombre de una lista").
- **Base de datos real** en Postgres (Supabase) en vez de estar atada a Claude.ai.
- **Archivos adjuntos reales** subidos a Supabase Storage (antes iban embebidos
  como texto base64 con límite de 4 MB; ahora el límite es de 15 MB por
  archivo y se puede subir en `src/App.jsx` — busca `MAX_FILE_MB`).
- **Sincronización en tiempo real**: si dos personas tienen la app abierta,
  los cambios de estatus y las nuevas solicitudes aparecen solas, sin recargar.
- **Permisos reales**: solo un administrador puede cambiar estatus, borrar
  solicitudes o editar perfiles — reforzado en la base de datos (Row Level
  Security), no solo escondiendo botones en la pantalla.

## Notas honestas / próximos pasos posibles

- El folio consecutivo (`CB-2607-001`, etc.) se calcula en el navegador; con
  mucha gente subiendo al mismo tiempo podría repetirse un número. Si eso
  llega a importar, se puede mover a una función de la base de datos.
- Borrar un usuario de verdad (no solo desactivarlo) requiere la clave de
  servicio de Supabase, que nunca debe vivir en el navegador — por eso la app
  solo permite "desactivar". Si de verdad necesitan borrar cuentas, se puede
  agregar una función en el servidor (Supabase Edge Function) más adelante.

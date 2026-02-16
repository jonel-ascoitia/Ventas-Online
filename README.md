# Product $Peru 🇵🇪 — Premium E-commerce

Este es un sitio web de comercio electrónico de alta gama optimizado para la conversión, con un panel de administración público y seguimiento de ventas integrado con Supabase.

## 🚀 Despliegue Rápido (Vercel)

Este proyecto está configurado para funcionar de inmediato en Vercel.

### Pasos para publicar:
1. **GitHub**: Sube esta carpeta a un nuevo repositorio en GitHub.
2. **Vercel**: Conecta el repositorio en [Vercel.com](https://vercel.com/new).
3. **¡Listo!**: Vercel detectará el archivo `vercel.json` y configurará las URLs limpias automáticamente.

## 🛠 Configuración de Base de Datos (Supabase)

**IMPORTANTE**: Para que el sitio capture leads y muestre datos en el Dashboard, debes:
1. Crear un proyecto en [Supabase](https://supabase.com).
2. Ir al **SQL Editor** y ejecutar el contenido de `supabase_setup.sql`.
3. Asegurarte de que el **Anon Key** y la **URL** coincidan en `app.js` y `admin.js` (ya están configurados con tus claves actuales).

## 🌟 Características
- **Landing Page Premium**: Diseño estilo Apple/Stripe con animaciones.
- **Sin Autenticación**: El panel de administración es de acceso público directo para facilitar la gestión rápida.
- **Seguimiento conversion**: Captura automática de parámetros UTM y referrer.
- **Exportación CSV**: Descarga todos tus leads preparados para Excel.
- **Seguridad**: Políticas RLS configuradas para acceso público seguro.

## 📁 Estructura del Proyecto
- `index.html`: Página principal (Ventas).
- `admin.html`: Panel de Dashboard (Gestión).
- `app.js` / `admin.js`: Lógica y conexión con base de datos.
- `style.css`: Sistema de diseño completo.
- `vercel.json`: Configuración de servidor para Vercel.
- `robots.txt`: Optimización para Google (SEO).

---
*Desarrollado para Product $Peru — Listo para el lanzamiento.*

# Página Web de Asistencia Jurídica - Instrucciones de Edición

## Cómo editar la página

### 1. Editar el contenido principal
Abre el archivo `src/App.tsx` para modificar:
- Nombres de los servicios
- Descripciones de servicios
- Información del equipo de abogados
- Datos de contacto

### 2. Agregar fotos de abogados
En el archivo `src/App.tsx`, busca la sección de `lawyers` y reemplaza las URLs de las imágenes:

```javascript
image: 'https://via.placeholder.com/300x300?text=Dr.+Mendoza'
```

Reemplaza con la URL de tu foto. Puedes:
- Subir fotos a un servicio como Imgur, Cloudinary o tu propio servidor
- Usar URLs de imágenes en línea

### 3. Personalizar colores
En `src/App.css`, modifica las variables de color en la sección `:root`:
- `--primary-color`: Color principal (actualmente azul oscuro)
- `--secondary-color`: Color secundario
- `--accent-color`: Color de énfasis (actualmente naranja)

### 4. Cambiar información de contacto
En `src/App.tsx`, busca la sección "Contact Section" y actualiza:
- Dirección
- Teléfono
- Email
- Horario de atención

## Cómo ejecutar localmente

```bash
cd /home/ubuntu/asistencia-juridica
npm run dev
```

Luego abre http://localhost:5173 en tu navegador.

## Cómo desplegar en Vercel

1. Sube el proyecto a GitHub
2. Ve a https://vercel.com
3. Conecta tu repositorio de GitHub
4. Vercel desplegará automáticamente

## Características

✅ Diseño responsivo (funciona en celular, tablet y desktop)
✅ Secciones editables
✅ Soporte para fotos
✅ Formulario de contacto
✅ Navegación fluida
✅ Estilos profesionales

## Estructura de archivos

```
asistencia-juridica/
├── src/
│   ├── App.tsx          (Contenido principal)
│   ├── App.css          (Estilos de componentes)
│   ├── index.css        (Estilos globales)
│   └── main.tsx
├── public/              (Archivos estáticos)
├── package.json
└── vite.config.ts
```

## Soporte

Para más información sobre React y Vite, visita:
- https://react.dev
- https://vite.dev

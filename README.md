# MoviCampus

## Plataforma web de movilidad universitaria

MoviCampus es una aplicación web desarrollada como MVP para facilitar la consulta y gestión de información relacionada con el transporte universitario.

La solución permite a los estudiantes consultar rutas, horarios y alternativas de transporte, mientras que el usuario administrador puede gestionar la información de rutas y horarios.

---

## Objetivo

Desarrollar una interfaz web que facilite a los estudiantes la consulta y organización de información sobre el transporte universitario mediante una experiencia clara, sencilla y responsive.

Esta versión corresponde a la implementación frontend del prototipo desarrollado previamente en Figma.

---

## Tecnologías utilizadas

- React
- Vite
- TypeScript
- CSS
- Vitest
- React Testing Library
- Git
- GitHub
- Vercel

---

## Funcionalidades

### Estudiante

- Registro de usuario.
- Inicio de sesión.
- Búsqueda de rutas por origen y destino.
- Filtrado por tipo de transporte.
- Filtrado por disponibilidad.
- Consulta del detalle de las rutas.
- Visualización de paradas.
- Consulta de horarios.
- Gestión de rutas favoritas.
- Navegación entre las diferentes pantallas del MVP.

### Administrador

- Creación de rutas.
- Edición de rutas.
- Activación y desactivación de rutas.
- Eliminación de rutas.
- Creación de horarios.
- Eliminación de horarios.
- Visualización de información básica de rutas y horarios.

---

## Historias de usuario implementadas

| Código | Historia de usuario | Estado |
|---|---|---|
| HU-01 | Registro | Implementada |
| HU-02 | Login | Implementada |
| HU-03 | Buscar transporte | Implementada |
| HU-04 | Consultar rutas | Implementada |
| HU-05 | Consultar horarios | Implementada |
| HU-06 | Filtrar alternativas | Implementada |
| HU-07 | Gestionar rutas y horarios | Implementada |
| HU-08 | Gestionar favoritos | Implementada |

---

## Estructura del proyecto

```text
src/
├── app/
├── components/
│   ├── Button/
│   └── RouteCard/
├── data/
├── hooks/
├── pages/
│   ├── AdminDashboard/
│   ├── Dashboard/
│   ├── Login/
│   ├── Register/
│   ├── RouteDetail/
│   └── Schedules/
├── services/
├── styles/
├── tests/
├── types/
├── App.tsx
└── main.tsx
```

### Organización

- **components/**: componentes reutilizables de la interfaz.
- **pages/**: pantallas principales de MoviCampus.
- **data/**: datos utilizados por el MVP frontend.
- **types/**: definiciones y tipos de TypeScript.
- **styles/**: estilos globales y tokens de diseño.
- **hooks/**: espacio destinado a lógica reutilizable mediante hooks.
- **services/**: espacio destinado a la comunicación con APIs o servicios externos.
- **tests/**: configuración y elementos generales relacionados con las pruebas.
- **App.tsx**: componente principal que controla la navegación de la aplicación.
- **main.tsx**: punto de entrada de la aplicación.

---

## Diseño

La implementación frontend se desarrolló tomando como referencia el prototipo de alta fidelidad creado previamente en Figma.

Se conservaron los principales lineamientos definidos durante la etapa de diseño:

- Paleta de colores.
- Tipografías.
- Espaciados.
- Radios de borde.
- Botones.
- Tarjetas.
- Estados de disponibilidad.
- Diseño responsive.

Los principales valores visuales están centralizados mediante tokens de diseño.

---

## Pruebas automatizadas

El proyecto utiliza **Vitest** y **React Testing Library** para realizar pruebas automatizadas sobre componentes y funcionalidades principales.

### Resultados actuales

- **18 pruebas automatizadas.**
- **18 pruebas aprobadas.**
- **4 archivos de pruebas.**

### Cobertura

| Métrica | Resultado |
|---|---:|
| Statements | 87.75 % |
| Branches | 86.11 % |
| Functions | 100 % |
| Lines | 87.75 % |

### Ejecutar pruebas

```bash
npm run test:run
```

### Ejecutar pruebas con cobertura

```bash
npm run coverage
```

---

## Instalación

### Requisitos

- Node.js
- npm
- Git

### Clonar el repositorio

```bash
git clone https://github.com/DannielHoyos/MoviCampus.git
```

Entrar al proyecto:

```bash
cd MoviCampus
```

Instalar dependencias:

```bash
npm install
```

---

## Ejecución en desarrollo

Para iniciar el proyecto localmente:

```bash
npm run dev
```

Vite iniciará el servidor de desarrollo y mostrará la dirección local disponible.

---

## Construcción para producción

Para comprobar la compilación del proyecto:

```bash
npm run build
```

---

## Control de versiones

El proyecto utiliza Git y GitHub para el control de versiones.

Ramas principales utilizadas:

```text
main
danniel
```

- **main**: rama principal del proyecto.
- **danniel**: rama individual de desarrollo.

Los cambios del proyecto se registran mediante commits.

---

## Repositorio

Repositorio oficial:

https://github.com/DannielHoyos/MoviCampus

---

## Despliegue

La aplicación frontend está desplegada en Vercel.

URL de la aplicación:

https://movi-campus.vercel.app

El despliegue permite acceder al MVP desde un entorno web público sin necesidad de ejecutar el proyecto localmente.

---

## Alcance actual

Esta versión corresponde a un **MVP frontend funcional**.

La aplicación utiliza datos locales/mock para representar la información de rutas y horarios. No se implementa actualmente una base de datos ni un backend productivo.

El proyecto está enfocado en la materialización del prototipo de MoviCampus mediante React, Vite y TypeScript, incluyendo navegación, formularios, filtros, componentes reutilizables y pruebas automatizadas.

---

## Estado del proyecto

**MVP frontend funcional y desplegado.**
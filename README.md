# TalentPulse 🚀

**Plataforma de Evaluación de Desempeño 180°**

Para empresas de software que necesitan medir y mejorar el desempeño de sus equipos, TalentPulse es una plataforma web que centraliza competencias, KPIs y reportes, facilitando decisiones de talento basadas en datos.

## Stack técnico

- **Frontend:** React 18 + Vite + Tailwind CSS v4
- **Backend:** Firebase (Firestore + Authentication)
- **Iconos:** Phosphor Icons
- **Ruteo:** React Router v6

## Funcionalidades MVP

- ✅ Login por roles (Admin, Evaluador, Colaborador)
- ✅ Gestión de colaboradores (CRUD)
- ✅ Formulario de evaluación configurable (KPIs, Competencias, Habilidades)
- ✅ Evaluación 180° (líder + autoevaluación)
- ✅ Dashboard con KPIs y métricas visuales
- ✅ Reporte individual con semáforo y recomendaciones IA
- ✅ Exportación a PDF (UI preparada)

## Estructura del proyecto

```
src/
├── components/        # Layout, Navbar, ProtectedRoute
├── context/           # AuthContext (Firebase Auth + roles)
├── pages/
│   ├── auth/          # Login, Register
│   ├── dashboard/     # Dashboard principal con KPIs
│   ├── colaboradores/ # CRUD de colaboradores
│   ├── evaluaciones/  # Formulario de evaluación 180°
│   └── reportes/      # Reporte individual con semáforo
└── services/          # Configuración de Firebase
```

## Ramas

| Rama | Propósito |
|------|-----------|
| `main` | Producción / entregable |
| `develop` | Desarrollo activo |

Workflow: `develop` → `feature/*` → PR a `develop` → PR a `main`

## Instalación local

```bash
git clone git@github.com:jeikson/talentpulse.git
cd talentpulse
npm install
npm run dev
```

## ⚠️ Configurar Firebase

1. Crea un proyecto en [Firebase Console](https://console.firebase.google.com)
2. Habilita **Authentication** (Email/Password)
3. Habilita **Firestore Database**
4. Copia la configuración de tu app web en `src/services/firebase.js`

---

Desarrollado como parte del programa **Retos de Innovación Empresarial UPB–SAPIENCIA 2026** con **Prevalentware**.

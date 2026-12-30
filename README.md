# Patitas al Refugio — E2E & Auth Automation

Suite de pruebas end-to-end para **Patitas al Refugio** (Angular + Vercel), construida con **Playwright**, **TypeScript** y **Page Object Model (POM)**. Cubre autenticación, casos negativos de login y control de acceso 
por roles (invitado, usuario estándar y administrador).

## Cobertura actual
- **Setup de sesión (`tests/auth.setup.ts`)**: genera y reutiliza `storageState` separado para usuario estándar (`playwright/.auth/user.json`) y administrador (`playwright/.auth/admin.json`).
- **Autenticación (`tests/auth.spec.ts`)**: camino feliz hacia `/publicaciones` y 4 casos negativos (contraseña inválida por mail/usuario, mail inexistente y usuario inexistente), aislados de sesión previa.
- **Guards de usuario e invitado (`tests/guards.spec.ts`)**: bloqueo de rutas protegidas sin sesión, acceso permitido con sesión de usuario y denegación en rutas de administración.
- **Guards de administrador (`tests/guards-admin.spec.ts`)**: validación de acceso a `/admin-panel` y `/estadisticas`.

## Estructura del proyecto
```text
patitas-al-refugio-automation/
├── pages/
│   └── login.page.ts
├── playwright/
│   └── .auth/              # ignorado en git (user.json, admin.json)
├── tests/
│   ├── auth.setup.ts
│   ├── auth.spec.ts
│   ├── guards.spec.ts
│   └── guards-admin.spec.ts
├── playwright.config.ts
└── package.json

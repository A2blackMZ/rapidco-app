## 📁 Structure du frontend
```bash
front-next/
├── app/
│   ├── dashboard/
│   │   └── page.tsx
│   ├── documents/
│   │   └── page.tsx
│   ├── extensions/
│   │   └── page.tsx
│   ├── facdev/
│   │   └── page.tsx
│   ├── home/
│   │   └── page.tsx
│   ├── impex/
│   │   └── page.tsx
│   ├── notifications/
│   │   └── page.tsx
│   ├── pilotage/
│   │   └── page.tsx
│   ├── profile/
│   │   └── page.tsx
│   ├── reset-password/
│   │   └── page.tsx
│   ├── search/
│   │   └── page.tsx
│   ├── settings/
│   │   └── page.tsx
│   ├── signin/
│   │   └── page.tsx
│   ├── signup/
│   │   └── page.tsx
│   ├── tresorerie/
│   │   └── page.tsx
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Header/
│   ├── Navbar/
│   ├── Sidebar/
│   ├── Content/
│   ├── Layout/
│   ├── theme-provider.tsx
│   └── ui/
│       ├── accordion/
│       ├── toast/
│       ├── alert/
│       ├── button/
│       └── ... (autres composants shadcn/ui)
├── contexts/
│   └── AuthContext.tsx
├── hooks/
│   ├── use-mobile.tsx
│   └── use-toast.tsx
├── lib/
│   ├── api.ts
│   └── utils.ts
├── public/
├── styles/
│   └── global.css
├── types/
│   └── directory.ts
├── components.json
├── middleware.ts
├── next-env.d.ts
├── next.config.mjs
├── package-lock.json
├── package.json
├── pnpm-lock.yaml
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json

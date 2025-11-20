# Netlify-yə Deploy Etmək

## Metod 1: Netlify CLI ilə (Ən asan)

### 1. Netlify CLI quraşdırın:
```bash
npm install -g netlify-cli
```

### 2. Build edin:
```bash
npm install
npm run build
```

### 3. Netlify-yə login olun:
```bash
netlify login
```

### 4. Deploy edin:
```bash
netlify deploy --prod
```

---

## Metod 2: Netlify Website-dən (Drag & Drop)

### 1. Build edin:
```bash
npm install
npm run build
```

### 2. Netlify-yə daxil olun:
- https://app.netlify.com/ saytına gedin
- "Add new site" → "Deploy manually" seçin
- `dist` qovluğunu sürükləyib buraxın

---

## Metod 3: GitHub ilə (Avtomatik)

### 1. GitHub-a push edin
### 2. Netlify-də:
- "Add new site" → "Import an existing project"
- GitHub-ı seçin
- Repository-ni seçin
- Build settings:
  - Build command: `npm run build`
  - Publish directory: `dist`
- "Deploy site" düyməsini basın

---

## Build əmrləri:

```bash
# Dependencies quraşdır
npm install

# Production build
npm run build

# Build `dist` qovluğunda yaranacaq
```

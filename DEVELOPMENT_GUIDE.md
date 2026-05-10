# Traveloop Development Guide

## 🚀 Getting Started

### System Requirements
- Node.js 18.0 or higher
- npm 9+ or yarn 3.6+
- Git
- Code editor (VS Code recommended)

### Installation Steps

#### 1. Clone/Navigate to Project
```bash
cd "c:\Users\kanis\OneDrive\Attachments\Desktop\odoo"
```

#### 2. Install Dependencies
```bash
npm install
```

#### 3. Start Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

#### 4. Build for Production
```bash
npm run build
npm start
```

## 📁 Project Structure Guide

### Adding a New Page

1. Create folder: `src/app/new-page/`
2. Create file: `src/app/new-page/page.tsx`
3. Use PageTransition wrapper:

```typescript
import { PageTransition } from "@/components/layout/PageTransition";

export default function NewPage() {
  return (
    <PageTransition>
      {/* Your content here */}
    </PageTransition>
  );
}
```

4. Add to Sidebar: Update `src/components/layout/Sidebar.tsx`

### Adding a New Component

1. Create folder: `src/components/feature-name/`
2. Create file: `src/components/feature-name/ComponentName.tsx`
3. Add `"use client"` directive if needed
4. Export component:

```typescript
"use client";
import { motion } from "framer-motion";
import { Icon } from "lucide-react";

interface ComponentProps {
  // Define props
}

export function ComponentName({ ...props }: ComponentProps) {
  return <div>{/* Component content */}</div>;
}
```

## 🎨 Styling Guide

### Using Tailwind CSS

All styling uses Tailwind CSS utility classes:

```typescript
// Container
<div className="glass-panel p-6 rounded-3xl">

// Grid layout
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

// Text
<h1 className="text-4xl font-bold text-white">Title</h1>

// Interactive
<button className="bg-primary hover:bg-primary/90 transition-colors">
  Button
</button>
```

### Available Utilities

```
.glass              - Transparent glass effect
.glass-panel        - Opaque glass panel
.text-gradient      - Gradient text
.neon-border        - Glow effect border
```

### Custom Colors

```
Primary:   from-primary to-secondary    (#a855f7 to #06b6d4)
Success:   text-green-400               (#10b981)
Warning:   text-yellow-400              (#f59e0b)
Error:     text-red-400                 (#ef4444)
```

## ✨ Animation Guide

### Using Framer Motion

```typescript
import { motion } from "framer-motion";

// Simple animation
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>

// With delay
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 0.2 }}
>
  Content
</motion.div>

// Hover animation
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Button
</motion.button>
```

### Animation Patterns Used

1. **Fade In**: `opacity: 0 → 1`
2. **Slide In**: `x/y: position → 0`
3. **Scale**: `scale: 0.9 → 1`
4. **Staggered**: `delay: index * 0.1`

## 📊 Adding Data/Mock Data

### Mock Data Pattern

```typescript
// At top of component
const mockData = [
  { id: 1, title: "Item 1", value: 100 },
  { id: 2, title: "Item 2", value: 200 },
];

// In component
{mockData.map((item) => (
  <div key={item.id}>{item.title}</div>
))}
```

### Converting to Real Data

Replace mock data with:

```typescript
const { data: items, isLoading } = useFetch('/api/items');

if (isLoading) return <LoadingSpinner />;

{items.map((item) => (
  <div key={item.id}>{item.title}</div>
))}
```

## 🔄 Working with APIs

### API Call Pattern

```typescript
const [data, setData] = useState(null);
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);

useEffect(() => {
  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/endpoint');
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  
  fetchData();
}, []);
```

## 🧪 Testing Components

### Props Testing

```typescript
// Test with different props
<Component title="Test" isActive={true} />
<Component title="Test" isActive={false} />
```

### Responsive Testing

Use browser DevTools to test:
- Mobile (375px)
- Tablet (768px)
- Desktop (1024px)
- Wide (1280px+)

## 🐛 Debugging

### Common Issues

1. **Module not found**
   - Check import paths
   - Verify file exists
   - Use @/ alias for src imports

2. **TypeScript errors**
   - Add proper types to props
   - Import interfaces
   - Check function signatures

3. **Styling not applied**
   - Check class names (no typos)
   - Verify Tailwind is processing file
   - Clear browser cache

4. **Animations not working**
   - Ensure "use client" directive
   - Check Framer Motion imports
   - Verify animate props

### Debug Tools

```typescript
// Console logging
console.log('Debug:', variable);

// React DevTools
// Install React DevTools browser extension

// Tailwind CSS IntelliSense
// Install Tailwind CSS IntelliSense VS Code extension
```

## 📦 Installing New Packages

```bash
npm install package-name
npm install -D package-name  # Dev dependency
```

Current dependencies are sufficient for the project.

## 🚀 Deployment

### Vercel Deployment (Recommended)

1. Push to GitHub
2. Connect repository on vercel.com
3. Deploy automatically

```bash
npm install -g vercel
vercel
```

### Manual Deployment

```bash
npm run build
# Deploy the .next folder
```

## 📋 Code Style Guidelines

### Naming Conventions

```typescript
// Components: PascalCase
function WelcomePanel() {}
export function AgentSystem() {}

// Variables/functions: camelCase
const isLoading = false;
const handleClick = () => {};

// Constants: UPPER_SNAKE_CASE
const MAX_ITEMS = 10;

// Types/Interfaces: PascalCase
interface ComponentProps {}
type AuthStatus = 'loading' | 'success' | 'error';
```

### File Organization

```typescript
// 1. Imports
import { useState } from "react";
import { motion } from "framer-motion";
import { Icon } from "lucide-react";

// 2. Types/Interfaces
interface ComponentProps {
  title: string;
  isActive?: boolean;
}

// 3. Mock Data
const mockData = [];

// 4. Component
export function ComponentName(props: ComponentProps) {
  const [state, setState] = useState();
  
  return <div>Content</div>;
}
```

## ✅ Pre-Commit Checklist

Before committing code:

- [ ] No console.log statements
- [ ] No unused imports
- [ ] TypeScript compiles without errors
- [ ] Responsive design tested
- [ ] Animations smooth
- [ ] Accessibility check
- [ ] Component props documented

## 🎯 Performance Tips

1. **Memoization**
   ```typescript
   const Component = memo(function Component(props) {
     return <div>{props.title}</div>;
   });
   ```

2. **Code Splitting**
   ```typescript
   const Heavy = dynamic(() => import('./Heavy'));
   ```

3. **Image Optimization**
   ```typescript
   import Image from "next/image";
   <Image src="/pic.jpg" alt="pic" width={400} height={300} />
   ```

4. **Lazy Loading**
   ```typescript
   const LazyComponent = dynamic(() => import('./Component'), {
     loading: () => <Skeleton />,
   });
   ```

## 📚 Resources

### Documentation
- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [TypeScript](https://www.typescriptlang.org/docs/)

### Tools
- [VS Code](https://code.visualstudio.com/)
- [Chrome DevTools](https://developer.chrome.com/docs/devtools/)
- [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss)

## 🤝 Contributing

1. Create a new branch: `git checkout -b feature/your-feature`
2. Make changes
3. Test thoroughly
4. Commit: `git commit -m "Add feature"`
5. Push: `git push origin feature/your-feature`
6. Create pull request

## 📞 Support

For issues or questions:
1. Check the documentation
2. Review existing components for patterns
3. Check console for errors
4. Review TypeScript types

---

**Happy coding! 🚀**

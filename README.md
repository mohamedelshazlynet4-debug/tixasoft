# تيكساسوفت - موقع شركة تداول التطبيقات الرقمية

موقع ويب حديث ومتجاوب لشركة تيكساسوفت، يتضمن واجهة معرض الشركة ومتجر مخصص للعناصر الرقمية لصوفيا شات.

## المميزات

### واجهة الشركة
- **تصميم حديث**: جمالية تقنية متطورة مع أجواء اجتماعية
- **معرض المنتجات**: عرض التطبيقات الجاهزة
- **تخطيط متجاوب**: محسن لجميع الأجهزة
- **رسوم متحركة سلسة**: تفاعلات مدعومة بـ Framer Motion
- **دعم كامل للعربية**: تخطيط RTL وخطوط عربية حديثة

### المتجر
- **شبكة المنتجات**: عناصر رقمية وهدايا لصوفيا شات
- **سلة التسوق**: وظائف سلة كاملة مع إدارة الكمية
- **تكامل الدفع**: نظام دفع جاهز مع Stripe
- **تجربة مستخدم ودية**: واجهة بسيطة وبديهية

## Tech Stack

- **Frontend**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Payment**: Stripe (integration ready)
- **TypeScript**: Full type safety

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run development server**
   ```bash
   npm run dev
   ```

3. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
tixasoft-website/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   ├── marketplace/       # Marketplace section
│   │   └── globals.css        # Global styles
│   └── components/            # React components
│       ├── Header.tsx         # Navigation header
│       ├── Hero.tsx           # Hero section
│       ├── Portfolio.tsx      # Apps portfolio
│       ├── About.tsx          # About section
│       ├── Footer.tsx         # Site footer
│       └── marketplace/       # Marketplace components
├── public/                    # Static assets
└── package.json              # Dependencies
```

## Key Components

### Main Pages
- **Home Page**: Corporate interface with hero, portfolio, and about sections
- **Marketplace**: Sofia Chat digital items store with cart functionality

### Features
- **Responsive Design**: Mobile-first approach
- **Modern Animations**: Smooth transitions and effects
- **Shopping Cart**: Add/remove items, quantity management
- **Payment Ready**: Stripe integration structure in place

## Customization

### Colors & Branding
Edit `tailwind.config.js` to customize the color scheme:
```javascript
colors: {
  primary: { /* Your brand colors */ },
  accent: { /* Accent colors */ }
}
```

### Content
- Update product data in `src/components/marketplace/ProductGrid.tsx`
- Modify portfolio apps in `src/components/Portfolio.tsx`
- Edit company information in `src/components/About.tsx`

## Payment Integration

The shopping cart is ready for Stripe integration. To complete the setup:

1. Install Stripe dependencies (already included)
2. Add your Stripe keys to environment variables
3. Implement the checkout logic in `ShoppingCart.tsx`

## Deployment

This Next.js application can be deployed to:
- **Vercel** (recommended)
- **Netlify**
- **AWS Amplify**
- **Any Node.js hosting**

## License

© 2024 Tixasoft. All rights reserved.
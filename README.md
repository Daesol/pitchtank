# PitchTank - Pitch Perfect Every Time

A modern Next.js application for creating compelling pitches that captivate investors, win clients, and drive results.

## 🚀 Features

- **Smart Templates**: Pre-built templates for different industries and pitch types
- **Practice Mode**: Record and review your pitches to improve delivery
- **Analytics**: Track engagement and get insights on your pitch performance
- **Modern UI**: Beautiful, responsive design with Tailwind CSS
- **TypeScript**: Full type safety and better developer experience
- **Vercel Optimized**: Configured for seamless deployment on Vercel

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Geist Sans & Geist Mono
- **Deployment**: Vercel
- **Linting**: ESLint

## 🏃‍♂️ Getting Started

### Prerequisites

- Node.js 18.18.0 or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd pitchtank
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📜 Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build the application for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues automatically
- `npm run type-check` - Run TypeScript type checking
- `npm run preview` - Build and preview production build locally

## 🚀 Deployment on Vercel

This project is optimized for Vercel deployment:

### Option 1: Deploy with Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

### Option 2: Deploy via Vercel Dashboard

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel will automatically detect Next.js and deploy

### Vercel Configuration

The project includes a `vercel.json` file with optimized settings:
- Node.js 20.x runtime for API functions
- Security headers
- Optimized build settings

## 🎨 Customization

### Styling
- Modify `src/app/globals.css` for global styles
- Use Tailwind CSS classes for component styling
- Customize the color scheme in `tailwind.config.js`

### Content
- Update `src/app/layout.tsx` for metadata and global layout
- Modify `src/app/page.tsx` for the homepage content
- Add new pages in the `src/app/` directory

## 📁 Project Structure

```
pitchtank/
├── src/
│   └── app/
│       ├── globals.css
│       ├── layout.tsx
│       └── page.tsx
├── public/
├── next.config.ts
├── vercel.json
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -m 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Check the documentation
- Contact the development team

---

Built with ❤️ using Next.js and deployed on Vercel.

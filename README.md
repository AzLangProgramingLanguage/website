# AzLang 🇦🇿

**A modern, type-safe, and developer-friendly programming language with Azerbaijani syntax.**

AzLang is a contemporary programming language designed to make coding accessible in Azerbaijani. Combining the best features of modern languages like Rust and Zig with an intuitive, Azerbaijani-first syntax, AzLang enables developers to build robust and performant applications.

## ✨ Features

- **🔒 Type Safety** - Strong type system to catch errors early and ensure code reliability
- **⚡ High Performance** - Optimized code execution and fast runtime
- **👨‍💻 Developer Friendly** - Clear, intuitive syntax that's easy to learn and use
- **🌟 Modern Syntax** - Best practices from contemporary programming languages
- **🇦🇿 Native Azerbaijani** - Write code in your native language
- **🌍 Cross-Platform** - Build applications for multiple platforms

## 📚 Documentation

Complete documentation and learning resources are available at the website:

- **[Getting Started](/)** - Introduction to AzLang
- **[Tutorials](/tutorials)** - Step-by-step guides for beginners
- **[Documentation](/docs)** - Full language reference including:
  - Variables and Types
  - Conditionals
  - Functions
  - Objects and Data Structures
  - Arrays
  - Time and Date Handling
  - Text Processing
- **[Blog](/blogs)** - Articles, updates, and technical deep-dives
- **[Download](/download)** - Get AzLang and tooling

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ (for development server)
- npm or yarn

### Installation

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The website will open at `http://localhost:5173`

### Building

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## 🏗️ Project Structure

```
src/
├── routes/                  # Page routes and API endpoints
│   ├── +page.svelte        # Homepage
│   ├── about/              # About page
│   ├── blogs/              # Blog posts
│   ├── docs/               # Documentation pages
│   ├── tutorials/          # Tutorial pages
│   └── api/                # API endpoints
├── components/             # Reusable Svelte components
├── lib/                    # Utility functions and shared code
│   └── server/             # Server-side code
└── app.css                 # Global styles
```

## 🛠️ Technology Stack

- **[SvelteKit](https://kit.svelte.dev/)** - Full-stack web framework
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Drizzle ORM](https://orm.drizzle.team/)** - TypeScript ORM
- **[Vite](https://vitejs.dev/)** - Lightning-fast build tool

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm run preview` - Preview production build
- `npm run check` - Run type checking and Svelte validation
- `npm run format` - Format code with Prettier
- `npm run lint` - Lint and check code quality
- `npm run db:push` - Push database schema changes
- `npm run db:generate` - Generate database migrations
- `npm run db:migrate` - Run database migrations
- `npm run db:studio` - Open Drizzle Studio

## 🤝 Contributing

We welcome contributions to AzLang! Whether it's:
- Bug reports and feature requests
- Documentation improvements
- Code contributions
- Feedback on language design

Please feel free to open issues, discussions, or pull requests to help improve AzLang.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

## 🌟 About AzLang

AzLang is more than just a programming language—it's a cultural initiative to bring technology into the Azerbaijani language. Built from the ground up with custom AST, transpiler, validator, and core components, AzLang demonstrates that powerful, modern programming languages can be created with local languages in mind.

Our goal is to:
1. Make programming more accessible in Azerbaijani
2. Encourage creative problem-solving among developers
3. Preserve and promote Azerbaijani culture in technology
4. Build a supportive community of developers

---

**Ready to get started?** Check out [the website](/) for tutorials, documentation, and more!

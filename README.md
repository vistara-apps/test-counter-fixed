# Magical Counter - Base Mini App

A beautiful, magical counter application built with Next.js 15, React 19, and OnchainKit for Base.

## Features

- ✨ Magical gradient theme with silver accents
- 🎨 Multiple blockchain themes (Celo, Solana, Base, Coinbase)
- 📱 Mobile-first responsive design
- 🔵 Built on Base with OnchainKit
- 🎯 Simple and intuitive counter interface
- 🌟 Smooth animations and transitions

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file:
```bash
cp .env.local.example .env.local
```

3. Add your OnchainKit API key to `.env.local`

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Theme Support

The app supports multiple themes via URL parameter:
- Default: `/?theme=default` (magical gradient)
- Celo: `/?theme=celo`
- Solana: `/?theme=solana`
- Base: `/?theme=base`
- Coinbase: `/?theme=coinbase`

Visit `/theme-preview` to see all themes.

## Tech Stack

- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- OnchainKit
- Lucide React Icons

## License

MIT

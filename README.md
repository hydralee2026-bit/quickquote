# QuickQuote - Contractor Estimate Generator

Professional quote generator for small contractors, tradespeople, and service professionals.

## Features

- **Mobile-First Design** - Create estimates from any device
- **Trade-Specific Templates** - Built for Handyman, Electrician, Plumber, and HVAC professionals
- **Quick Input Form** - Customer info, job description, line items, and automatic tax calculation
- **Quote Export** - Generate quotes ready to send to clients
- **Template System** - Save and reuse your most common quote formats
- **Dashboard** - View all your quotes and templates in one place

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- LocalStorage for data persistence (MVP)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd ~/Projects/quickquote
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Creating a Quote

1. Click "New Quote" in the navigation
2. Select your trade (Handyman, Electrician, Plumber, or HVAC)
3. Enter customer information
4. Add job description
5. Add line items (labor and materials)
6. Adjust tax rate if needed
7. Click "Save Quote" or "Export Quote"

### Using Templates

1. Create a new quote with your standard line items
2. Check "Save as template" and give it a name
3. Later, go to Dashboard → Templates
4. Click the copy icon to create a new quote from a template

## Pricing (MVP Scope - Demo)

- $9.99/month or $99/year
- For MVP, all features are free to use

## Roadmap

- [ ] Real PDF generation with @react-pdf/renderer
- [ ] User authentication
- [ ] Email quotes directly
- [ ] Accept payments via Stripe
- [ ] Trade-specific line item templates
- [ ] Client portal

## License

MIT

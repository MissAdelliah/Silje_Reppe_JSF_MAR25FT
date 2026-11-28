# ShopIT

ShopIT is a responsive e-commerce website developed as part of my
JavaScript Frameworks course assignment at Noroff.

The application allows users to browse products, search, filter and
sort the catalogue, view product details, manage their shopping cart
and complete a simulated checkout.

## Live Website

[Visit ShopIT](https://shopit-by-silje.vercel.app/)

## Features

- Dynamic product catalogue using the Noroff Online Shop API v2
- Live product search with clickable search suggestions
- Category filtering based on grouped API tags
- Sorting by price, rating and alphabetical order
- Adjustable three-column and four-column desktop product grids
- Responsive two-column mobile product grid
- Pagination with 12 products on desktop and 8 on mobile
- Dynamic discount percentages and discounted pricing
- Individual product pages with descriptions, tags and customer reviews
- Rating summaries and dynamic rating distribution
- Expandable product descriptions
- Quick add-to-cart functionality from product cards
- Persistent shopping cart using Zustand and LocalStorage
- Adjustable product quantities and item removal
- Dynamic cart totals and discount calculations
- Shopping bag animation, as a part of my design and on mobile quantity indicator to show for brief and accessibility across devices
- Empty cart state
- Simulated checkout with validated customer information
- Order confirmation displaying purchased products
- Automatic cart clearing after successful checkout
- Contact form with schema-based validation
- Required field indicators and inline validation messages
- Toast notifications for customer interactions
- Loading indicators, API error handling and retry functionality
- Responsive navigation with an animated hamburger menu
- Horizontally scrollable mobile category navigation
- Animated promotional banner with dynamic sale percentages
- Seasonal snowfall effect i was in a christmas mood
- Reduced-motion support
- Return Policy, Terms & Conditions and custom 404 page

## Tech Stack

| Technology      | Purpose                            |
| --------------- | ---------------------------------- |
| React           | Component-based user interface     |
| TypeScript      | Type safety                        |
| Vite            | Development and build tooling      |
| React Router    | Client-side navigation             |
| TanStack Query  | API fetching and caching           |
| Zustand         | Shopping cart and persistent state |
| React Hook Form | Form management                    |
| Zod             | Schema validation                  |
| React Hot Toast | Notifications                      |
| CSS Modules     | Component-specific styling         |
| ESLint          | Code quality                       |

## Architecture

ShopIT is built as a Single-Page Application (SPA).

The project uses a component-based architecture with separation
between the user interface, API services, state management,
types and reusable utility functions.

I chose React with Vite because the assignment focuses on a
client-side application using an existing REST API. Next.js was
considered, but its server-side features were not necessary
for the scope of this project.

## Design

The website was designed in Figma with a focus on a minimal,
consistent and user-friendly shopping experience.

The visual identity uses neutral colours, Inter typography
and Material Symbols. CSS design tokens and CSS Modules are
used to maintain consistency throughout the application.

The layout adapts to desktop, tablet and mobile screen sizes.

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/MissAdelliah/Silje_Reppe_JSF_MAR25FT.git
```

Navigate to the project directory:

```bash
cd Silje_Reppe_JSF_MAR25FT
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

No additional API keys or environment variables are required.

## Available Scripts

| Command           | Description                   |
| ----------------- | ----------------------------- |
| `npm run dev`     | Starts the development server |
| `npm run build`   | Creates a production build    |
| `npm run preview` | Previews the production build |
| `npm run lint`    | Checks the code using ESLint  |

## Project Structure

```text
public/
├── favicon.svg
└── robots.txt

src/
├── assets/
├── components/
│   ├── cart/
│   ├── effects/
│   ├── forms/
│   ├── layout/
│   ├── products/
│   ├── search/
│   └── ui/
├── hooks/
├── pages/
├── schemas/
├── services/
├── stores/
├── styles/
├── types/
├── utils/
├── App.tsx
└── main.tsx
```

## API

Product information is provided by the
[Noroff Online Shop API v2](https://docs.noroff.dev/docs/v2/basic/online-shop).

Base URL:

```text
https://v2.api.noroff.dev
```

| Method | Endpoint           | Purpose                             |
| ------ | ------------------ | ----------------------------------- |
| GET    | `/online-shop`     | Retrieve products                   |
| GET    | `/online-shop/:id` | Retrieve individual product details |

Product categories are organised using the tags provided by the API.

## State Management

Local component state is managed with React hooks.

TanStack Query manages server state, including product fetching,
caching and API request states.

Zustand manages the shopping cart, with LocalStorage persistence
to retain products between page refreshes.

## Form Validation

The contact and checkout forms use React Hook Form and Zod
to manage form inputs, validate data and display error messages.

## Testing

The application has been reviewed through manual functional testing,
responsive testing, ESLint, production builds and Chrome Lighthouse
audits.

## Credits

- Product data and images: [Noroff API](https://docs.noroff.dev/)
- Campaign photography: [Unsplash](https://unsplash.com/)
- Typography: [Inter](https://fonts.google.com/specimen/Inter)
- Icons: [Material Symbols](https://fonts.google.com/icons)

## AI Usage

ChatGPT was used as a supplementary learning and development tool
to support technical understanding, problem-solving, debugging,
implementation and the organisation of project documentation.

Further details are documented in [AI_LOG.md](./AI_LOG.md).

## Author

Silje Reppe

Front-end Development — Noroff

MAR25FT

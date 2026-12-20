# Bar Book
WORK IN PROGRESS

Bar Book is a modern desktop application for managing cocktail recipes, bars, ingredients, glasses, and equipment. It is designed for home bartenders and professionals who want to organize their bar inventory and export stylish bar or preparation menus as PDFs.

# Drinks & Recipes
Organize drinks in infinitely nested folders and subcategories (duplicate folder names on the same level are prevented).
Drag & drop support for predefined preparation steps (SHAKE, STIR, POUR, GARNISH).
Automatic ABV (%) calculation and automatic tagging as alcoholic or non-alcoholic.
Customizable, color-coded labels with auto-completion.
Warning when the total volume of liquid ingredients exceeds the selected glass capacity.

# Ingredients, Glasses & Equipment
Distinction between liquid ingredients (ml/oz with ABV value) and solid ingredients (pcs, without ABV, supporting fractions like 1/2, 3/4).
Lossless unit conversion: When switching between ml and oz in the settings, both values are stored separately to prevent rounding loss (e.g., 10 ml → 0.3 oz → 9 ml).
Support for image URLs as well as local image uploads.

# Bars & Inventory Check
Manage multiple bars with individual inventories (ingredients, glasses, equipment) and drink menus.
Automatic availability check: Drinks with missing ingredients are highlighted with a red warning border and tooltip in both the Bar's Drinks and Available Drinks columns.

# PDF Export
Export as a Bar Menu or Preparation Menu in portrait or landscape orientation.
Customizable export fields (description, image, ABV, labels, ingredients, amounts).
Dedicated export lists for ingredients, glasses, and equipment.

# Customization
Adding custom themes with themes.json:
```JSON
{
    "ocean-breeze": {
        "isDark": false,
        "colors": {
            "bgPrimary": "#eff6ff",
            "bgSecondary": "#dbeafe",
            "bgSurface": "#ffffff",
            "bgHover": "#bfdbfe",
            "textPrimary": "#0f172a",
            "textSecondary": "#475569",
            "accent": "#0284c7",
            "border": "#93c5fd",
            "danger": "#dc2626"
        }
    },
    "default-dark": { "...": "wird beim Start automatisch gesetzt/überschrieben" },
    "default-light": { "...": "wird beim Start automatisch gesetzt/überschrieben" }
}
```

Multilingual interface (English & German).
Local storage via the Tauri backend (load_state / save_state) — all data stays on your device.

# Tech Stack
Frontend: React & Tailwind CSS
Icons: Lucide React
Desktop Framework: Tauri (Rust backend for local persistence)

# Prerequisites
Node.js 20.19+ or 22.12+ (required by Vite 7)
pnpm
Rust & Cargo (required for Tauri)

# Install dependencies
pnpm install

# Start the desktop app in development mode
pnpm tauri dev

# Build for production
pnpm tauri build

# Structure
├── src/
│   └── App.jsx        # Main component incl. views, modals, state management & export logic
├── src-tauri/         # Rust backend (incl. load_state & save_state commands)
├── package.json
└── README.md

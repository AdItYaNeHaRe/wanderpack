# 🏝️ WanderPack 🧳

> A clean, fun travel packing list app built with React — so you never forget your passport again.

---

## 📸 Overview

WanderPack is a lightweight React application that helps travelers build, manage, and track their packing lists before a trip. Add items, set quantities, mark them as packed, sort your list, and hit the road with confidence.

---

## ✨ Features

- ➕ **Add items** with custom quantity (1–20) and description
- ✅ **Mark items as packed** with a checkbox — packed items get a strikethrough
- 🗑️ **Delete individual items** from the list
- 🔃 **Sort items** by input order, alphabetical description, or packed status
- 🧹 **Clear the entire list** with a confirmation prompt
- 📊 **Live packing stats** — see how many items you've packed and your completion percentage
- 🎉 **Completion message** when everything is packed and you're ready to go

---

## 🛠️ Tech Stack

| Technology                                | Purpose                           |
| ----------------------------------------- | --------------------------------- |
| [React](https://react.dev/)               | UI framework                      |
| [Vite](https://vitejs.dev/)               | Build tool & dev server           |
| [Tailwind CSS](https://tailwindcss.com/)  | Utility-first styling             |
| [Google Fonts](https://fonts.google.com/) | Monoton (logo) + Quicksand (body) |

---

## 📁 Project Structure

```
wanderpack/
├── public/
├── src/
│   ├── components/
│   │   ├── App.jsx          # Root component, state management
│   │   ├── Logo.jsx         # App header / title
│   │   ├── Form.jsx         # Add item form
│   │   ├── PackingList.jsx  # Item list + sort + clear actions
│   │   ├── Item.jsx         # Individual list item
│   │   └── Stats.jsx        # Footer stats bar
│   ├── index.css            # Tailwind directives + base reset
│   └── main.jsx             # React DOM entry point
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- npm or yarn

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/wanderpack.git

# 2. Navigate into the project
cd wanderpack

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

---

## 🎨 Design System

The app uses a warm, earthy color palette inspired by travel and adventure:

| Role                | Color      | Hex       |
| ------------------- | ---------- | --------- |
| Header background   | Amber      | `#f4a226` |
| Form background     | Orange     | `#e5771f` |
| List background     | Dark Brown | `#5a3e2b` |
| Stats background    | Teal       | `#76c7ad` |
| Input / Button fill | Cream      | `#ffebb3` |
| Body text           | Brown      | `#5a3e2b` |

Fonts: **Monoton** for the logo, **Quicksand** for all UI text.

---

## 🧩 Component Breakdown

### `App.jsx`

Root component. Owns all state (`items` array) and passes handlers down as props.

### `Logo.jsx`

Renders the decorative `🏝️ Far Away 🧳` heading with the Monoton display font.

### `Form.jsx`

Controlled form with a quantity selector (1–20) and a text input. Submits a new item object on form submit.

### `PackingList.jsx`

Renders the scrollable item grid. Handles client-side sorting (by input order, description, or packed status) and exposes a clear list action.

### `Item.jsx`

Single list item with a checkbox (toggle packed), a label (strikethrough when packed), and a delete button.

### `Stats.jsx`

Footer bar showing total items, packed count, and percentage. Displays a celebration message at 100%.

---

## 📝 License

MIT — free to use, modify, and distribute.

---

## 🙌 Acknowledgements

Built as a personal React learning project.

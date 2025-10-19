# My Portfolio

A **Vite-based React portfolio project** built with **Tailwind CSS**. This project showcases my work, skills, and services using modern frontend technologies.

---

## **Table of Contents**

* [About](#about)
* [Features](#features)
* [Folder Structure](#folder-structure)
* [Components Overview](#components-overview)
* [Installation](#installation)
* [Usage](#usage)
* [Technologies](#technologies)
* [License](#license)

---

## **About**

This portfolio project is designed to highlight my skills, services, and projects. It uses:

* **React** for building UI components
* **Tailwind CSS** for styling
* **Vite** for fast development and build
* **GSAP / Animations** (optional) for interactive UI

---

## **Features**

* Responsive homepage with sections like Hero, About, Services, Works, and Contact
* Reusable UI components (Buttons, NavBar, Footer)
* Project showcase with images and descriptions
* Smooth animations and interactive cursor (optional)
* Easy to extend and maintain

---

## **Folder Structure**

```
my-portfolio/
├─ index.html
├─ package.json
├─ vite.config.js
├─ tailwind.config.js
├─ postcss.config.js
├─ .eslintrc.cjs
├─ .gitignore
├─ src/
│  ├─ assets/
│  │  └─ images/               # All project images
│  ├─ components/
│  │  ├─ homepage/              # Main homepage sections
│  │  │  ├─ About.jsx
│  │  │  ├─ Contact.jsx
│  │  │  ├─ HeroSection.jsx
│  │  │  ├─ Role.jsx
│  │  │  ├─ Services.jsx
│  │  │  └─ Works.jsx
│  │  └─ ui/                    # Reusable UI components
│  │     ├─ Button.jsx
│  │     ├─ Cursor.jsx
│  │     ├─ Footer.jsx
│  │     ├─ Heading.jsx
│  │     ├─ HeadingSVG.jsx
│  │     ├─ NavBar.jsx
│  │     ├─ Projects.jsx
│  │     └─ ServiceUi.jsx
│  ├─ lib/
│  │  ├─ App.jsx                # Main app component
│  │  └─ data.js                # Data for projects, services, etc.
│  └─ main.jsx                  # Entry point for Vite
└─ index.css                    # Global CSS (Tailwind utilities)
```

---

## **Components Overview**

### **Homepage Sections (`components/homepage`)

**

* **HeroSection.jsx** – Landing section with your name and introduction
* **About.jsx** – About me section
* **Services.jsx** – Services offered with cards
* **Works.jsx** – Project showcase section
* **Contact.jsx** – Contact form or contact info
* **Role.jsx** – Display professional roles

### **Reusable UI Components (`components/ui`)**

* **Button.jsx** – Custom reusable button
* **Cursor.jsx** – Animated cursor
* **Footer.jsx** – Footer section
* **Heading.jsx / HeadingSVG.jsx** – Custom headings or SVG-based headings
* **NavBar.jsx** – Navigation bar
* **Projects.jsx** – Project cards (used in Works)
* **ServiceUi.jsx** – UI for individual service card

---

## **Installation**

1. **Clone the repository:**

```bash
git clone https://github.com/your-username/my-portfolio.git
cd my-portfolio
```

2. **Install dependencies:**

```bash
npm install
```

3. **Start development server:**

```bash
npm run dev
```

---

## **Usage**

* Open `http://localhost:5173` (or the URL shown in terminal)
* Modify components in `src/components` to update content
* Add images in `src/assets/images`

---

## **Technologies**

* **React 18+**
* **Vite**
* **Tailwind CSS**
* **ESLint**
* Optional: **GSAP** for animations

---

## **License**

This project is **open-source** and free to use.

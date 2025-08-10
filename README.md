# Next.js UI Components Library


A collection of reusable, accessible UI components designed specifically for Next.js applications. Built with TypeScript and Storybook.

---

## ✨ Features

- **Next.js Optimized** – SSR-compatible components
- **TypeScript Support** – Fully typed components
- **Storybook Documentation** – Interactive playground


---

## 📦 Components

### 1. Input Component
Highly customizable input field with additional features.

**Features:**
- Password visibility toggle
- Clearable input
- Multiple variants (default, outline, filled)
- Responsive sizing

#### Password Input Example

Displays a password input field with a visibility toggle icon.

![Password Input](./public/password.png) 
![Password Input](./public/password-1.png)
#### Text Input Example
![TextInput](./public/text-input.png)
#### number Input Example
![numberinput](./public/number.png)


---

### 2. Toast Notification
Flexible notification system with multiple variants.

**Features:**
- 4 preset types: success, error, warning, info
- Auto-dismiss timer
- Custom positioning
- Smooth animations

![Toast Component](./public/default.png)
![Warning](./public/warning.png)
![Message](./public/message.png)
![Error](./public/error.png)

---

### 3. Sidebar Menu
Responsive navigation sidebar with nested menus.

**Features:**
- Mobile-friendly design
- Nested submenu support
- Keyboard navigable
- Smooth animations

![Sidebar Component](./public/sidebar.png)
![SidebarMenu](./public/sidebarmenu.png)

---

## 🛠️ Installation

```bash
first of all you must do this in terminal: npx create-next-app@latest my-app --typescript
then: cd my-app
then: npx storybook@latest init and npm install @storybook/nextjs

if you want run this project print this: npm run storybook

# Frontend CSS Class Reference

This document describes all the CSS classes available in the Tourism Explorer frontend.

## 🎨 Color Variables

```css
--primary-color: #667eea /* Main purple-blue */ --secondary-color: #764ba2
  /* Dark purple */ --accent-color: #f093fb /* Pink accent */
  --light-bg: #f8f9fa /* Light background */ --dark-text: #2d3436
  /* Dark text */ --gray-text: #636e72 /* Gray text */ --border-color: #dfe6e9
  /* Border color */ --success-color: #00b894 /* Success green */
  --danger-color: #d63031 /* Danger red */ --warning-color: #fdcb6e
  /* Warning yellow */;
```

## 📚 Layout Classes

### Container

- `.container` - Max-width container with padding and margin

### Grid System

- `.grid` - Auto-fill grid with minimum 300px columns
- `.grid-2` - 2-column grid with minimum 400px columns

## 🧭 Navigation

- `.nav-container` - Flex container for navigation buttons
- `.nav-btn` - Navigation button styling
- `.nav-btn.active` - Active navigation button state

## 📋 Forms

- `.form-section` - Section wrapper for forms
- `.form-group` - Individual form field wrapper
- `.search-box` - Search input with buttons container

### Form Elements

- `input` - Standard text input
- `textarea` - Multi-line text input
- `select` - Dropdown select

## 🔘 Buttons

### Button Types

- `.btn` - Base button class
- `.btn-primary` - Primary gradient button
- `.btn-secondary` - Secondary outline button
- `.btn-danger` - Dangerous red button
- `.btn-edit` - Edit/warning button
- `.btn-success` - Success green button
- `.btn-group` - Container for button groups

## 🎴 Cards

- `.card` - Card component with hover effect
- `.card-header` - Card header with gradient
- `.card-body` - Card content area
- `.card-footer` - Card footer with actions

## 📑 Tabs

- `.tabs` - Tab container
- `.tab-button` - Individual tab button
- `.tab-button.active` - Active tab indicator

## 🌐 Language Selector

- `.language-selector` - Language button container
- `.language-btn` - Individual language button
- `.language-btn.active` - Active language button

## 🔍 Search & Query

- `.query-section` - RAG query container
- `.query-input` - Query input area
- `.query-result` - Query result display area

## ⚠️ Alerts

- `.alert` - Base alert styling
- `.alert-success` - Success message (green)
- `.alert-error` - Error message (red)
- `.alert-info` - Info message (blue)

## ⏳ Loading States

- `.loading` - Loading container
- `.spinner` - Animated loading spinner

## 🪟 Modals

- `.modal` - Modal overlay
- `.modal.active` - Active modal state
- `.modal-content` - Modal content wrapper

## 🎯 Typography & Text

- `.header` - Main header section
- `h1, h2, h3, h4, h5, h6` - Heading styles
- `p` - Paragraph styles

## 🚀 Animations

- `@keyframes spin` - Loading spinner animation
- `@keyframes fadeIn` - Fade in animation
- `@keyframes slideUp` - Slide up animation

## 📱 Responsive Design

### Breakpoints

- Desktop: Full width
- Tablet (768px): 2-column layout becomes 1-column
- Mobile (480px): Additional size adjustments

### Responsive Classes

- Grid adjusts automatically
- Navigation becomes vertical on mobile
- Forms become full-width
- Buttons stack vertically

## 🎨 Component Combinations

### Destination Card

```html
<div class="card">
  <div class="card-header">
    <h3>Destination Name</h3>
  </div>
  <div class="card-body">
    <p>Content here</p>
  </div>
  <div class="card-footer">
    <button class="btn btn-edit">✏️ Edit</button>
    <button class="btn btn-danger">🗑️ Delete</button>
  </div>
</div>
```

### Form Example

```html
<div class="form-section">
  <div class="form-group">
    <label>Input Label</label>
    <input type="text" name="field" />
  </div>
  <div class="btn-group">
    <button class="btn btn-primary">Submit</button>
    <button class="btn btn-secondary">Cancel</button>
  </div>
</div>
```

### Query Interface

```html
<div class="query-section">
  <div class="query-input">
    <textarea placeholder="Ask a question..."></textarea>
  </div>
  <button class="btn btn-primary">Submit</button>
  <div class="query-result">
    <h4>Response</h4>
    <p>Result content</p>
  </div>
</div>
```

## 🎨 Customization Guide

### Change Primary Color

Update `--primary-color` in `:root`:

```css
:root {
  --primary-color: #your-color;
}
```

### Add New Button Style

```css
.btn-custom {
  background: linear-gradient(135deg, #color1 0%, #color2 100%);
  color: white;
}

.btn-custom:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}
```

### Create New Component

```css
.my-component {
  background: white;
  border-radius: 12px;
  box-shadow: var(--shadow);
  padding: 1.5rem;
}
```

## 📊 CSS Statistics

- **Total Lines:** 600+
- **CSS Variables:** 11
- **Keyframe Animations:** 3
- **Media Queries:** 3
- **Color Schemes:** Gradient-based modern design

---

For more information, see [README.md](README.md) or [QUICKSTART.md](QUICKSTART.md)

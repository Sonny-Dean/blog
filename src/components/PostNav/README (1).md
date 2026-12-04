# PostNav

The "Previous post" / "Next post" footer at the bottom of each post. The links fade in from the sides, but only once the footer scrolls into view.

This file explains how the scroll-triggered animation works.

---

## How it works

The browser has a built-in tool called **IntersectionObserver**. It watches an element and tells you when it scrolls into view. Using it in React takes three hooks working together: `useState`, `useRef` and `useEffect`.

1. The footer links start invisible.
2. An observer watches the footer.
3. When the footer scrolls into view, React adds a `visible` class to it.
4. The CSS animation is attached to that class, so it runs only once the class is added.

---

## PostNav.jsx

```jsx
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import styles from "./PostNav.module.css";

export default function PostNav({ olderPost, newerPost }) {
  const navRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();   // stop watching; it only needs to run once
        }
      },
      { threshold: 0.5 }           // trigger when half the footer is on screen
    );

    observer.observe(navRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      ref={navRef}
      className={`${styles.postNav} ${visible ? styles.visible : ""}`}
    >
      {olderPost && (
        <Link to={`/posts/${olderPost.slug}`} className={styles.older}>
          ← Previous post
          <span className={styles.postTitle}>{olderPost.title}</span>
        </Link>
      )}
      {newerPost && (
        <Link to={`/posts/${newerPost.slug}`} className={styles.newer}>
          Next post →
          <span className={styles.postTitle}>{newerPost.title}</span>
        </Link>
      )}
    </nav>
  );
}
```

### What each hook does

**`useRef`: a handle on the real HTML element.**
Quick lesson on `useRef`: While `useState` triggers a UI re-render, `useRef` updates silently in the background.  And while `useState` is immutable without the setter function, `useRef` can modify state directly via the .current (e.g., `countRef.current = 1`).  `useRef` is built for directly accessing DOM elements (e.g., `ref={inputRef}`).
The observer needs the actual `<nav>` on the page, not JSX. `ref={navRef}` tells React "once you've put this `<nav>` on the page, store it in `navRef.current`."

**`useState`: something that can change and update the page.**
`visible` starts as `false`. Calling `setVisible(true)` changes it, and React redraws the component, now with the `visible` class added. A plain variable wouldn't work here, because changing a plain variable doesn't make React redraw anything.

**`useEffect`: code that runs after the component appears.**
The observer can't start until the `<nav>` exists on the page, and `useEffect` runs after React has put it there. The `[]` at the end means "run this once, when the component first appears." The `return () => observer.disconnect()` part is cleanup: React runs it when the component is removed, so the observer doesn't keep running after you've left the page.

**The class name line:**
`visible ? styles.visible : ""` means "if `visible` is true, add the `visible` class; otherwise add nothing." It's a short if/else that works inside JSX.

---

## What's going on with `([entry]) => { ... }`

It's two things at once: an **arrow function** with **array destructuring** in its parameter.

### The arrow function

`(something) => { ... }` is a compact way to write a function. These two are equivalent:

```js
function handleChange(entries) {
  // ...
}

const handleChange = (entries) => {
  // ...
};
```

Here, the function is passed directly into `new IntersectionObserver(...)` without being given a name. You're handing the browser instructions: "run this function whenever something you're watching moves into or out of view." A function you pass in for someone else to call later is called a **callback**. The function inside `.map((post) => ...)` is also a callback: `.map()` calls it once for each item.

### What the browser passes in

When the browser calls the function, it gives it an **array** of entries, one for each element the observer is watching that just changed. An observer can watch many elements at once, so the browser always sends a list, even when there's only one item in it.

Each entry is an object describing what happened, such as:

```js
{
  isIntersecting: true,      // is it on screen now?
  intersectionRatio: 0.52,   // how much of it is visible (52%)
  target: <nav>...</nav>,    // which element this entry is about
  // ...and a few more
}
```

### The `[entry]` part

This observer only watches one element, the footer, so the array always has one item. `[entry]` in the parameter is **array destructuring**: it takes the first item out of the array and names it `entry`.

These three versions all do the same thing:

```js
// 1. destructuring in the parameter (what the component uses)
([entry]) => {
  if (entry.isIntersecting) { ... }
}

// 2. destructuring on a separate line
(entries) => {
  const [entry] = entries;
  if (entry.isIntersecting) { ... }
}

// 3. no destructuring at all
(entries) => {
  if (entries[0].isIntersecting) { ... }
}
```

### Curly braces vs. square brackets

- **Curly braces `{ }`** pull values out of an **object** **by name**. `const { slug } = useParams();` takes the property called `slug`.
- **Square brackets `[ ]`** pull values out of an **array** **by position**. `[entry]` takes the first item, whatever it's called.

`const [visible, setVisible] = useState(false)` uses the array version too: `useState` returns an array with two items, the current value and the function to change it, and the square brackets name them by position.

---

## PostNav.module.css (animation parts)

```css
/* hidden until the footer scrolls into view */
.older,
.newer {
  opacity: 0;
}

/* once .visible is added to the nav, the animations run */
.visible .older {
  animation: fadeFromLeft 0.6s ease-out both;
}

.visible .newer {
  animation: fadeFromRight 0.6s ease-out both;
}

@keyframes fadeFromLeft {
  from {
    opacity: 0;
    transform: translateX(-1.5rem);   /* starts a little to the left */
  }
}

@keyframes fadeFromRight {
  from {
    opacity: 0;
    transform: translateX(1.5rem);    /* starts a little to the right */
  }
}

@media (prefers-reduced-motion: reduce) {
  .older,
  .newer {
    opacity: 1;
  }

  .visible .older,
  .visible .newer {
    animation: none;
  }
}
```

`opacity: 0` hides the links until the animation starts. Without it, the links would be visible, disappear the moment the class is added, and then fade back in. The reduced-motion rule sets `opacity: 1`, so people who turned off animations still see the links. Otherwise they'd stay invisible forever.

---

## Why `key={slug}` matters

In `Post.jsx`, the footer is rendered with a key:

```jsx
<PostNav key={slug} olderPost={olderPost} newerPost={newerPost} />
```

Every post uses the same route and the same `<Post />` component. When you click from one post to another, React keeps the same components on the page and only updates their contents. Without a changing key, the footer would never be rebuilt: `visible` would stay `true` and the animation wouldn't run again.

When the key changes, React treats it as a different component, removes the old one and creates a new one. `visible` goes back to `false`, the observer starts watching again, and the animation runs when you scroll down on the new post.

---

## Testing it

Open a long post and watch the footer as you scroll down. It should slide in only when it reaches the screen. On a short post, where the footer is already visible when the page loads, it animates right away. That's expected, since it's already in view.

## The order:
1) Your component function runs. You draw the blueprint. Your code runs from top to bottom and returns JSX, which is only a drawing of the <nav>. Nothing is built yet.
2) React builds the real elements. The crew builds the house from the blueprint. React creates the actual <nav> and puts it on the page.
3) React fills in the ref. Now that the house exists, React writes its address on the card you gave it. ref={navRef} was the blank card, and React writes the real <nav> into navRef.current.
4) React runs your effects. Move-in day. useEffect is your to-do list for after the house is built, like "install a camera on the front porch." Here, that's observer.observe(navRef.current).

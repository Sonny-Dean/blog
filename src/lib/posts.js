import fm from "front-matter";

// Grab every .md file in src/posts as raw text
const files = import.meta.glob("../posts/*.md", {
  // Vite feature that loads every file matching the pattern
  query: "?raw", // ?raw means "give me the file's text"
  import: "default",
  eager: true, // loads them all immediately
});

export const posts = Object.entries(files) // turns object into list of [path, text] pairs to map over
  .map(([path, raw]) => {
    const { attributes, body } = fm(raw); // fm(raw) splits each file into attributes (title, date, summary) and body (the article)
    const slug = path.split("/").pop().replace(".md", ""); // gets rid of ".md" from slug
    return { slug, ...attributes, body }; // ...attributes copies title/date/summary into the object
  })
  .sort((a, b) => new Date(b.date) - new Date(a.date)); // puts the newest posts first

/*
  posts.filter(post =>
    Object.values(item).some(value =>
      typeof value === "String" &&
      value.toLowerCase().includes(searchTerm.toLowerCase())
    )
  )
  */

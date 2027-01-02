//article DOM query
const articleContent = document.querySelector("#article-content");
const articleTitle = document.querySelector("#article-title");
const articleCategory = document.querySelector("#article-category");
const articleMeta = document.querySelector("#article-meta");
const imageCaption = document.querySelector("#image-caption");
const navButtons = document.querySelectorAll("[data-post]");
const themeToggle = document.querySelector("#theme-toggle");
const articleImage = document.querySelector("#article-image");
//lightbox query
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxCaption = document.querySelector("#lightbox-caption");
const lightboxClose = document.querySelector("#lightbox-close");
let previousFocus = null;
//article transition
const mainContent = document.querySelector("#main-content");
let loadRequest = 0;

//Post information
const posts = {
  tableOfContents: {
    file: "posts/tableOfContents.md",
    title: "Table of Contents",
    category: "Index / 000",
    meta: "Collection of Pages written for \"Lose To Win by Franco Ramos\"",
    caption: "Figure 00. A placeholder for a supporting image, diagram, or visual reference.",
    img: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/cae573f1-3f3c-40ed-b503-4e309272bf0d/deykuua-d64326f3-93da-461c-a700-339e59d948a6.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi9jYWU1NzNmMS0zZjNjLTQwZWQtYjUwMy00ZTMwOTI3MmJmMGQvZGV5a3V1YS1kNjQzMjZmMy05M2RhLTQ2MWMtYTcwMC0zMzllNTlkOTQ4YTYuanBnIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.0vK3rif3R-YezTJH3x9FO0o_6eYTXpkyklv6a0QbKrw"
  },
  overview: 
  {
    file: "posts/overview.md",
    title: "A Question in what happens When we Play",
    category: "Abstract / 001",
    meta: "Embracing setbacks and how repeated challenge shapes our ability to adapt, learn and overcome. reframing failure as an essential part to success • 1 min read",
    caption: "Figure 01. A placeholder for a supporting image, diagram, or visual reference.",
    img: "images/zukisquare.png"
  },
  challenge: {
    file: "posts/challenge.md",
    title: "Collected Observations",
    category: "Abstract / 002",
    meta: "Short-form writing and observations · 00 min read",
    caption: "Figure 02. A figure displaying a classic difficulty curve as found in '<a href=\"https://www.gamedeveloper.com/design/difficulty-curves-how-to-get-the-right-balance-\" target=\"_blank\">Difficulty curves: how to get the right balance</a>'",
    img: "https://eu-images.contentstack.com/v3/assets/blt740a130ae3c5d529/bltfa50757a5285dcb4/65b138ede72ce8040a263ddc/image.png?width=1400&auto=webp&quality=80&disable=upscale"
  },
  narrative: {
    file: "posts/narrative.md",
    title: "Research & Method",
    category: "Abstract / 003",
    meta: "Methods, sources, and analysis · 00 min read",
    caption: "Figure 03. Screencapture from Video '<a href=\"https://youtu.be/6SYX17NzNqE?si=ccx6ybnyOJfyabKy\" target=\"_blank\">Gameplay Loops Are Out, Chains Are In</a>' @9:54, where Indie Game Clinic uses the capture to summarize how we utilize metaphor to describe thought process to one another",
    img: "images/videoframe_595677.png"
  },
  reflection: {
    file: "posts/reflection.md",
    title: "Collected Observations",
    category: "Abstract / 004",
    meta: "Short-form writing and observations · 00 min read",
    caption: "Figure 03. A placeholder for a note-specific image or reference.",
    img: "images/404.jpg"},
  dmc: {
    file: "posts/dmc.md",
    title: "Devil May Cry 3",
    category: "Media / 001",
    meta: "An examination of challenge and player adaptation.",
    caption: "Figure 04. Devil May Cry 3.",
    img: "images/dmc.png"
  }
};

///LOADING POST, 
//When loading a post object, replace article content, text, images and captions.
//Can store extra info into the markdown file, like embedded media (videos and games)

async function loadPost(postKey) {
 const post = posts[postKey];
  if (!post) return;

  const requestId = ++loadRequest;

  // Fade out current content
  mainContent.classList.add("is-fading");

  // Wait for fade-out transition
  await new Promise(resolve => setTimeout(resolve, 250));

  // Stop if another post was requested
  if (requestId !== loadRequest) return;

  try {
    // Fetch Markdown
    const response = await fetch(post.file);
    
    console.log("Reading post: "+post.file);

    if (!response.ok) {
      throw new Error(`Could not load ${post.file} (${response.status})`);
    }

    const markdown = await response.text();

    // Convert Markdown to HTML
    const html = marked.parse(markdown);

    // Sanitize HTML
    const cleanHTML = DOMPurify.sanitize(html, {
      ADD_TAGS: ["iframe"],

      ADD_ATTR: [
        "allow",
        "allowfullscreen",
        "frameborder",
        "loading",
        "referrerpolicy",
        "scrolling",
        "sandbox",
        "width",
        "height",
        "target"
      ],

      // ALLOWED_URI_REGEXP: /^https:\/\/(?:www\.youtube(?:-nocookie)?\.com\/embed\/|youtube\.com\/embed\/|itch\.io\/embed-upload\/)/i
    });

    // Ignore outdated requests
    if (requestId !== loadRequest) return;

    // Update article information
    articleTitle.textContent = post.title;
    articleCategory.textContent = post.category;
    articleMeta.textContent = post.meta;

    articleImage.src = post.img;
    articleImage.alt = post.caption;
    // imageCaption.textContent = post.caption;
    imageCaption.innerHTML = DOMPurify.sanitize(post.caption, {
      ALLOWED_TAGS: ["a"],
      ALLOWED_ATTR: ["href", "target", "rel"]
    });

    articleContent.innerHTML = cleanHTML;

    // Update navigation
    // navButtons.forEach((button) => {
    //   const active = button.dataset.post === postKey;

    //   button.classList.toggle("is-active", active);
    //   button.setAttribute("aria-current", active ? "page" : "false");
    // });
    //when an article is loaded, redo the query for data post buttons then send appropriate data information
    document.querySelectorAll("[data-post]").forEach((button) => {

      const active = button.dataset.post === postKey;

      button.classList.toggle("is-active", active);

      if (active) {
        button.setAttribute("aria-current", "page");
      } else {
        button.removeAttribute("aria-current");
      }

    });


    // Update URL
    history.replaceState(null, "", `#${postKey}`);

  } catch (error) {
    console.error(error);

    if (requestId !== loadRequest) return;

    articleImage.src = "images/404.jpg";
    articleContent.innerHTML =
      "<p>The entry could not be loaded. Check that the Markdown file exists.</p>";
  }

  // Fade the new content back in
  if (requestId === loadRequest) {
    mainContent.classList.remove("is-fading");
  }
}

/// NAV BUTTONS
//Event Delegation - let any button send out post information
document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-post]");

  if(!button) return;

  loadPost(button.dataset.post);
})

document.querySelector("#year").textContent = new Date().getFullYear();

//load first page on load
const initialPost = window.location.hash.slice(1);
loadPost(posts[initialPost] ? initialPost : "overview");

/// THEMES
//store collection of themes then run theme function
const themes = ["night", "electric" , "amber"];

if(themeToggle){
    themeToggle.addEventListener("click", () => {
    toggleTheme();
  });
}


async function toggleTheme() {
  const currentTheme = document.body.dataset.theme;
  const currentIndex = themes.indexOf(currentTheme);

  const nextTheme = themes[(currentIndex + 1) % themes.length];

  document.body.dataset.theme = nextTheme;
}
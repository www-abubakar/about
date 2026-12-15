export type Project = {
  name: string;
  category: string;
  description: string;
  stack: string[];
  demo: string;
  source: string;
  featured?: boolean;
};

// Project descriptions and working-status notes are based on the developer's confirmation.
// Technology stacks are intentionally not guessed where they have not yet been confirmed.
export const projects: Project[] = [
  {
    name: "M.S.Pharmacy",
    category: "E-commerce / Pharmacy website",
    description: "An online pharmacy storefront with product browsing, medicine search, shopping cart and checkout/order flow. The developer confirms these listed features are working.",
    stack: ["Product search", "Shopping cart", "Checkout"],
    demo: "https://www-abubakar.github.io/M.S.Pharmacy./",
    source: "https://github.com/www-abubakar/M.S.Pharmacy.",
    featured: true
  },
  {
    name: "GPA & Percentage Calculator",
    category: "Utility web app",
    description: "A student-focused calculator for calculating GPA and percentage. The developer confirms both calculation tools are working.",
    stack: ["GPA calculator", "Percentage calculator"],
    demo: "https://www-abubakar.github.io/GPA-Percentage-Calculator",
    source: "https://github.com/www-abubakar/GPA-Percentage-Calculator",
    featured: true
  },
  {
    name: "Tik-Tak-Toe",
    category: "Interactive browser game",
    description: "A playable Tic-Tac-Toe game. The developer confirms the game modes, win/draw detection and reset functionality are working.",
    stack: ["Two-player", "Win / draw detection", "Reset game"],
    demo: "https://www-abubakar.github.io/Tik-Tak-Teo/",
    source: "https://github.com/www-abubakar/Tik-Tak-Teo",
    featured: true
  },
  {
    name: "HALEX.V1",
    category: "AI learning platform concept",
    description: "An AI-focused learning platform interface with multiple study tools. Login and sign-up are working; the other learning tools are currently demo UI and are not presented as functional AI features.",
    stack: ["Login / sign-up", "Learning dashboard UI", "Study-tool demos"],
    demo: "https://www-abubakar.github.io/HALEX.V1/",
    source: "https://github.com/www-abubakar/HALEX.V1",
    featured: true
  }
];

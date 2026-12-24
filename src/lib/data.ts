export const categories = [
  { slug: "language", name: "Language and words" },
  { slug: "stories", name: "Folktales" },
  { slug: "music", name: "Oi:ni̱tom and music" },
  { slug: "festivals", name: "Festivals" },
  { slug: "craft", name: "Food and attire" },
  { slug: "village", name: "Village news" },
];

export const threads = [
  {
    id: "1", category: "language", author: "Sample member", likes: 12,
    title: "Share a Mising word you love",
    body: "Post the word, what it means, and when your family uses it.",
    replies: ["It would help to add audio so we can hear each word."],
  },
  {
    id: "2", category: "festivals", author: "Sample member", likes: 18,
    title: "How does your village celebrate Ali-Ai-Lígang?",
    body: "Tell us about the food, dances and customs where you live.",
    replies: ["Please mention your village so we can compare."],
  },
  {
    id: "3", category: "stories", author: "Sample member", likes: 9,
    title: "Collecting our grandparents’ folktales",
    body: "Which story did you hear as a child? Write it down before it is forgotten.",
    replies: [],
  },
  {
    id: "4", category: "craft", author: "Sample member", likes: 7,
    title: "Tips for someone learning to weave",
    body: "What should a beginner practise first on the loom?",
    replies: [],
  },
];

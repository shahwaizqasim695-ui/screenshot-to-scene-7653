export const siteConfig = {
  name: "The Seed Club",
  author: "Summer Evans",
  publisher: "Small Roots Press",
  purchaseUrl: null as string | null,
  contactEmail: null as string | null,
  socialLinks: [] as Array<{ label: string; href: string }>,
};

export const navigation = [
  { label: "Home", to: "/" },
  { label: "The Book", to: "/the-book" },
  { label: "How It Works", to: "/how-it-works" },
  { label: "Explore the Themes", to: "/themes" },
  { label: "About the Author", to: "/about" },
  { label: "For Parents", to: "/for-parents" },
  { label: "Contact", to: "/contact" },
] as const;

export const practices = [
  {
    name: "The Seed",
    title: "Plant a kind idea.",
    description: "Daily affirmations that help children build positive intentions.",
    detail: "Read the daily affirmation together and explore the simple explanation of why it helps.",
    color: "leaf",
  },
  {
    name: "The Water",
    title: "Grow with gratitude.",
    description: "Thoughtful prompts that help children notice the good around them.",
    detail: "Answer a gratitude prompt and try the Go Deeper activity for an extra moment of reflection.",
    color: "sky",
  },
  {
    name: "The Sunshine",
    title: "Find your calm.",
    description: "Simple breathing and grounding exercises to help children pause and reconnect.",
    detail: "Practice a calming breath or grounding exercise, with optional notes for grown-ups.",
    color: "sunshine",
  },
] as const;

export type Theme = {
  part: number;
  title: string;
  days: string;
  description: string;
  palette: "leaf" | "peach" | "sky" | "sunshine";
};

export const themes: readonly Theme[] = [
  { part: 1, title: "Fresh Starts", days: "Days 1–31", description: "Begin again with openness, gentle intentions, and the courage to try.", palette: "leaf" },
  { part: 2, title: "Kindness & Love", days: "Days 32–59", description: "Notice the power of caring words, generous actions, and self-kindness.", palette: "peach" },
  { part: 3, title: "Courage", days: "Days 60–90", description: "Practice being brave in small, honest, everyday ways.", palette: "sunshine" },
  { part: 4, title: "Curiosity & Growth", days: "Days 91–120", description: "Ask questions, make discoveries, and celebrate the process of learning.", palette: "sky" },
  { part: 5, title: "Nature & Wonder", days: "Days 121–151", description: "Slow down and find delight in the living world all around.", palette: "leaf" },
  { part: 6, title: "Calm & Rest", days: "Days 152–181", description: "Make room for quiet moments, steady breaths, and restorative pauses.", palette: "sky" },
  { part: 7, title: "Joy & Adventure", days: "Days 182–212", description: "Welcome playfulness, new experiences, and a joyful sense of possibility.", palette: "sunshine" },
  { part: 8, title: "Friendship & Belonging", days: "Days 213–243", description: "Grow connection through listening, inclusion, and being yourself.", palette: "peach" },
  { part: 9, title: "Focus & Effort", days: "Days 244–273", description: "Discover patience, persistence, and pride in giving something a go.", palette: "leaf" },
  { part: 10, title: "Big Feelings", days: "Days 274–304", description: "Name feelings gently and remember that every feeling can have a place.", palette: "sky" },
  { part: 11, title: "Gratitude & Family", days: "Days 305–334", description: "Share appreciation for the people, places, and moments that feel like home.", palette: "peach" },
  { part: 12, title: "Reflection & Giving", days: "Days 335–365", description: "Look back on the journey and share some of the good that has grown.", palette: "sunshine" },
] as const;

export const parentBenefits = [
  "Encourages meaningful parent-child conversations",
  "Creates small daily moments of connection",
  "Introduces simple calming and grounding practices",
  "Encourages kindness toward others and oneself",
  "Helps children reflect on gratitude",
  "Gives grown-ups practical conversation starters",
] as const;

export const faqs = [
  {
    question: "What age group is The Seed Club for?",
    answer: "The Seed Club is created for children ages 6–12 to enjoy with their parents, caregivers, and other grown-ups.",
  },
  {
    question: "How many days of activities are included?",
    answer: "There are 365 daily entries, organized into 12 themed parts. Each day offers a small practice that can grow into a meaningful family ritual.",
  },
  {
    question: "What are The Seed, The Water, and The Sunshine?",
    answer: "The Seed is a positive affirmation to plant. The Water is a gratitude prompt, with additional Go Deeper activities for reflection. The Sunshine is a simple breathing or grounding exercise.",
  },
  {
    question: "How much time does each day take?",
    answer: "Each day takes just a few minutes. You can read together at breakfast, in the car, at bedtime, or whenever your family has a quiet moment.",
  },
  {
    question: "Can parents read it together with their children?",
    answer: "Yes. The book is designed as a shared experience, with conversation prompts and helpful For Grown-Ups notes that make it easy to take part together.",
  },
  {
    question: "Do we need to complete the days in order?",
    answer: "No. Families can skip days, repeat favorite days, or start anywhere. The journey is meant to support your rhythm, not become another task to perfect.",
  },
  {
    question: "Is the book religious?",
    answer: "The book describes itself as spiritual rather than religious. It focuses on love, connection, and being part of something bigger, without telling children what to believe.",
  },
  {
    question: "Is this book a substitute for professional mental health care?",
    answer: "No. The Seed Club offers everyday reflection and calming activities; it is not medical or mental health advice, diagnosis, treatment, or a substitute for professional care. If you have concerns about a child’s wellbeing, seek guidance from a qualified health professional.",
  },
] as const;

export const mission = "Help our little humans grow up more whole, and therefore help the world be more loving and kind.";

export const authorBio = [
  "Summer Evans is a certified hypnotherapist (certified through the American Council of Hypnotist Examiners), a wellness and energy practitioner, and a mom of two boys.",
  "After years of her own healing and growth work, she created The Seed Club to teach children skills for kindness, courage and calm early in life.",
  "She believes every child deserves tools for big feelings, and that taking a different road from the pack is okay.",
] as const;

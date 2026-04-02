export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: string;
  image: string;
  readTime: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'The Future of Web Development in 2026',
    excerpt: 'Exploring the shift towards AI-driven development and the rise of edge computing.',
    content: `
## The Shift to AI-First Development

In 2026, we're seeing a massive transformation in how we build for the web. AI is no longer just a tool; it's a core part of the development lifecycle.

### Why Edge Computing Matters

Edge computing has reduced latency to near-zero for global audiences. By moving logic closer to the user, we've unlocked new possibilities for real-time interaction.

### The Role of Human Expertise (E-E-A-T)

Despite the rise of AI, human experience remains the most valuable asset. Search engines now prioritize content that shows real-world application and personal anecdotes.

- **Experience**: Real-world testing.
- **Expertise**: Deep knowledge.
- **Authoritativeness**: Trusted sources.
- **Trustworthiness**: Transparent processes.

> "The best code is the code that solves a human problem effectively."

Stay tuned as we dive deeper into these topics in the coming weeks.
    `,
    date: '2026-03-15',
    author: 'Jura Kizito',
    category: 'Technology',
    image: 'https://picsum.photos/seed/tech/800/450',
    readTime: '5 min read'
  },
  {
    id: '2',
    title: 'Designing for the Modern Reader',
    excerpt: 'How to create layouts that prioritize clarity and engagement in a distracted world.',
    content: `
## Clarity Over Complexity

Modern readers have short attention spans. Your design must guide them through the content effortlessly.

### The Power of White Space

White space isn't empty space; it's a powerful design element that helps content breathe.

### Typography and Readability

Choosing the right typeface can make or break your blog. We recommend Inter for its clean, modern look.

1. Use high contrast.
2. Maintain proper line height.
3. Limit line length for better tracking.

Multimedia integration is also key. Every post should have visuals to break up text.
    `,
    date: '2026-03-20',
    author: 'Jura Kizito',
    category: 'Design',
    image: 'https://picsum.photos/seed/design/800/450',
    readTime: '4 min read'
  },
  {
    id: '3',
    title: 'Building a Direct Audience',
    excerpt: 'Why email newsletters are more important than ever for creators.',
    content: `
## Beyond Social Media

Relying on algorithms is risky. A direct line to your audience through email is the most stable way to grow.

### Crafting a Magnetic Newsletter

Your newsletter should provide value that isn't available elsewhere.

- Exclusive insights.
- Early access to content.
- Personal updates.

Don't forget to include clear Call to Action (CTA) buttons to guide your readers.
    `,
    date: '2026-03-25',
    author: 'Jura Kizito',
    category: 'Marketing',
    image: 'https://picsum.photos/seed/marketing/800/450',
    readTime: '6 min read'
  },
  {
    id: '4',
    title: 'The Psychology of Color in UX',
    excerpt: 'How vibrant colors like flame orange and deep red influence user behavior.',
    content: `
## Emotional Design

Colors aren't just aesthetic choices; they are psychological triggers.

### The Energy of Flame Orange

Orange represents energy, enthusiasm, and warmth. It's perfect for calls to action that need to feel urgent but friendly.

### Red: The Color of Action

Red is the most powerful color in the spectrum. It demands attention and can increase heart rates, making it ideal for critical alerts or "hot" topics.

> "Design is the silent ambassador of your brand."

Learn how to balance these high-energy colors with neutral tones for a professional look.
    `,
    date: '2026-03-28',
    author: 'Jura Kizito',
    category: 'Design',
    image: 'https://picsum.photos/seed/color/800/450',
    readTime: '7 min read'
  },
  {
    id: '5',
    title: 'Mastering Framer Motion in 2026',
    excerpt: 'Advanced animation techniques for creating fluid, life-like web interfaces.',
    content: `
## Motion is Meaning

Animations should never be gratuitous. They should guide the user and provide feedback.

### Layout Transitions

Using the \`layout\` prop in Framer Motion allows for seamless transitions between states without complex CSS.

### Scroll-Triggered Effects

Combining AOS with Framer Motion gives you the best of both worlds: simple scroll reveals and complex interactive animations.

1. Initialize AOS for basic reveals.
2. Use useScroll for parallax effects.
3. Implement AnimatePresence for entry/exit.
    `,
    date: '2026-04-01',
    author: 'Jura Kizito',
    category: 'Tech',
    image: 'https://picsum.photos/seed/motion/800/450',
    readTime: '8 min read'
  }
];

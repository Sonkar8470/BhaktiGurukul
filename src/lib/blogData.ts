import blogMeditation from "@/assets/blog-meditation-sunset.jpg";
import blogMountain from "@/assets/blog-mountain-contemplation.jpg";
import blogStress from "@/assets/blog-stress-management.jpg";
import blogLotus from "@/assets/blog-karma-lotus.jpg";
import blogDharma from "@/assets/blog-dharma-path.jpg";
import blogGratitude from "@/assets/blog-gratitude-journal.jpg";
import blogCommunity from "@/assets/blog-community-meditation.jpg";

export interface BlogPost {
  slug: string;
  image: string;
  title: string;
  date: string;
  excerpt: string;
  category: string;
  author: string;
  content: {
    intro: string;
    sections: { heading: string; body: string; image?: string }[];
  };
}

export const allPosts: BlogPost[] = [
  {
    slug: "power-of-meditation-tips-for-beginners",
    image: blogMeditation,
    title: "The Power of Meditation: Tips for Beginners",
    date: "April 5, 2023",
    excerpt:
      "Discovering your inner stillness through guided meditation practices. Transform your mornings and find lasting peace with these beginner-friendly techniques.",
    category: "meditation",
    author: "Vrajesh Das",
    content: {
      intro:
        "Meditation is a powerful practice that has been cherished for centuries for its profound impact on the mind, body, and spirit. If you are new to meditation, starting a regular practice can feel daunting, but with the right guidance, anyone can experience the transformative benefits of meditation. Here, I will share some essential tips to help you begin your meditation journey with confidence and ease.",
      sections: [
        {
          heading: "What is Meditation?",
          body: "Before we dive into the tips, it's important to understand what meditation is. Meditation is the practice of focusing the mind and quieting the inner chatter to achieve a state of calm and inner peace. It involves turning one's attention inward and letting go of external distractions. Through meditation, you cultivate a deeper awareness of your thoughts and emotions, allowing you to connect with your true self.",
        },
        {
          heading: "Finding Your Space",
          body: "Choose a quiet, comfortable spot where you won't be disturbed. This could be a corner of your room, a garden, or any place that feels peaceful to you. Over time, this space will become associated with calm and stillness, making it easier to slip into a meditative state.",
          image: "community",
        },
        {
          heading: "Start Small",
          body: "Begin with just 5-10 minutes a day. As your practice deepens, you can gradually increase the duration. The key is consistency — it's better to meditate for 5 minutes every day than for an hour once a week. Set a gentle timer so you don't need to worry about the clock.",
        },
        {
          heading: "Focus on Your Breath",
          body: "The simplest and most effective technique for beginners is breath awareness. Sit comfortably, close your eyes, and bring your attention to the natural rhythm of your breathing. Notice the sensation of air entering and leaving your nostrils, the rise and fall of your chest. When your mind wanders — and it will — gently bring it back to the breath without judgment.",
        },
        {
          heading: "Embrace the Journey",
          body: "Meditation is not about achieving a perfectly blank mind. It's about cultivating awareness and compassion for yourself. Some days will feel easier than others, and that's perfectly normal. The very act of returning your attention to the present moment is the practice itself. Trust the process and be patient with yourself.",
        },
      ],
    },
  },
  {
    slug: "understanding-your-true-self",
    image: blogMountain,
    title: "Understanding Your True Self",
    date: "March 22, 2023",
    excerpt:
      "Reconnecting with your soul's purpose through our ancient wisdom traditions, tools for deeper focus, and expanding your awareness beyond the everyday.",
    category: "spirituality",
    author: "Vrajesh Das",
    content: {
      intro:
        "In the hustle of modern life, we often lose touch with who we truly are. We wear masks, play roles, and forget the essence of our being. Understanding your true self is a journey inward — a journey that ancient Vedic wisdom has illuminated for thousands of years.",
      sections: [
        {
          heading: "The Layers of Identity",
          body: "According to Vedantic philosophy, we are composed of five sheaths or 'koshas' — from the physical body to the bliss body. Most of us live primarily in the outermost layers. True self-knowledge begins when we peel back these layers and discover the unchanging consciousness at our core.",
        },
        {
          heading: "The Practice of Self-Inquiry",
          body: "Ramana Maharshi's method of 'Who am I?' remains one of the most direct paths to self-realization. By continuously questioning the nature of the 'I' thought, we can trace it back to its source — pure awareness itself. This practice doesn't require any special equipment or setting, just sincere inquiry.",
        },
      ],
    },
  },
  {
    slug: "how-to-manage-stress-effectively",
    image: blogStress,
    title: "How to Manage Stress Effectively",
    date: "March 10, 2023",
    excerpt:
      "Practical spiritual approaches to controlling stress, enhancing your mental resilience, and finding calm amidst the chaos of modern life.",
    category: "wellness",
    author: "Vrajesh Das",
    content: {
      intro:
        "Stress is an inevitable part of modern life, but it doesn't have to control you. By combining ancient spiritual practices with modern understanding, we can develop powerful tools for managing stress and cultivating inner resilience.",
      sections: [
        {
          heading: "Understanding Stress from a Spiritual Perspective",
          body: "In Vedic philosophy, stress arises from attachment and resistance. When we cling to outcomes or resist the natural flow of life, tension builds. By cultivating detachment — not indifference, but a healthy non-clinging — we can remain centered even in challenging situations.",
        },
        {
          heading: "Practical Techniques",
          body: "Combine pranayama (breathing exercises) with mindful movement. Start each morning with 10 rounds of alternate nostril breathing, followed by gentle stretching. Throughout the day, practice the 4-7-8 breathing technique whenever you feel tension rising. These simple practices can dramatically reduce cortisol levels and restore calm.",
        },
      ],
    },
  },
  {
    slug: "the-science-of-karma",
    image: blogLotus,
    title: "The Science of Karma",
    date: "February 28, 2023",
    excerpt:
      "Discover the principles of karma and understanding how our actions shape our reality. An exploration of cause and effect through Vedic philosophy.",
    category: "philosophy",
    author: "Vrajesh Das",
    content: {
      intro:
        "Karma is one of the most misunderstood concepts in spiritual philosophy. Far from being a system of cosmic punishment or reward, karma is simply the law of cause and effect — every action creates a ripple that eventually returns to its source.",
      sections: [
        {
          heading: "The Three Types of Karma",
          body: "Vedic philosophy describes three types of karma: Sanchita (accumulated karma from past lives), Prarabdha (the portion of Sanchita karma that is ripe and ready to be experienced in this life), and Kriyamana (the karma we are creating right now through our current actions). Understanding these distinctions helps us see that while we cannot change the past, we have complete freedom in how we act in the present.",
        },
        {
          heading: "Breaking Free from Karmic Cycles",
          body: "The key to transcending karma lies in selfless action — performing our duties without attachment to results. The Bhagavad Gita teaches us to act with full engagement but without clinging to outcomes. This is the path of Karma Yoga, where every action becomes an offering.",
        },
      ],
    },
  },
  {
    slug: "aligning-with-your-dharma",
    image: blogDharma,
    title: "Aligning with Your Dharma",
    date: "February 15, 2023",
    excerpt:
      "Recalibrating your life's direction through purposeful practice. Begin your journey to cultivate a path that resonates with your deeper calling.",
    category: "philosophy",
    author: "Vrajesh Das",
    content: {
      intro:
        "Dharma — your life's purpose, your sacred duty — is not something you need to create. It already exists within you, waiting to be discovered. Aligning with your dharma means living in harmony with your deepest truth and contributing your unique gifts to the world.",
      sections: [
        {
          heading: "Discovering Your Dharma",
          body: "Your dharma lies at the intersection of your natural talents, your deepest passions, and what the world needs from you. Pay attention to what activities make you lose track of time, what topics you can discuss endlessly, and where you feel most alive. These are signposts pointing toward your dharma.",
        },
        {
          heading: "Living Your Dharma Daily",
          body: "Once you have a sense of your dharma, the practice becomes one of alignment. Each decision, each action can either move you closer to or further from your path. Develop the habit of checking in with yourself: 'Does this choice align with my highest purpose?' Over time, this becomes an intuitive compass guiding your life.",
        },
      ],
    },
  },
  {
    slug: "practicing-gratitude-daily",
    image: blogGratitude,
    title: "Practicing Gratitude Daily",
    date: "February 1, 2023",
    excerpt:
      "Gratitude transforms ordinary moments into blessings. Learn practical journaling techniques for cultivating appreciation and inner contentment.",
    category: "wellness",
    author: "Vrajesh Das",
    content: {
      intro:
        "Gratitude is one of the most powerful spiritual practices available to us. It shifts our focus from what is lacking to what is abundant, transforming our entire experience of life. When practiced consistently, gratitude rewires the brain for happiness and contentment.",
      sections: [
        {
          heading: "The Science of Gratitude",
          body: "Research has shown that a regular gratitude practice can increase happiness by 25%, improve sleep quality, strengthen the immune system, and deepen social connections. When we express gratitude, our brain releases dopamine and serotonin — the same neurotransmitters targeted by many antidepressant medications.",
        },
        {
          heading: "Starting a Gratitude Journal",
          body: "Each evening before bed, write down three things you are grateful for. Be specific — instead of 'I'm grateful for my family,' try 'I'm grateful for the way my daughter laughed at dinner tonight.' Specificity deepens the emotional impact and makes the practice more meaningful over time.",
        },
      ],
    },
  },
];

export const getPostBySlug = (slug: string): BlogPost | undefined =>
  allPosts.find((p) => p.slug === slug);

export const getRelatedPosts = (currentSlug: string, count = 3): BlogPost[] =>
  allPosts.filter((p) => p.slug !== currentSlug).slice(0, count);

import { motion } from "framer-motion";
import blogMeditation from "@/assets/blog-meditation-sunset.jpg";
import blogMountain from "@/assets/blog-mountain-contemplation.jpg";
import blogStress from "@/assets/blog-stress-management.jpg";
import blogLotus from "@/assets/blog-karma-lotus.jpg";
import blogDharma from "@/assets/blog-dharma-path.jpg";
import blogGratitude from "@/assets/blog-gratitude-journal.jpg";

const allPosts = [
  {
    image: blogMeditation,
    title: "The Power of Meditation: Tips for Beginners",
    date: "April 5, 2023",
    excerpt: "Discovering your inner stillness through guided meditation practices. Transform your mornings and find lasting peace with these beginner-friendly techniques.",
    category: "meditation",
  },
  {
    image: blogMountain,
    title: "Understanding Your True Self",
    date: "March 22, 2023",
    excerpt: "Reconnecting with your soul's purpose through our ancient wisdom traditions, tools for deeper focus, and expanding your awareness beyond the everyday.",
    category: "spirituality",
  },
  {
    image: blogStress,
    title: "How to Manage Stress Effectively",
    date: "March 10, 2023",
    excerpt: "Practical spiritual approaches to controlling stress, enhancing your mental resilience, and finding calm amidst the chaos of modern life.",
    category: "wellness",
  },
  {
    image: blogLotus,
    title: "The Science of Karma",
    date: "February 28, 2023",
    excerpt: "Discover the principles of karma and understanding how our actions shape our reality. An exploration of cause and effect through Vedic philosophy.",
    category: "philosophy",
  },
  {
    image: blogDharma,
    title: "Aligning with Your Dharma",
    date: "February 15, 2023",
    excerpt: "Recalibrating your life's direction through purposeful practice. Begin your journey to cultivate a path that resonates with your deeper calling.",
    category: "philosophy",
  },
  {
    image: blogGratitude,
    title: "Practicing Gratitude Daily",
    date: "February 1, 2023",
    excerpt: "Gratitude transforms ordinary moments into blessings. Learn practical journaling techniques for cultivating appreciation and inner contentment.",
    category: "wellness",
  },
];

interface BlogGridProps {
  category: string;
  search: string;
}

const BlogGrid = ({ category, search }: BlogGridProps) => {
  const filtered = allPosts.filter((post) => {
    const matchCategory = category === "all" || post.category === category;
    const matchSearch = !search || post.title.toLowerCase().includes(search.toLowerCase()) || post.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <section className="py-10">
      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="font-body text-muted-foreground">No posts found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="bg-card rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-[box-shadow] duration-300 group"
            >
              <div className="h-52 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>
              <div className="p-6">
                <h3 className="font-heading text-lg font-bold text-foreground leading-snug mb-1">
                  {post.title}
                </h3>
                <span className="font-body text-xs text-muted-foreground">{post.date}</span>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mt-3 mb-5 line-clamp-3">
                  {post.excerpt}
                </p>
                <button className="font-body text-sm font-semibold bg-primary text-primary-foreground px-5 py-2 rounded-lg hover:bg-primary/85 active:scale-[0.97] transition-all duration-150">
                  Read More
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </section>
  );
};

export default BlogGrid;

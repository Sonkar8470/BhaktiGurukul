import { motion } from "framer-motion";
import blog1 from "@/assets/blog-1.jpg";
import blog2 from "@/assets/blog-2.jpg";
import blog3 from "@/assets/blog-3.jpg";

const posts = [
  { image: blog1, title: "The Power of Morning Meditation", excerpt: "Discover how a simple morning practice can transform your entire day and bring lasting peace.", date: "Mar 15, 2024" },
  { image: blog2, title: "Ayurveda: Ancient Healing for Modern Life", excerpt: "Learn how ancient Ayurvedic principles can help you achieve optimal health and vitality.", date: "Mar 10, 2024" },
  { image: blog3, title: "Finding Balance Through Yoga", excerpt: "Explore how yoga connects body, mind, and spirit for a harmonious and purposeful life.", date: "Mar 5, 2024" },
];

const BlogSection = () => {
  return (
    <section className="py-20 bg-background" id="blog">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-4xl md:text-5xl font-bold text-center text-foreground mb-4"
        >
          Latest Insights
        </motion.h2>
        <div className="w-24 h-[2px] bg-primary mx-auto mb-14" />

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {posts.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-card rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-shadow group"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="p-6">
                <span className="font-body text-xs text-muted-foreground">{post.date}</span>
                <h3 className="font-heading text-lg font-semibold text-foreground mt-1 mb-2">{post.title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">{post.excerpt}</p>
                <a href="#" className="font-body text-sm font-semibold text-primary hover:text-gold-glow transition-colors">
                  Read More →
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;

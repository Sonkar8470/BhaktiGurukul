import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { allPosts } from "@/lib/blogData";

interface BlogGridProps {
  category: string;
  search: string;
}

const BlogGrid = ({ category, search }: BlogGridProps) => {
  const filtered = allPosts.filter((post) => {
    const matchCategory = category === "all" || post.category === category;
    const matchSearch =
      !search ||
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(search.toLowerCase());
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
              key={post.slug}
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
                <Link
                  to={`/blog/${post.slug}`}
                  className="font-body text-sm font-semibold bg-primary text-primary-foreground px-5 py-2 rounded-lg hover:bg-primary/85 active:scale-[0.97] transition-all duration-150 inline-block"
                >
                  Read More
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </section>
  );
};

export default BlogGrid;

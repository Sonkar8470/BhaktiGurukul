import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import type { BlogPostDto } from "@/api/types/models";
import { resolveAssetUrl } from "@/lib/resolveAssetUrl";
import blogPlaceholder from "@/assets/blog-meditation-sunset.jpg";

interface BlogGridProps {
  posts: BlogPostDto[];
}

const formatDate = (iso: string | null) => {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return "";
  }
};

const BlogGrid = ({ posts }: BlogGridProps) => {
  if (posts.length === 0) {
    return (
      <section className="py-10">
        <div className="text-center py-20">
          <p className="font-body text-muted-foreground">No posts found matching your criteria.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-10">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post, i) => {
          const img = resolveAssetUrl(post.cover_image_url) ?? blogPlaceholder;
          return (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="bg-card rounded-[10px] overflow-hidden shadow-card hover:shadow-elevated transition-[box-shadow] duration-300 group"
            >
              <div className="h-52 overflow-hidden">
                <img
                  src={img}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>
              <div className="p-6">
                <h3 className="font-heading text-lg font-medium text-foreground leading-snug mb-1">
                  {post.title}
                </h3>
                <span className="font-body text-xs text-muted-foreground">
                  {formatDate(post.published_at ?? post.created_at)}
                </span>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mt-3 mb-5 line-clamp-3">
                  {post.excerpt ?? ""}
                </p>
                <Link
                  to={`/blog/${post.slug}`}
                  className="min-h-11 rounded-full bg-secondary px-6 py-2 font-body text-[15px] text-primary transition-colors hover:bg-primary hover:text-primary-foreground inline-flex items-center"
                >
                  Read More
                </Link>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};

export default BlogGrid;

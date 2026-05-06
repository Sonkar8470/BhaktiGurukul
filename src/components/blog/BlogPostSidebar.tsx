import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Linkedin, Mail, ArrowRight } from "lucide-react";
import { useState } from "react";
import authorImg from "@/assets/author-vrajesh.jpg";

export interface RelatedPostCard {
  slug: string;
  title: string;
  image: string;
  dateLabel: string;
}

interface Props {
  currentSlug: string;
  relatedPosts: RelatedPostCard[];
}

const BlogPostSidebar = ({ relatedPosts }: Props) => {
  const [email, setEmail] = useState("");

  return (
    <motion.aside
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="w-full lg:w-80 flex-shrink-0 space-y-8"
    >
      <div className="bg-card rounded-xl p-6 shadow-card">
        <h3 className="font-heading text-xl font-bold text-foreground mb-5">Explore More Posts</h3>
        <div className="space-y-4">
          {relatedPosts.length === 0 ? (
            <p className="text-sm text-muted-foreground font-body">More posts will appear here soon.</p>
          ) : (
            relatedPosts.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="flex items-start gap-3 group"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-20 h-16 rounded-lg object-cover flex-shrink-0 group-hover:scale-105 transition-transform duration-300"
                />
                <div className="min-w-0">
                  <h4 className="font-body text-sm font-semibold text-foreground group-hover:text-primary transition-colors leading-snug line-clamp-2">
                    {post.title}
                  </h4>
                  <span className="font-body text-xs text-muted-foreground">{post.dateLabel}</span>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>

      <div className="bg-card rounded-xl p-6 shadow-card">
        <h3 className="font-heading text-xl font-bold text-foreground mb-2">Join the Journey</h3>
        <p className="font-body text-sm text-muted-foreground mb-4">
          Get the latest updates on spiritual growth, meditation, and wellness.
        </p>
        <div className="relative mb-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address."
            className="w-full font-body text-sm bg-background border border-border rounded-lg py-2.5 pl-4 pr-10 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
          <ArrowRight className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground/50" size={16} />
        </div>
        <button type="button" className="w-full bg-gradient-gold text-primary-foreground font-body text-sm font-medium py-2.5 rounded-lg hover:opacity-90 transition-opacity">
          Subscribe
        </button>
        <div className="flex items-center justify-center gap-2 mt-4">
          {[Facebook, Twitter, Instagram, Linkedin, Mail].map((Icon, i) => (
            <a
              key={i}
              href="#"
              className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <Icon size={14} />
            </a>
          ))}
        </div>
      </div>

      <div className="bg-card rounded-xl overflow-hidden shadow-card">
        <img
          src={authorImg}
          alt="Vrajesh Das"
          className="w-full h-48 object-cover"
        />
        <div className="p-6">
          <h3 className="font-heading text-xl font-bold text-foreground mb-2">Vrajesh Das</h3>
          <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">
            Spiritual teacher with decades of experience in meditation, mindfulness, and personal growth — dedicated to helping others awaken their true potential.
          </p>
          <Link
            to="/blog"
            className="inline-block w-full text-center bg-foreground text-background font-body text-sm font-medium py-2.5 rounded-lg hover:opacity-90 transition-opacity"
          >
            View All Posts
          </Link>
        </div>
      </div>
    </motion.aside>
  );
};

export default BlogPostSidebar;

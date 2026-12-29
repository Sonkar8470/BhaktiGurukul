import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SocialLinks from "@/components/site/SocialLinks";
import { useNewsletterSignup } from "@/hooks/useNewsletterSignup";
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
  const { email, setEmail, sending, handleSubmit } = useNewsletterSignup();

  return (
    <motion.aside
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="w-full lg:w-80 flex-shrink-0 space-y-8"
    >
      <div className="bg-card rounded-[10px] p-6 shadow-card">
        <h3 className="font-heading text-lg font-medium text-gold mb-5">Explore More Posts</h3>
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

      <div className="bg-card rounded-[10px] p-6 shadow-card">
        <h3 className="font-heading text-lg font-medium text-gold mb-2">Join the Journey</h3>
        <p className="font-body text-sm text-muted-foreground mb-4">
          Get the latest updates on spiritual growth, meditation, and wellness.
        </p>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="email"
            required
            maxLength={255}
            autoComplete="email"
            aria-label="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter Your Email"
            className="h-11 w-full rounded-[10px] border border-saffron bg-background px-4 font-body text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <button
            type="submit"
            disabled={sending}
            className="h-11 w-full rounded-[10px] bg-primary font-body font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {sending ? "Sending…" : "Subscribe"}
          </button>
        </form>
        <SocialLinks className="mt-4 justify-center" />
      </div>

      <div className="bg-card rounded-[10px] overflow-hidden shadow-card">
        <img
          src={authorImg}
          alt="Vrajesh Das"
          className="w-full h-48 object-cover"
        />
        <div className="p-6">
          <h3 className="font-heading text-lg font-medium text-gold mb-2">Vrajesh Das</h3>
          <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">
            Spiritual teacher with decades of experience in meditation, mindfulness, and personal growth — dedicated to helping others awaken their true potential.
          </p>
          <Link
            to="/blog"
            className="flex w-full items-center justify-center min-h-11 rounded-full bg-secondary px-6 py-2 font-body text-[15px] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            View All Posts
          </Link>
        </div>
      </div>
    </motion.aside>
  );
};

export default BlogPostSidebar;

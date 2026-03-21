import { motion } from "framer-motion";
import { Calendar, Facebook, Twitter, Instagram, Share2 } from "lucide-react";
import type { BlogPost } from "@/lib/blogData";
import authorImg from "@/assets/author-vrajesh.jpg";
import communityImg from "@/assets/blog-community-meditation.jpg";

interface Props {
  post: BlogPost;
}

const socialIcons = [
  { Icon: Facebook, label: "Facebook" },
  { Icon: Twitter, label: "Twitter" },
  { Icon: Instagram, label: "Instagram" },
  { Icon: Share2, label: "Share" },
];

const BlogPostContent = ({ post }: Props) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="flex-1 min-w-0 max-w-3xl"
    >
      {/* Title */}
      <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight mb-3">
        {post.title}
      </h1>
      <div className="flex items-center gap-3 font-body text-sm text-muted-foreground mb-6">
        <span>{post.date}</span>
        <span className="w-1 h-1 rounded-full bg-muted-foreground/40" />
        <span>by {post.author}</span>
      </div>

      {/* Hero Image */}
      <div className="rounded-xl overflow-hidden mb-6 shadow-card">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-64 sm:h-80 md:h-96 object-cover"
        />
      </div>

      {/* Meta bar: Author avatar + social */}
      <div className="flex items-center justify-between mb-8 pb-6 border-b border-border/50">
        <div className="flex items-center gap-3">
          <img
            src={authorImg}
            alt={post.author}
            className="w-10 h-10 rounded-full object-cover border-2 border-primary/20"
          />
          <div className="flex items-center gap-1 font-body text-xs text-muted-foreground">
            <Calendar size={13} />
            <span>{post.date}</span>
            <span className="mx-1">|</span>
            <span>by {post.author}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {socialIcons.map(({ Icon, label }) => (
            <button
              key={label}
              aria-label={label}
              className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <Icon size={14} />
            </button>
          ))}
        </div>
      </div>

      {/* Article Body */}
      <div className="prose-custom">
        <p className="font-body text-base text-foreground/85 leading-relaxed mb-8">
          {post.content.intro}
        </p>

        {post.content.sections.map((section, i) => (
          <div key={i} className="mb-8">
            <h2 className="font-heading text-2xl font-semibold text-foreground mb-4">
              {section.heading}
            </h2>
            <p className="font-body text-base text-foreground/85 leading-relaxed mb-4">
              {section.body}
            </p>
            {section.image === "community" && (
              <div className="rounded-xl overflow-hidden shadow-card my-6">
                <img
                  src={communityImg}
                  alt="Community meditation"
                  className="w-full h-56 sm:h-72 object-cover"
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </motion.article>
  );
};

export default BlogPostContent;

import { motion } from "framer-motion";
import { Calendar, Facebook, Twitter, Instagram, Share2 } from "lucide-react";
import authorImg from "@/assets/author-vrajesh.jpg";

interface Props {
  title: string;
  author: string;
  dateLabel: string;
  coverSrc: string;
  htmlBody: string;
}

const socialIcons = [
  { Icon: Facebook, label: "Facebook" },
  { Icon: Twitter, label: "Twitter" },
  { Icon: Instagram, label: "Instagram" },
  { Icon: Share2, label: "Share" },
];

const BlogPostContent = ({ title, author, dateLabel, coverSrc, htmlBody }: Props) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="flex-1 min-w-0 max-w-3xl"
    >
      <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight mb-3">
        {title}
      </h1>
      <div className="flex items-center gap-3 font-body text-sm text-muted-foreground mb-6">
        <span>{dateLabel}</span>
        <span className="w-1 h-1 rounded-full bg-muted-foreground/40" />
        <span>by {author}</span>
      </div>

      <div className="rounded-xl overflow-hidden mb-6 shadow-card">
        <img
          src={coverSrc}
          alt={title}
          className="w-full h-64 sm:h-80 md:h-96 object-cover"
        />
      </div>

      <div className="flex items-center justify-between mb-8 pb-6 border-b border-border/50">
        <div className="flex items-center gap-3">
          <img
            src={authorImg}
            alt={author}
            className="w-10 h-10 rounded-full object-cover border-2 border-primary/20"
          />
          <div className="flex items-center gap-1 font-body text-xs text-muted-foreground">
            <Calendar size={13} />
            <span>{dateLabel}</span>
            <span className="mx-1">|</span>
            <span>by {author}</span>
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

      <div
        className="prose-custom prose-headings:font-heading prose-p:font-body max-w-none text-foreground"
        dangerouslySetInnerHTML={{
          __html:
            htmlBody.trim() ||
            "<p class=\"text-muted-foreground\">No content yet…</p>",
        }}
      />
    </motion.article>
  );
};

export default BlogPostContent;

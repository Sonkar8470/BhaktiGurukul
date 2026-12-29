import { motion } from "framer-motion";
import { Calendar, Facebook, Link2, Twitter } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import authorImg from "@/assets/author-vrajesh.jpg";

interface Props {
  title: string;
  author: string;
  dateLabel: string;
  coverSrc: string;
  htmlBody: string;
}

const shareButton =
  "flex h-11 w-11 items-center justify-center rounded-lg border border-saffron text-primary transition-colors hover:bg-primary hover:text-primary-foreground";

const copyLink = async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    toast({ title: "Link copied" });
  } catch {
    toast({ title: "Could not copy the link", variant: "destructive" });
  }
};

const BlogPostContent = ({ title, author, dateLabel, coverSrc, htmlBody }: Props) => {
  const pageUrl = encodeURIComponent(window.location.href);
  const shareLinks = [
    { Icon: Facebook, label: "Share on Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${pageUrl}` },
    {
      Icon: Twitter,
      label: "Share on X",
      href: `https://twitter.com/intent/tweet?url=${pageUrl}&text=${encodeURIComponent(title)}`,
    },
  ];

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="flex-1 min-w-0 max-w-3xl"
    >
      <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl font-medium text-gold leading-tight mb-3">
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

      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-border/50">
        <div className="flex items-center gap-3">
          <img
            src={authorImg}
            alt={author}
            className="w-10 h-10 rounded-full object-cover border-2 border-primary/20"
          />
          <div className="flex items-center gap-1 whitespace-nowrap font-body text-xs text-muted-foreground">
            <Calendar size={13} />
            <span>{dateLabel}</span>
            <span className="mx-1">|</span>
            <span>by {author}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {shareLinks.map(({ Icon, label, href }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className={shareButton}>
              <Icon size={18} />
            </a>
          ))}
          <button type="button" onClick={copyLink} aria-label="Copy link" className={shareButton}>
            <Link2 size={18} />
          </button>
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

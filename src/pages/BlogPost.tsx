import { useParams, Link } from "react-router-dom";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { getPostBySlug, getRelatedPosts } from "@/lib/blogData";
import BlogPostContent from "@/components/blog/BlogPostContent";
import BlogPostSidebar from "@/components/blog/BlogPostSidebar";
import NotFound from "./NotFound";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPostBySlug(slug) : undefined;

  if (!post) return <NotFound />;

  const related = getRelatedPosts(post.slug);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      {/* Breadcrumb */}
      <div className="container mx-auto px-4 lg:px-8 py-4">
        <nav className="font-body text-sm text-muted-foreground flex items-center gap-2">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span>›</span>
          <Link to="/blog" className="hover:text-primary transition-colors">Blog</Link>
          <span>›</span>
          <span className="text-foreground truncate max-w-[200px] sm:max-w-none">{post.title}</span>
        </nav>
      </div>

      {/* Main Layout */}
      <div className="container mx-auto px-4 lg:px-8 pb-16">
        <div className="flex flex-col lg:flex-row gap-10">
          <BlogPostContent post={post} />
          <BlogPostSidebar currentSlug={post.slug} relatedPosts={related} />
        </div>
      </div>
      <SiteFooter />
    </div>
  );
};

export default BlogPost;

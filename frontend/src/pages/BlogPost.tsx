import { useParams, Link } from "react-router-dom";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { blogsPublicApi } from "@/api/index";
import { getBlogHtml } from "@/lib/blogContent";
import BlogPostContent from "@/components/blog/BlogPostContent";
import BlogPostSidebar from "@/components/blog/BlogPostSidebar";
import NotFound from "./NotFound";
import { useQuery } from "@tanstack/react-query";
import { resolveAssetUrl } from "@/lib/resolveAssetUrl";
import blogPlaceholder from "@/assets/blog-meditation-sunset.jpg";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();

  const { data: post, isPending, isError } = useQuery({
    queryKey: ["blogs", "public", "slug", slug],
    queryFn: () => blogsPublicApi.getBySlug(slug!),
    enabled: Boolean(slug),
  });

  const { data: listData } = useQuery({
    queryKey: ["blogs", "public", "related"],
    queryFn: () => blogsPublicApi.list({ page: 1, limit: 50 }),
  });

  if (!slug) return <NotFound />;
  if (isPending) {
    return (
      <div className="min-h-screen bg-background">
        <SiteHeader />
        <div className="container mx-auto px-4 py-24 text-center text-muted-foreground font-body text-sm">
          Loading article…
        </div>
        <SiteFooter />
      </div>
    );
  }
  if (isError || !post) return <NotFound />;

  const dateLabel =
    post.published_at != null
      ? new Date(post.published_at).toLocaleDateString(undefined, {
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      : new Date(post.created_at).toLocaleDateString(undefined, {
          year: "numeric",
          month: "long",
          day: "numeric",
        });

  const cover = resolveAssetUrl(post.cover_image_url) ?? blogPlaceholder;
  const htmlBody = getBlogHtml(post.content);

  const related =
    listData?.items
      ?.filter((p) => p.slug !== post.slug)
      .slice(0, 5)
      .map((p) => ({
        slug: p.slug,
        title: p.title,
        dateLabel:
          p.published_at != null
            ? new Date(p.published_at).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })
            : "",
        image: resolveAssetUrl(p.cover_image_url) ?? blogPlaceholder,
      })) ?? [];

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

      <div className="container mx-auto px-4 lg:px-8 pb-16">
        <div className="flex flex-col lg:flex-row gap-10">
          <BlogPostContent
            title={post.title}
            author={post.author_name}
            dateLabel={dateLabel}
            coverSrc={cover}
            htmlBody={htmlBody}
          />
          <BlogPostSidebar currentSlug={post.slug} relatedPosts={related} />
        </div>
      </div>
      <SiteFooter />
    </div>
  );
};

export default BlogPost;

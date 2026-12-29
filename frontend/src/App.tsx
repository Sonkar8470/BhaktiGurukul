import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import CartDrawer from "@/components/shop/CartDrawer";
import { CartProvider } from "@/hooks/useCart";
import AdminRouteGuard from "@/components/auth/AdminRouteGuard";
import Index from "./pages/Index.tsx";

const About = lazy(() => import("./pages/About.tsx"));
const Blog = lazy(() => import("./pages/Blog.tsx"));
const BlogPost = lazy(() => import("./pages/BlogPost.tsx"));
const Courses = lazy(() => import("./pages/Courses.tsx"));
const Teachings = lazy(() => import("./pages/Teachings.tsx"));
const Shop = lazy(() => import("./pages/Shop.tsx"));
const Contact = lazy(() => import("./pages/Contact.tsx"));
const Events = lazy(() => import("./pages/Events.tsx"));
const NotFound = lazy(() => import("./pages/NotFound.tsx"));
const Admin = lazy(() => import("./pages/Admin.tsx"));
const AdminBlogs = lazy(() => import("./pages/AdminBlogs.tsx"));
const AdminBlogEditor = lazy(() => import("./pages/AdminBlogEditor.tsx"));
const AdminCourses = lazy(() => import("./pages/AdminCourses.tsx"));
const AdminMedia = lazy(() => import("./pages/AdminMedia.tsx"));
const AdminEvents = lazy(() => import("./pages/AdminEvents.tsx"));
const AdminLearning = lazy(() => import("./pages/AdminLearning.tsx"));
const AdminLesson = lazy(() => import("./pages/AdminLesson.tsx"));
const AdminProducts = lazy(() => import("./pages/AdminProducts.tsx"));
const AdminOrders = lazy(() => import("./pages/AdminOrders.tsx"));
const AdminEnrolments = lazy(() => import("./pages/AdminEnrolments.tsx"));
const AdminMessages = lazy(() => import("./pages/AdminMessages.tsx"));
const AdminSettings = lazy(() => import("./pages/AdminSettings.tsx"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const RouteLoader = () => (
  <div className="min-h-[40vh] flex items-center justify-center bg-background text-muted-foreground font-body text-sm">
    Loading...
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <CartProvider>
        <BrowserRouter
          basename={import.meta.env.BASE_URL}
          future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
        >
          <CartDrawer />
          <Suspense fallback={<RouteLoader />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/teachings" element={<Teachings />} />
              <Route path="/events" element={<Events />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/contact" element={<Contact />} />
              <Route
                path="/admin"
                element={(
                  <AdminRouteGuard>
                    <Admin />
                  </AdminRouteGuard>
                )}
              />
              <Route
                path="/admin/blogs"
                element={(
                  <AdminRouteGuard>
                    <AdminBlogs />
                  </AdminRouteGuard>
                )}
              />
              <Route
                path="/admin/blogs/new"
                element={(
                  <AdminRouteGuard>
                    <AdminBlogEditor />
                  </AdminRouteGuard>
                )}
              />
              <Route
                path="/admin/blogs/:id/edit"
                element={(
                  <AdminRouteGuard>
                    <AdminBlogEditor />
                  </AdminRouteGuard>
                )}
              />
              <Route
                path="/admin/courses"
                element={(
                  <AdminRouteGuard>
                    <AdminCourses />
                  </AdminRouteGuard>
                )}
              />
              <Route
                path="/admin/media"
                element={(
                  <AdminRouteGuard>
                    <AdminMedia />
                  </AdminRouteGuard>
                )}
              />
              <Route
                path="/admin/events"
                element={(
                  <AdminRouteGuard>
                    <AdminEvents />
                  </AdminRouteGuard>
                )}
              />
              <Route
                path="/admin/learning"
                element={(
                  <AdminRouteGuard>
                    <AdminLearning />
                  </AdminRouteGuard>
                )}
              />
              <Route
                path="/admin/learning/lessons/:id"
                element={(
                  <AdminRouteGuard>
                    <AdminLesson />
                  </AdminRouteGuard>
                )}
              />
              <Route
                path="/admin/products"
                element={(
                  <AdminRouteGuard>
                    <AdminProducts />
                  </AdminRouteGuard>
                )}
              />
              <Route
                path="/admin/orders"
                element={(
                  <AdminRouteGuard>
                    <AdminOrders />
                  </AdminRouteGuard>
                )}
              />
              <Route
                path="/admin/enrolments"
                element={(
                  <AdminRouteGuard>
                    <AdminEnrolments />
                  </AdminRouteGuard>
                )}
              />
              <Route
                path="/admin/messages"
                element={(
                  <AdminRouteGuard>
                    <AdminMessages />
                  </AdminRouteGuard>
                )}
              />
              <Route
                path="/admin/settings"
                element={(
                  <AdminRouteGuard>
                    <AdminSettings />
                  </AdminRouteGuard>
                )}
              />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
        </CartProvider>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;

import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import BlogCard from "./BlogCard";
import { getFeaturedBlogs } from "@/hooks/useBlogs";
import { SectionHeading } from "@/components/kd";

export default function BlogsSection() {
  const featuredBlogs = getFeaturedBlogs();

  return (
    <section className="py-10 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Insights"
          title="Expert HVAC Insights"
          lead="Trends, technologies and best practice in commercial HVAC and refrigeration."
          aside={
            <Link to="/blogs" className="group inline-flex items-center gap-1.5 font-semibold text-kd-blue">
              View all articles
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          }
        />
        {/* Phones: swipeable row. md+: grid. */}
        <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4">
          {featuredBlogs.map((blog) => (
            <div key={blog.id} className="w-[80%] flex-none snap-start sm:w-[45%] md:w-auto">
              <BlogCard blog={blog} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

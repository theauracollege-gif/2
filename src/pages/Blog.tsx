import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { Calendar, User, ArrowRight } from "lucide-react";

const posts = [
  { title: "Top 10 Career Paths in Hotel Management", date: "Dec 1, 2025", author: "Dr. Rajesh", category: "Career" },
  { title: "Career Opportunities in Hotel Management Industry", date: "Nov 28, 2025", author: "Prof. Sharma", category: "Career" },
  { title: "How to Balance Work and Studies", date: "Nov 25, 2025", author: "Priya Patel", category: "Tips" },
  { title: "AI in Education: What to Expect", date: "Nov 20, 2025", author: "Dr. Kumar", category: "Technology" },
];

const Blog = () => (
  <Layout>
    <section className="relative text-white py-12 md:py-16 overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1504711434969-e33886168f5c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')"
        }}
      ></div>
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="container relative z-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Blog & News</h1>
      </div>
    </section>
    <section className="py-16 bg-background">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-6">
          {posts.map((post, i) => (
            <div key={i} className="bg-card rounded-2xl p-6 card-shadow hover:card-shadow-hover transition-all group">
              <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">{post.category}</span>
              <h3 className="text-xl font-semibold text-foreground mt-3 mb-2 group-hover:text-primary transition-colors">{post.title}</h3>
              <div className="flex gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Calendar className="h-4 w-4" />{post.date}</span>
                <span className="flex items-center gap-1"><User className="h-4 w-4" />{post.author}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Blog;

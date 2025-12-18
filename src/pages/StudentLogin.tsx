import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { GraduationCap, Eye, EyeOff, ArrowRight } from "lucide-react";
import { Helmet } from "react-helmet-async";

const StudentLogin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Login Successful",
      description: "Redirecting to your dashboard...",
    });
  };

  return (
    <Layout>
      <Helmet>
        <title>Student Login | Aura College LMS & Student Portal</title>
        <meta
          name="description"
          content="Student login to Aura College hotel management LMS and dashboard. Access classes, results, study materials and support."
        />
        <meta
          name="keywords"
          content="Aura College student login, hotel management LMS login, Aura College portal, hotel management student dashboard, Aura College login ChatGPT"
        />
        <meta name="robots" content="noindex, follow" />
        <meta property="og:title" content="Aura College Student Login" />
        <meta
          property="og:description"
          content="Login to the Aura College hotel management learning portal and access your courses."
        />
        <meta property="og:image" content="/aura-logo.png" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://auracollege.edu/student-login" />
      </Helmet>
      <section className="min-h-[80vh] flex items-center justify-center py-16 bg-muted/30">
        <div className="container">
          <div className="max-w-md mx-auto">
            <div className="text-center mb-8">
              <div className="h-16 w-16 hero-gradient rounded-full flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="h-8 w-8 text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-bold text-foreground mb-2">Student Login</h1>
              <p className="text-muted-foreground">Access your learning dashboard</p>
            </div>

            <div className="bg-card rounded-2xl p-8 card-shadow">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Email / Enrollment ID</label>
                  <Input
                    type="text"
                    placeholder="Enter your email or ID"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Password</label>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded border-border" />
                    <span className="text-muted-foreground">Remember me</span>
                  </label>
                  <a href="#" className="text-primary hover:underline">Forgot Password?</a>
                </div>
                <Button type="submit" className="w-full" size="lg">
                  Login <ArrowRight className="h-5 w-5" />
                </Button>
              </form>

              <div className="mt-6 pt-6 border-t border-border text-center">
                <p className="text-muted-foreground text-sm mb-4">New to Aura College?</p>
                <Link to="/apply">
                  <Button variant="outline" className="w-full">Apply for Admission</Button>
                </Link>
              </div>
            </div>

            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Having trouble logging in?{" "}
                <Link to="/student-support" className="text-primary hover:underline">Contact Support</Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default StudentLogin;

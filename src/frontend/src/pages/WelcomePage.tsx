import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "@tanstack/react-router";
import { Cake, Heart, Image, Sparkles, Star, Users } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";

const features = [
  {
    icon: Cake,
    title: "Set Birthday Dates",
    description:
      "Pick the exact day — no ages, just the date that matters. June 5th, forever.",
  },
  {
    icon: Users,
    title: "Invite Anyone",
    description:
      "Share a unique link with friends and family. No sign-up needed to send wishes.",
  },
  {
    icon: Heart,
    title: "Wish Wall",
    description:
      "A beautiful feed of heartfelt messages, all in one place for the birthday person.",
  },
  {
    icon: Image,
    title: "Custom Stickers",
    description:
      "Upload personal photos and images as stickers to decorate the celebration page.",
  },
];

const testimonials = [
  {
    name: "Sophie L.",
    text: "Happy Birthday Amelia! So many memories! Wish you the best year! ❤️",
    avatar: "S",
  },
  {
    name: "Mark T.",
    text: "32 never looked so good! Have an amazing day, you deserve it all! 🎉",
    avatar: "M",
  },
  {
    name: "Sarah G.",
    text: "Have the best celebration! Sending lots of love from across the miles! 💫",
    avatar: "S",
  },
];

export default function WelcomePage() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate({ to: "/" });
    }
  }, [isAuthenticated, navigate]);

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-card border-b border-border relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute top-10 left-10 w-40 h-40 rounded-full gradient-warm blur-3xl" />
          <div className="absolute bottom-10 right-10 w-60 h-60 rounded-full bg-accent blur-3xl opacity-60" />
        </div>

        <div className="max-w-5xl mx-auto px-4 py-20 sm:py-32 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 font-medium px-4 py-1.5 text-sm">
              <Sparkles className="w-3.5 h-3.5 mr-1.5" />
              Celebrate every birthday beautifully
            </Badge>

            <h1 className="font-display text-5xl sm:text-7xl font-bold text-foreground mb-6 leading-tight tracking-tight">
              Happy Birthday
              <br />
              <span className="text-primary">Made Personal</span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              Create a dedicated birthday page, invite friends to post wishes,
              and decorate with custom stickers. No sign-up needed to celebrate
              someone special.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => login()}
                data-ocid="hero-cta-signin"
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth text-base px-8 py-3 h-auto rounded-full font-semibold shadow-md"
              >
                <Cake className="w-5 h-5 mr-2" />
                Create a Birthday Page
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => {
                  document
                    .getElementById("how-it-works")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                data-ocid="hero-cta-learn"
                className="text-base px-8 py-3 h-auto rounded-full font-semibold border-border"
              >
                See how it works
              </Button>
            </div>
          </motion.div>

          {/* Mock preview card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-16 max-w-lg mx-auto bg-background rounded-3xl shadow-xl border border-border overflow-hidden"
          >
            <div className="bg-muted/40 px-6 py-4 border-b border-border flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-destructive/60" />
                <div className="w-3 h-3 rounded-full bg-secondary/80" />
                <div className="w-3 h-3 rounded-full bg-primary/60" />
              </div>
              <div className="flex-1 bg-card rounded-full px-3 py-1 text-xs text-muted-foreground text-center">
                birthday.app/celebrate/amelia-aug15
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-start gap-4 mb-5">
                <div className="bg-card border-2 border-border rounded-2xl px-4 py-3 text-center min-w-[64px] shadow-sm">
                  <div className="text-xs font-semibold text-primary uppercase tracking-wider">
                    August
                  </div>
                  <div className="font-display text-4xl font-bold text-foreground leading-none mt-1">
                    15
                  </div>
                </div>
                <div className="flex-1 pt-1">
                  <p className="text-xs text-muted-foreground mb-1">
                    Amelia is celebrating today!
                  </p>
                  <h3 className="font-display text-2xl font-bold text-foreground">
                    32nd Birthday!
                  </h3>
                </div>
              </div>

              <div className="space-y-3">
                {testimonials.map((t, i) => (
                  <motion.div
                    key={t.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + i * 0.15 }}
                    className="flex items-start gap-3 bg-muted/30 rounded-xl px-4 py-3"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-bold shrink-0">
                      {t.avatar}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-foreground mb-0.5">
                        {t.name}
                      </p>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {t.text}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-background py-20">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-display text-4xl font-bold text-foreground mb-4">
              Simple, joyful, personal
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Everything you need to make birthdays feel special — without the
              clutter.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border rounded-2xl p-6 flex gap-4 hover:shadow-md transition-smooth"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="bg-muted/30 border-t border-border py-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex justify-center gap-1 mb-6">
              {["s1", "s2", "s3", "s4", "s5"].map((key) => (
                <Star key={key} className="w-5 h-5 text-primary fill-primary" />
              ))}
            </div>
            <h2 className="font-display text-4xl font-bold text-foreground mb-4">
              Ready to celebrate?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Create your first birthday page in seconds. Share the link — no
              account needed for guests.
            </p>
            <Button
              size="lg"
              onClick={() => login()}
              data-ocid="bottom-cta-signin"
              className="bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth text-base px-10 py-3 h-auto rounded-full font-semibold shadow-md"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Get started free
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}

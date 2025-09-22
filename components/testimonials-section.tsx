import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    content:
      "StreamLine has revolutionized how we handle our daily operations. What used to take hours now takes minutes. The automation features are incredible!",
    author: "Sarah Chen",
    role: "Operations Director",
    company: "TechFlow Inc.",
    avatar: "/professional-woman-headshot.png",
    rating: 5,
  },
  {
    content:
      "The analytics dashboard gives us insights we never had before. We've increased our efficiency by 40% since implementing StreamLine.",
    author: "Michael Rodriguez",
    role: "CEO",
    company: "GrowthLabs",
    avatar: "/professional-man-headshot.png",
    rating: 5,
  },
  {
    content:
      "Security was our biggest concern, but StreamLine exceeded all our expectations. The compliance features are top-notch.",
    author: "Emily Johnson",
    role: "CTO",
    company: "SecureBase",
    avatar: "/professional-woman-headshot-glasses.png",
    rating: 5,
  },
  {
    content:
      "The team collaboration features have transformed how we work together. Remote work has never been this seamless.",
    author: "David Park",
    role: "Project Manager",
    company: "RemoteFirst Co.",
    avatar: "/professional-man-headshot-beard.png",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-muted/30 py-20 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Trusted by thousands of businesses worldwide
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            See what our customers have to say about StreamLine.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-7xl">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-2">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-card border-border">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-primary text-primary"
                      />
                    ))}
                  </div>
                  <blockquote className="text-card-foreground leading-relaxed mb-6">
                    &quot;{testimonial.content}&quot;
                  </blockquote>
                  <div className="flex items-center space-x-3">
                    <Avatar>
                      <AvatarImage
                        src={testimonial.avatar || "/placeholder.svg"}
                        alt={testimonial.author}
                      />
                      <AvatarFallback>
                        {testimonial.author
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold text-card-foreground">
                        {testimonial.author}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {testimonial.role} at {testimonial.company}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
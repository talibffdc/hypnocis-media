export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
}

export interface TestimonialsContent {
  tag: string;
  title: string;
  testimonials: TestimonialItem[];
}

export const testimonialsContent: TestimonialsContent = {
  tag: "Testimonials",
  title: "What our clients say",
  testimonials: [],
};

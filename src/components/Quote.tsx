import type { Testimonial } from "@/types/portfolio";

export function Quote({ testimonial, context }: { testimonial: Testimonial; context: string }) {
  return (
    <figure className="quote">
      <blockquote>{testimonial.quote}</blockquote>
      <figcaption>
        <strong>{testimonial.author}</strong>
        {testimonial.role}. {context}
      </figcaption>
    </figure>
  );
}

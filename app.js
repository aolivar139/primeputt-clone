const testimonials = document.querySelectorAll('.testimonial');
let currentTestimonial = 0;

function nextTestimonial() {
    testimonials[currentTestimonial].classList.remove('active');
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    testimonials[currentTestimonial].classList.add('active');
}

setInterval(nextTestimonial, 4000);
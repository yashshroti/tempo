gsap.from(".logo", {
  y: -20,
  opacity: 0,
  duration: 1,
  ease: "power3.out"
});

gsap.from(".nav-links a", {
  y: -10,
  opacity: 0,
  duration: 1,
  stagger: 0.1,
  delay: 0.2
});

gsap.from(".title", {
  y: 40,
  opacity: 0,
  duration: 1,
  delay: 0.4,
  ease: "power3.out"
});

gsap.from(".subtitle", {
  y: 30,
  opacity: 0,
  duration: 1,
  delay: 0.6
});

gsap.set(".cta-btn", {
    opacity: 0,
    scale: 0.9
});

gsap.to(".cta-btn", {
    opacity: 1,
    scale: 1,
    duration: 0.8,
    delay: 0.8,
    ease: "power3.out"
});
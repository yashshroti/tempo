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

gsap.from(".cta-btn", {
  scale: 0.8,
  opacity: 0,
  duration: 1,
  delay: 0.8,
  ease: "back.out(1.7)"
});
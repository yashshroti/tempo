
if (document.querySelector(".workspace-page")) {

    // Heading
    gsap.from(".workspace-page h1", {
        opacity: 0,
        y: 30,
        duration: 0.9,
        ease: "power4.out"
    });

    // Subtitle
    gsap.from(".workspace-page > p", {
        opacity: 0,
        y: 20,
        duration: 0.8,
        delay: 0.2,
        ease: "power3.out"
    });

    // Cards
    gsap.from(".workspace-card", {
        opacity: 0,
        y: 60,
        scale: 0.96,
        duration: 0.3,
        stagger: 0.15,
        delay: 0.4,
        ease: "power4.out",
        clearProps: "all"
    });

}
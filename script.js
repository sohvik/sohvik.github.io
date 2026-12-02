const sections = [...document.querySelectorAll('section')]
let options = {
  threshold: 0.5
}

const handleIntersect = (entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.body.style.backgroundColor = entry.target.getAttribute('data-color');
    }
  })
}

const observer = new IntersectionObserver(handleIntersect, options)

sections.forEach(section => {
  observer.observe(section)
})


/* kuvamodaali */

$(document).ready(function () {
  $("#project-slideshow img").on("click", function (e) {
    e.preventDefault();
    var src = $(this).attr("src");
    $("#modalImage").attr("src", src);
    var modal = new bootstrap.Modal(document.getElementById('imageModal'));
    modal.show();
  });
});



/* GSAP-koodit */
// use a script tag or an external JS file
document.addEventListener("DOMContentLoaded", (event) => {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother, ScrollToPlugin, SplitText, TextPlugin)
  // gsap code here!gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray(".project-section .project-desc h3").forEach((heading) => {
    gsap.from(heading, {
      opacity: 0,
      y: 30,
      duration: 1.0,
      ease: "circ.out",
      scrollTrigger: {
        trigger: heading,
        start: "top 85%",
        //scrub: 1, scroll-zoom!
        toggleActions: "play none none none",
        markers: true
      }
    });
  });


});
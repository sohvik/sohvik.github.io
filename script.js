const sections = [...document.querySelectorAll('section')]
let options = {
  threshold: 0.5
}

const handleIntersect = (entries) => {
  entries.forEach (entry => {
    if(entry.isIntersecting){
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



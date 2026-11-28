const indexProjects = [
    {
        id: 1,
        title: "Summit Supply",
        category: ["Web", "Backend"],
        description: "Verkkokauppan toteutus (sisältäen backendin ja frontendin)",
        slider: [
            {
                type: "video",
                src: "kuvat/summitsupply.mp4",
                poster: "cover-photo.jpg"
            },
            {
                type: "image",
                src: "kuvat/summitsupply_etusivu1.png",
                link: "#"
            },
            {
                type: "image",
                src: "kuvat/summitsupply_etusivu2.png",
                link: "#"
            },
            {
                type: "image",
                src: "kuvat/summitsupply_tuotesivu.png",
                link: "#"
            }
        ]
    },
    {
        id: 2,
        title: "Another Project",
        category: ["Web", "Frontend"],
        description: "Kuvaus projekti 2",
        slider: [
            {
                type: "image",
                src: "kuvat/project2_slide1.png",
                link: "#"
            },
            {
                type: "image",
                src: "kuvat/project2_slide2.png",
                link: "#"
            }
        ]
    }
];

// Target the swiper wrapper
const wrapper = document.querySelector(".swiper-wrapper");

// Generate slides dynamically
indexProjects.forEach(project => {
    project.slider.forEach(slide => {
        const slideDiv = document.createElement("div");
        slideDiv.classList.add("swiper-slide");

        if (slide.type === "video") {
            slideDiv.innerHTML = `
        <div class="index-product">
          <div class="video-container">
            <video src="${slide.src}" poster="${slide.poster}" autoplay muted loop>
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      `;
        } else if (slide.type === "image") {
            slideDiv.innerHTML = `
        <div class="index-product">
          <a href="${slide.link || '#'}"><img src="${slide.src}" alt="${project.title}"></a>
        </div>
      `;
        }

        wrapper.appendChild(slideDiv);
    });
});


window.addEventListener("DOMContentLoaded", () => {
    let displayData = indexProjects.map(function(project_items) {
        return project_items;
    });
    
    console.log(displayData);
})
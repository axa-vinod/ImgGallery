const images = [
    {
        src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
        title: "Adventure Awaits"
    },
    {
        src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200",
        title: "Lake view"
    },
    {
        src: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1200",
        title: "Gentle Waves"
    },
    {
        src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200",
        title: "Mountain views "   },
    {
        src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200",
        title: "Valley Landscape"
    },
    {
        src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200",
        title: "River Journey"
    },
    {
        src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200",
        title: "Deep Forest"
    },
    {
        src: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=1200",
        title: "Peaceful Lake"
    }
];

const gallery = document.getElementById("gallery");
const mainImage = document.getElementById("mainImage");
const imageTitle = document.getElementById("imageTitle");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const closeBtn = document.getElementById("closeBtn");

let currentIndex = 0;

function displayImage(index){

    if(index < 0){
        index = images.length - 1;
    }

    if(index >= images.length){
        index = 0;
    }

    currentIndex = index;

    mainImage.src = images[index].src;
    imageTitle.textContent = images[index].title;

    const thumbnails =
        document.querySelectorAll(".thumbnail");

    thumbnails.forEach(thumb =>
        thumb.classList.remove("active")
    );

    thumbnails[index].classList.add("active");
}

function createGallery(){

    images.forEach((image,index)=>{

        const img =
            document.createElement("img");

        img.src = image.src;
        img.alt = image.title;
        img.classList.add("thumbnail");

        img.addEventListener("click",()=>{
            displayImage(index);
        });

        gallery.appendChild(img);
    });

    displayImage(0);
}

prevBtn.addEventListener("click",()=>{
    displayImage(currentIndex - 1);
});

nextBtn.addEventListener("click",()=>{
    displayImage(currentIndex + 1);
});

mainImage.addEventListener("click",()=>{

    lightbox.style.display = "flex";
    lightboxImg.src = images[currentIndex].src;
});

closeBtn.addEventListener("click",()=>{
    lightbox.style.display = "none";
});

lightbox.addEventListener("click",(e)=>{
    if(e.target === lightbox){
        lightbox.style.display = "none";
    }
});

document.addEventListener("keydown",(e)=>{

    if(e.key === "ArrowLeft"){
        displayImage(currentIndex - 1);
    }

    if(e.key === "ArrowRight"){
        displayImage(currentIndex + 1);
    }

    if(e.key === "Escape"){
        lightbox.style.display = "none";
    }
});

setInterval(()=>{
    displayImage(currentIndex + 1);
},5000);

createGallery();
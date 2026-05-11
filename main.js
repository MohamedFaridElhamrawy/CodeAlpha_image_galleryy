// --- Data: 40 Image Gallery Production Array (10 per category) ---
const galleryData = [
    // --- NATURE (10) ---
    { id: 1, src: "https://images.unsplash.com/photo-1510784722466-f2aa9c52fff6?w=800&q=80", category: "nature", title: "Forest Mist" },
    { id: 2, src: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&q=80", category: "nature", title: "Mountain Peak" },
    { id: 3, src: "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=800&q=80", category: "nature", title: "Deep Woods" },
    { id: 4, src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80", category: "nature", title: "Jungle Path" },
    { id: 5, src: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80", category: "nature", title: "River Bend" },
    { id: 6, src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80", category: "nature", title: "Morning Fog" },
    { id: 7, src: "https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=800&q=80", category: "nature", title: "Pine Valley" },
    { id: 8, src: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800&q=80", category: "nature", title: "Autumn Leaves" },
    { id: 9, src: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800&q=80", category: "nature", title: "Waterfall" },
    { id: 10, src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80", category: "nature", title: "Desert Dunes" },

    // --- TECHNOLOGY (10) ---
    { id: 11, src: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80", category: "technology", title: "Circuit Core" },
    { id: 12, src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80", category: "technology", title: "Digital Setup" },
    { id: 13, src: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80", category: "technology", title: "Matrix Code" },
    { id: 14, src: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80", category: "technology", title: "Cyber Security" },
    { id: 15, src: "https://images.unsplash.com/photo-1531297180b77-2b4109714392?w=800&q=80", category: "technology", title: "Server Rack" },
    { id: 16, src: "https://images.unsplash.com/photo-1518932945647-7a3c9692214f?w=800&q=80", category: "technology", title: "Hardware Data" },
    { id: 17, src: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80", category: "technology", title: "Global Network" },
    { id: 18, src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80", category: "technology", title: "Coding Station" },
    { id: 19, src: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&q=80", category: "technology", title: "Motherboard" },
    { id: 20, src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80", category: "technology", title: "Data Visualization" },

    // --- CARS (10) ---
    { id: 21, src: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800&q=80", category: "cars", title: "Neon Drifter" },
    { id: 22, src: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=80", category: "cars", title: "Classic Chrome" },
    { id: 23, src: "https://images.unsplash.com/photo-1503371471593-9c8e1a5f64ee?w=800&q=80", category: "cars", title: "Speed Demon" },
    { id: 24, src: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80", category: "cars", title: "Sportscar Red" },
    { id: 25, src: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80", category: "cars", title: "Supercar Track" },
    { id: 26, src: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80", category: "cars", title: "Luxury Drive" },
    { id: 27, src: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=800&q=80", category: "cars", title: "Vintage Mustang" },
    { id: 28, src: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=800&q=80", category: "cars", title: "Night Rider" },
    { id: 29, src: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?w=800&q=80", category: "cars", title: "Urban Engine" },
    { id: 30, src: "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?w=800&q=80", category: "cars", title: "Highway Cruiser" },

    // --- ANIMALS (10) ---
    { id: 31, src: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=800&q=80", category: "animals", title: "Majestic Lion" },
    { id: 32, src: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?w=800&q=80", category: "animals", title: "Puppy Eyes" },
    { id: 33, src: "https://images.unsplash.com/photo-1555169062-013468b47731?w=800&q=80", category: "animals", title: "Colorful Macaw" },
    { id: 34, src: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800&q=80", category: "animals", title: "Panda Bamboo" },
    { id: 35, src: "https://images.unsplash.com/photo-1456926631375-92c8ce872def?w=800&q=80", category: "animals", title: "Wild Leopard" },
    { id: 36, src: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=800&q=80", category: "animals", title: "Red Fox" },
    { id: 37, src: "https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?w=800&q=80", category: "animals", title: "Elephant Herd" },
    { id: 38, src: "https://images.unsplash.com/photo-1534567153574-2b12153a87f0?w=800&q=80", category: "animals", title: "Polar Bear" },
    { id: 39, src: "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=800&q=80", category: "animals", title: "Sea Turtle" },
    { id: 40, src: "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=800&q=80", category: "animals", title: "Pug Life" }
];

// --- DOM Elements ---
const gridContainer = document.getElementById('gallery-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.lightbox-close');
const prevBtn = document.querySelector('.lightbox-prev');
const nextBtn = document.querySelector('.lightbox-next');
const currentImgSpan = document.getElementById('current-img');
const totalImgsSpan = document.getElementById('total-imgs');
const mobileMenuBtn = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

let currentFilteredData = [...galleryData];
let currentIndex = 0;

// --- Initialize Gallery ---
function renderGallery(data) {
    gridContainer.innerHTML = '';
    data.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = `gallery-item fade-in-scroll`;
        div.dataset.index = index;
        
        div.innerHTML = `
            <img src="${item.src}" alt="${item.title}" loading="lazy">
            <div class="item-overlay">
                <h3>${item.title}</h3>
                <p>${item.category}</p>
            </div>
        `;
        
        // Image load event for smooth fade-in
        const img = div.querySelector('img');
        img.onload = () => img.classList.add('loaded');

        // Lightbox trigger
        div.addEventListener('click', () => openLightbox(index));
        
        gridContainer.appendChild(div);
    });
    
    // Re-observe newly injected items
    observeScrollAnimations();
}

// --- Filter Logic ---
filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Active Class Swap
        filterBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');

        const filterValue = e.target.getAttribute('data-filter');
        
        if(filterValue === 'all') {
            currentFilteredData = [...galleryData];
        } else {
            currentFilteredData = galleryData.filter(item => item.category === filterValue);
        }
        
        // Add tiny delay for smooth re-render transition
        gridContainer.style.opacity = 0;
        setTimeout(() => {
            renderGallery(currentFilteredData);
            gridContainer.style.opacity = 1;
        }, 300);
    });
});

gridContainer.style.transition = 'opacity 0.3s ease';

// --- Lightbox Logic ---
function openLightbox(index) {
    currentIndex = index;
    updateLightboxContent();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden'; 
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
    setTimeout(() => { lightboxImg.src = ''; }, 400); 
}

function updateLightboxContent() {
    lightboxImg.classList.remove('loaded');
    const item = currentFilteredData[currentIndex];
    
    // Simulate loading handling
    const newImg = new Image();
    newImg.src = item.src;
    newImg.onload = () => {
        lightboxImg.src = item.src;
        lightboxImg.alt = item.title;
        lightboxImg.classList.add('loaded');
    };

    currentImgSpan.textContent = currentIndex + 1;
    totalImgsSpan.textContent = currentFilteredData.length;
}

function nextImage() {
    currentIndex = (currentIndex + 1) % currentFilteredData.length;
    updateLightboxContent();
}

function prevImage() {
    currentIndex = (currentIndex - 1 + currentFilteredData.length) % currentFilteredData.length;
    updateLightboxContent();
}

// Lightbox Event Listeners
closeBtn.addEventListener('click', closeLightbox);
nextBtn.addEventListener('click', nextImage);
prevBtn.addEventListener('click', prevImage);
lightbox.querySelector('.lightbox-overlay').addEventListener('click', closeLightbox);

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
});

// --- Scroll Animations (Intersection Observer) ---
function observeScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    document.querySelectorAll('.fade-in-scroll').forEach(el => observer.observe(el));
}

// --- Mobile Menu Toggle ---
mobileMenuBtn.addEventListener('click', () => {
    mobileMenuBtn.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Hide menu on scroll or link click
window.addEventListener('scroll', () => navLinks.classList.remove('active'));
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('active'));
});

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
    renderGallery(galleryData);
    observeScrollAnimations();
});
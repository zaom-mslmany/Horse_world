const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
        navLinks.classList.toggle("show");
    });
}

const themeBtn = document.getElementById("theme") || document.getElementById("themeBtn");

if (themeBtn) {
    try {
        if (localStorage.getItem("theme") === "dark") {
            document.body.classList.add("dark-mode", "dark");
            themeBtn.textContent = "☀️";
        }
    } catch (e) {}

    themeBtn.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");
        document.body.classList.toggle("dark");
        const isDark = document.body.classList.contains("dark-mode");
        themeBtn.textContent = isDark ? "☀️" : "☾";

        try {
            localStorage.setItem("theme", isDark ? "dark" : "light");
        } catch (e) {}
    });
}

const galleryImages = document.querySelectorAll(".gallery-container img");

galleryImages.forEach(function (image) {
    image.addEventListener("click", function () {
        const preview = document.createElement("div");

        preview.classList.add("image-preview");

        preview.innerHTML = `
            <span class="close-preview">&times;</span>
            <img src="${image.src}" alt="${image.alt}">
        `;

        document.body.appendChild(preview);

        preview.addEventListener("click", function () {
            preview.remove();
        });
    });
});

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        alert("Thank you for contacting Horse World!");

        contactForm.reset();
    });
}

const breeds = [
    {
        id: 'arabian',
        name: 'Arabian Horse',
        type: 'light',
        short: 'Known for its beauty, intelligence and endurance.',
        desc: 'The Arabian horse is one of the oldest and most famous horse breeds in the world. It is admired for its beauty, intelligence and endurance.',
        origin: 'Arabian Peninsula',
        traits: 'Elegant body, arched neck and high endurance.',
        personality: 'Intelligent, energetic and loyal.'
    },
    {
        id: 'thoroughbred',
        name: 'Thoroughbred',
        type: 'light',
        short: 'A powerful horse known for speed and racing.',
        desc: 'The Thoroughbred is the world’s leading racehorse. It is bred for speed, agility and spirit, and also excels in jumping and eventing.',
        origin: 'England',
        traits: 'Tall and lean, long legs, deep chest and great speed.',
        personality: 'Spirited, quick and highly competitive.'
    },
    {
        id: 'friesian',
        name: 'Friesian Horse',
        type: 'heavy',
        short: 'Famous for its elegant appearance and black coat.',
        desc: 'The Friesian is a graceful black horse with a flowing mane and feathered legs. It is popular in dressage, carriage driving and films.',
        origin: 'Friesland, Netherlands',
        traits: 'Jet-black coat, long wavy mane and a high-stepping trot.',
        personality: 'Gentle, willing and calm.'
    },
    {
        id: 'andalusian',
        name: 'Andalusian',
        type: 'light',
        short: 'A noble Spanish horse with a proud presence.',
        desc: 'The Andalusian, also called the Pura Raza Española, has been prized for centuries as a royal and military horse and is a favorite in classical dressage.',
        origin: 'Iberian Peninsula, Spain',
        traits: 'Strong, compact body, thick mane and a rounded, athletic build.',
        personality: 'Intelligent, sensitive and cooperative.'
    },
    {
        id: 'akhal-teke',
        name: 'Akhal-Teke',
        type: 'rare',
        short: 'A rare desert horse with a metallic shine.',
        desc: 'The Akhal-Teke is one of the oldest breeds in the world. Its coat has a natural metallic shine, and it is famous for stamina in harsh desert conditions.',
        origin: 'Turkmenistan',
        traits: 'Slim body, long neck and a shimmering coat.',
        personality: 'Loyal to one rider, spirited and intelligent.'
    },
    {
        id: 'quarter',
        name: 'Quarter Horse',
        type: 'light',
        short: 'The fastest horse over short distances.',
        desc: 'The Quarter Horse is the most popular breed in the United States. It is named for its speed over a quarter mile and is widely used in ranch work and rodeo.',
        origin: 'United States',
        traits: 'Muscular body, powerful hindquarters and quick acceleration.',
        personality: 'Calm, friendly and easy to train.'
    },
    {
        id: 'appaloosa',
        name: 'Appaloosa',
        type: 'light',
        short: 'Easy to recognize by its spotted coat.',
        desc: 'The Appaloosa is known for its unique spotted coat patterns. It was developed by the Nez Perce people and is valued as a versatile riding horse.',
        origin: 'North America',
        traits: 'Spotted coat, striped hooves and mottled skin.',
        personality: 'Friendly, alert and willing.'
    },
    {
        id: 'clydesdale',
        name: 'Clydesdale',
        type: 'heavy',
        short: 'A tall draft horse with feathered feet.',
        desc: 'The Clydesdale is a powerful draft horse that was bred to pull heavy loads on farms and in cities. It is known for its height and eye-catching white markings.',
        origin: 'Scotland',
        traits: 'Very tall and strong, with long feathering on the lower legs.',
        personality: 'Gentle, patient and hardworking.'
    },
    {
        id: 'marwari',
        name: 'Marwari',
        type: 'rare',
        short: 'A rare horse with unique inward-curving ears.',
        desc: 'The Marwari is a rare and distinctive breed once used by Indian warriors. It is known for its courage, loyalty and unusual appearance.',
        origin: 'India',
        traits: 'Ears that curve inward and touch at the tips, with a strong, light body.',
        personality: 'Brave, loyal and alert.'
    },
    {
        id: 'shire',
        name: 'Shire',
        type: 'heavy',
        short: 'One of the largest horse breeds in the world.',
        desc: 'The Shire is one of the largest horse breeds. It was once used to pull plows and carts, and today it is loved for its size and gentle nature.',
        origin: 'England',
        traits: 'Huge, powerful body with great strength and heavy feathering.',
        personality: 'Strong yet calm and docile.'
    }
];

const EXT = ['jpg', 'jpeg', 'png', 'webp', 'avif'];

const imgTag = (id, name, cls = '') => `
    <img
        class="${cls}"
        src="../images/${id}.jpg"
        data-i="0"
        alt="${name}"
        onerror="nextImg(this,'${id}')">
`;

function nextImg(el, id) {
    const i = +el.dataset.i + 1;

    if (i < EXT.length) {
        el.dataset.i = i;
        el.src = '../images/' + id + '.' + EXT[i];
    } else {
        el.onerror = null;
        el.style.visibility = 'hidden';
    }
}

const grid = document.getElementById('grid');

if (grid) {
    const per = 6;
    const pager = document.getElementById('pager');
    const pages = Math.ceil(breeds.length / per);
    let page = 1;

    const render = () => {
        grid.innerHTML = breeds
            .slice((page - 1) * per, page * per)
            .map(b => `
                <article class="card">
                    <div class="img">
                        ${imgTag(b.id, b.name)}
                    </div>
                    <div class="body">
                        <h3>${b.name}</h3>
                        <p>${b.short}</p>
                        <a href="horse-details.html?breed=${b.id}">
                            Discover More →
                        </a>
                    </div>
                </article>
            `)
            .join('');

        pager.innerHTML = Array
            .from({ length: pages }, (_, i) => `
                <button
                    class="${i + 1 === page ? 'on' : ''}"
                    data-p="${i + 1}"
                >
                    ${i + 1}
                </button>
            `)
            .join('');

        pager.querySelectorAll('button').forEach(btn => {
            btn.addEventListener('click', () => {
                page = +btn.dataset.p;
                render();
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        });
    };

    render();
}

const box = document.getElementById('details');

if (box) {
    const id = new URLSearchParams(location.search).get('breed');
    const b = breeds.find(x => x.id === id);

    if (b) {
        document.title = b.name + ' | Horse World';

        box.innerHTML = `
            ${imgTag(b.id, b.name, 'pic')}
            <div class="info">
                <span class="eyebrow">
                    Discover The Beauty
                </span>
                <h1 class="title">
                    ${b.name}
                </h1>
                <p class="desc">
                    ${b.desc}
                </p>
                <div class="fact">
                    <h3>Origin</h3>
                    <p>${b.origin}</p>
                </div>
                <div class="fact">
                    <h3>Characteristics</h3>
                    <p>${b.traits}</p>
                </div>
                <div class="fact">
                    <h3>Personality</h3>
                    <p>${b.personality}</p>
                </div>
                <a class="btn" href="horse-breeds.html">
                    Back To Breeds
                </a>
            </div>
        `;
    } else {
        box.innerHTML = `
            <div class="info">
                <h1 class="title">
                    Breed not found
                </h1>
                <p class="desc">
                    Choose a breed from the list to see its details.
                </p>
                <a class="btn" href="horse-breeds.html">
                    Back To Breeds
                </a>
            </div>
        `;
    }
}




function showTip() {
    const tipEl = document.getElementById("tip");
    if (!tipEl) return;

    tipEl.textContent = tipEl.textContent.trim()
        ? ""
        : "Always wear a helmet when riding a horse!";
}

function showFact() {
    const factEl = document.getElementById("fact");
    if (!factEl) return;

    factEl.textContent = factEl.textContent.trim()
        ? ""
        : "Show Jumping is a popular equestrian sport!";
}
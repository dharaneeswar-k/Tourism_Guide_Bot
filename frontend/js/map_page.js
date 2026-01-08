
const heritageSites = [
    {
        name: "Meenakshi Amman Temple",
        location: "Madurai",
        lat: 9.9195,
        lon: 78.1193,
        desc: "A historic Hindu temple located on the southern bank of the Vaigai River.",
        rules: ["Strict Dress Code: No shorts/sleeveless", "Mobile Phones not allowed inside"],
        timings: "5:00 AM - 12:30 PM, 4:00 PM - 10:00 PM",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Madurai_Meenakshi_Amman_Temple_West_Tower.jpg/600px-Madurai_Meenakshi_Amman_Temple_West_Tower.jpg"
    },
    {
        name: "Brihadeeswarar Temple",
        location: "Thanjavur",
        lat: 10.7828,
        lon: 79.1318,
        desc: "A UNESCO World Heritage Site known for its massive 1000-year-old vimana.",
        rules: ["Footwear must be left outside", "Photography allowed in outer precincts"],
        timings: "6:00 AM - 12:30 PM, 4:00 PM - 8:30 PM",
        image: "https://upload.wikimedia.org/wikipedia/commons/6/6d/Brihadisvara_Temple_2.jpg"
    },
    {
        name: "Shore Temple",
        location: "Mahabalipuram",
        lat: 12.6111,
        lon: 80.1969,
        desc: "Structural temples built with blocks of granite, dating from the 8th century AD.",
        rules: ["Entry Ticket Required", "Respect the monuments"],
        timings: "6:00 AM - 6:00 PM",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/The_Shore_Temple.jpg/600px-The_Shore_Temple.jpg"
    },
    {
        name: "Ramanathaswamy Temple",
        location: "Rameswaram",
        lat: 9.2881,
        lon: 79.3174,
        desc: "One of the twelve Jyotirlinga temples, famous for its long corridors.",
        rules: ["Traditional wear required", "No electronics near sanctum"],
        timings: "5:00 AM - 1:00 PM, 3:00 PM - 9:00 PM",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Rameswaram_Temple_Corridor.jpg/600px-Rameswaram_Temple_Corridor.jpg"
    },
    {
        name: "Gangaikonda Cholapuram",
        location: "Ariyalur",
        lat: 11.2057,
        lon: 79.4526,
        desc: "Capital of the Chola dynasty, known for its massive temple rivaling Thanjavur.",
        rules: ["Footwear must be left outside", "Maintain Silence"],
        timings: "6:00 AM - 12:00 PM, 4:00 PM - 8:00 PM",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Gangaikonda_Cholapuram_Temple_Vimana.jpg/600px-Gangaikonda_Cholapuram_Temple_Vimana.jpg"
    },
    {
        name: "Pancha Rathas",
        location: "Mahabalipuram",
        lat: 12.6080,
        lon: 80.1895,
        desc: "Monolithic rock-cut temples in the form of chariots, a UNESCO site.",
        rules: ["Entry Ticket Required", "No climbing on sculptures"],
        timings: "6:00 AM - 6:00 PM",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Pancha_Rathas_View.jpg/600px-Pancha_Rathas_View.jpg"
    },
    {
        name: "Vivekananda Rock Memorial",
        location: "Kanyakumari",
        lat: 8.0780,
        lon: 77.5550,
        desc: "Iconic monument built on a rock island, honoring Swami Vivekananda.",
        rules: ["Ferry Ticket Required", "Life jackets mandatory on ferry"],
        timings: "8:00 AM - 4:00 PM",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Vivekananda_Rock_Memorial_Kanyakumari_2005.jpg/600px-Vivekananda_Rock_Memorial_Kanyakumari_2005.jpg"
    },
    {
        name: "Thirumalai Nayakkar Mahal",
        location: "Madurai",
        lat: 9.9142,
        lon: 78.1214,
        desc: "A 17th-century palace known for its giant pillars and fusion of Dravidian and Islamic styles.",
        rules: ["Light & Sound Show in evenings", "Entry Ticket Required"],
        timings: "9:00 AM - 5:00 PM",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Thirumalai_Nayakkar_Mahal_Madurai_India.jpg/600px-Thirumalai_Nayakkar_Mahal_Madurai_India.jpg"
    },
    {
        name: "Gingee Fort",
        location: "Tiruvannamalai",
        lat: 12.2566,
        lon: 79.4000,
        desc: "Known as the 'Troy of the East', a massive fortress complex atop three hills.",
        rules: ["Carry water", "Steep climb"],
        timings: "9:00 AM - 4:30 PM",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Gingee_Fort_View.jpg/600px-Gingee_Fort_View.jpg"
    },
    {
        name: "Srirangam Temple",
        location: "Trichy",
        lat: 10.8622,
        lon: 78.6901,
        desc: "The largest functioning Hindu temple in the world, located on an island.",
        rules: ["Strict Dress Code", "Non-Hindus restricted in inner sanctum"],
        timings: "6:00 AM - 9:00 PM",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Srirangam_Temple_Gopuram.jpg/600px-Srirangam_Temple_Gopuram.jpg"
    },
    {
        name: "Kailasanathar Temple",
        location: "Kanchipuram",
        lat: 12.8424,
        lon: 79.6946,
        desc: "Oldest structure in Kanchipuram, known for its magnificent sandstone carvings.",
        rules: ["No flash photography", "Shoe removal required"],
        timings: "6:00 AM - 12:00 PM, 4:00 PM - 7:00 PM",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Kailasanathar_Temple_Kanchipuram.jpg/600px-Kailasanathar_Temple_Kanchipuram.jpg"
    },
    {
        name: "Vellore Fort",
        location: "Vellore",
        lat: 12.9205,
        lon: 79.1325,
        desc: "A 16th-century granite fort surrounded by a deep moat.",
        rules: ["Museum entry fee applicable", "Open to public"],
        timings: "8:00 AM - 6:00 PM",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Vellore_Fort_Moat.jpg/600px-Vellore_Fort_Moat.jpg"
    },
    {
        name: "Hogenakkal Falls",
        location: "Dharmapuri",
        lat: 12.1182,
        lon: 77.7737,
        desc: "Often called the 'Niagara of India', famous for medicinal baths and coracle rides.",
        rules: ["Life jacket mandatory for boating", "Be careful of slippery rocks"],
        timings: "6:00 AM - 6:00 PM",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Hogenakkal_Falls_View.jpg/600px-Hogenakkal_Falls_View.jpg"
    },
    {
        name: "Ooty Botanical Gardens",
        location: "Ooty",
        lat: 11.4194,
        lon: 76.7113,
        desc: "A stunning garden in the Nilgiri Hills, established in 1848.",
        rules: ["No plucking flowers", "Plastic-free zone"],
        timings: "7:00 AM - 6:30 PM",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Ooty_Botanical_Garden_Flower_Show.jpg/600px-Ooty_Botanical_Garden_Flower_Show.jpg"
    },
    {
        name: "Kodaikanal Lake",
        location: "Kodaikanal",
        lat: 10.2381,
        lon: 77.4892,
        desc: "A star-shaped man-made lake, the center of Kodaikanal's tourism.",
        rules: ["Boating fees apply", "No swimming"],
        timings: "6:00 AM - 5:00 PM",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Kodaikanal_Lake_View.jpg/600px-Kodaikanal_Lake_View.jpg"
    },
    {
        name: "Thillai Nataraja Temple",
        location: "Chidambaram",
        lat: 11.3996,
        lon: 79.6935,
        desc: "Dedicated to Lord Shiva as the Lord of Dance (Nataraja).",
        rules: ["Traditional dress code", "Dikshitars manage the temple"],
        timings: "6:00 AM - 10:00 PM",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Chidambaram_Nataraja_Temple_Gopuram.jpg/600px-Chidambaram_Nataraja_Temple_Gopuram.jpg"
    },
    {
        name: "Pichavaram Mangroves",
        location: "Cuddalore",
        lat: 11.4307,
        lon: 79.7797,
        desc: "Second largest mangrove forest in the world, offering scenic boating.",
        rules: ["Boating times are weather dependent", "Do not disturb wildlife"],
        timings: "8:00 AM - 5:00 PM",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Pichavaram_Mangrove_Forest_Boating.jpg/600px-Pichavaram_Mangrove_Forest_Boating.jpg"
    },
    {
        name: "Dhanushkodi",
        location: "Rameswaram",
        lat: 9.1772,
        lon: 79.4143,
        desc: "The 'Ghost Town' at the tip of India, with ruins from the 1964 cyclone.",
        rules: ["Entry restricted after 5 PM", "4x4 Jeep access only for some parts"],
        timings: "6:00 AM - 5:00 PM",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Dhanushkodi_Ruins.jpg/600px-Dhanushkodi_Ruins.jpg"
    },
    {
        name: "Chettinad Palace",
        location: "Karaikudi",
        lat: 10.0768,
        lon: 78.7758,
        desc: "A magnificent example of Chettinad architecture with Italian marble and teak.",
        rules: ["Private property, entry fee checks required", "Photography fees apply"],
        timings: "9:00 AM - 5:00 PM",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Chettinad_Palace_Kanadukathan.jpg/600px-Chettinad_Palace_Kanadukathan.jpg"
    },
    {
        name: "Srivilliputhur Andal Temple",
        location: "Virudhunagar",
        lat: 9.5106,
        lon: 77.6256,
        desc: "Its massive gateway tower is the emblem of the Tamil Nadu government.",
        rules: ["Respect religious customs", "Strict timings"],
        timings: "6:00 AM - 1:00 PM, 4:00 PM - 9:00 PM",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Srivilliputhur_Andal_Temple.jpg/600px-Srivilliputhur_Andal_Temple.jpg"
    }
];

let map, userMarker, routeLayer;
let currentDist = 0, currentDuration = 0;

function initMap() {
    map = L.map('map', {
        zoomControl: false // We will add custom controls if needed or keep it clean
    }).setView([10.7905, 78.7047], 7);

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap &copy; CARTO',
        subdomains: 'abcd',
        maxZoom: 19
    }).addTo(map);

    heritageSites.forEach(site => {
        const marker = L.marker([site.lat, site.lon], {
            title: site.name
        }).addTo(map);

        marker.on('click', () => {
            openCard(site);
        });
    });

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(pos => {
            const { latitude, longitude } = pos.coords;
            addUserMarker(latitude, longitude);
        }, err => {
            console.log("Location denied, defaulting...");
        });
    }
}

function addUserMarker(lat, lon) {
    if (userMarker) map.removeLayer(userMarker);
    const userIcon = L.divIcon({
        className: 'user-marker-icon',
        html: '<div style="background-color: #3b82f6; width: 15px; height: 15px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 10px #3b82f6;"></div>',
        iconSize: [20, 20]
    });
    userMarker = L.marker([lat, lon], { icon: userIcon }).addTo(map);
    window.userLat = lat;
    window.userLon = lon;
}

let selectedSite = null;

function openCard(site) {
    selectedSite = site;
    document.getElementById('site-name').innerText = site.name;
    document.getElementById('site-desc').innerText = site.desc;

    document.getElementById('site-dist').innerHTML = `<i class="fa-solid fa-location-arrow"></i> Tap 'Get Directions'`;
    document.getElementById('site-time').innerHTML = `<i class="fa-regular fa-clock"></i> ${site.timings.split(',')[0]}...`;

    document.getElementById('info-card').classList.add('active');

    map.flyTo([site.lat, site.lon], 10, { duration: 1.5 });
}

function closeCard() {
    document.getElementById('info-card').classList.remove('active');
    selectedSite = null;
    map.flyTo([10.7905, 78.7047], 7, { duration: 1.5 });
}

async function getRoute() {
    if (!selectedSite) return;
    if (!window.userLat) {
        alert("Please enable location to get directions!");
        window.userLat = 13.0827;
        window.userLon = 80.2707;
        addUserMarker(window.userLat, window.userLon);
    }

    const btn = document.getElementById('btn-get-route');
    btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Calculating...`;
    btn.disabled = true;

    try {
        const payload = {
            lat: window.userLat,
            lon: window.userLon,
            destination: selectedSite.location, // or use lat/lon if backend supports
        };

        const response = await fetch('/api/route-data', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const data = await response.json();

        if (data.error) throw new Error(data.error);

        if (routeLayer) map.removeLayer(routeLayer);

        routeLayer = L.geoJSON(data.geometry, {
            style: { color: "#6366f1", weight: 6, opacity: 0.8 }
        }).addTo(map);

        map.fitBounds(routeLayer.getBounds(), { padding: [50, 50] });

        document.getElementById('site-dist').innerHTML = `<i class="fa-solid fa-route"></i> ${data.distance_km.toFixed(1)} km`;
        document.getElementById('site-time').innerHTML = `<i class="fa-solid fa-car"></i> ${Math.round(data.duration_min)} min`;

    } catch (e) {
        console.error(e);
        alert("Could not get route. " + e.message);
    } finally {
        btn.innerHTML = `<i class="fa-solid fa-route"></i> Get Directions`;
        btn.disabled = false;
    }
}

window.addEventListener('load', initMap);

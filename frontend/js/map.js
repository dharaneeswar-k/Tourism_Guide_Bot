class MapHandler {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
    }

    renderMap(htmlContent) {
        if (!htmlContent) return;

        document.getElementById('map-overlay').classList.remove('d-none');

        this.container.innerHTML = `<iframe srcdoc="${htmlContent.replace(/"/g, '&quot;')}" width="100%" height="100%" frameborder="0" style="border-radius: 8px;"></iframe>`;
    }

    getCurrentLocation() {
        return new Promise((resolve, reject) => {
            if (!navigator.geolocation) {
                reject({ code: 0, message: "Geolocation not supported" });
                return;
            }
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    resolve({
                        lat: position.coords.latitude,
                        lon: position.coords.longitude
                    });
                },
                (error) => {
                    reject(error);
                }
            );
        });
    }
}

const mapHandler = new MapHandler('map-container');

function toggleMap() {
    const overlay = document.getElementById('map-overlay-container');
    overlay.classList.toggle('hidden');

    if (!overlay.classList.contains('hidden')) {
        const frame = document.getElementById('map-frame');
    }
}

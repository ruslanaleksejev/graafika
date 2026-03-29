const magnetNupud = document.querySelectorAll('.magnet-nupp');

const rakendaMagnetit = (üritus) => {
    magnetNupud.forEach(nupp => {
        const piirid = nupp.getBoundingClientRect();
        
        // Leiame nupu keskpunkti
        const nupuKeskX = piirid.left + piirid.width / 2;
        const nupuKeskY = piirid.top + piirid.height / 2;
        
        // Arvutame kauguse hiirest
        const deltaX = üritus.clientX - nupuKeskX;
        const deltaY = üritus.clientY - nupuKeskY;
        const kaugus = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        
        const magnetRaadius = 100; // Kui lähedal peab hiir olema
        
        if (kaugus < magnetRaadius) {
            // Arvutame nihke tugevuse (mida lähemal, seda rohkem tõmbab)
            const tugevus = 0.3; 
            const niheX = deltaX * tugevus;
            const niheY = deltaY * tugevus;
            
            nupp.style.transform = `translate(${niheX}px, ${niheY}px)`;
        } else {
            // Kui hiir on liiga kaugel, läheb nupp tagasi
            nupp.style.transform = `translate(0, 0)`;
        }
    });
};

// Lisame sündmuse kuulaja kogu aknale
window.addEventListener('mousemove', rakendaMagnetit);
// Funktsioon, mis tekitab "sädeme" ekraanil
const looSide = (x, y) => {
    const säde = document.createElement('div');
    säde.className = 'säde';
    
    // Määrame asukoha hiire koordinaatide järgi
    säde.style.left = `${x}px`;
    säde.style.top = `${y}px`;
    
    // Lisame juhusliku suuruse ja värvi
    const suurus = Math.random() * 20 + 10;
    säde.style.width = `${suurus}px`;
    säde.style.height = `${suurus}px`;
    
    document.body.appendChild(säde);
    
    // Eemaldame elemendi pärast animatsiooni lõppu
    setTimeout(() => {
        säde.remove();
    }, 1000);
};

// Jälgime hiire liikumist
document.addEventListener('mousemove', (üritus) => {
    looSide(üritus.clientX, üritus.clientY);
});
const canvas = document.querySelector('canvas');
const c = canvas.getContext('2d');

canvas.height = window.innerHeight;
canvas.width = window.innerWidth;

const dvdImg = document.getElementById('dvd-logo');

let imgWidth = 200;
let imgHeight = 100;
let x = Math.random() * (innerWidth - imgWidth);
let y = Math.random() * (innerHeight - imgHeight);
let dx = 4;
let dy = 4;

function animate(){
    requestAnimationFrame(animate);
    c.clearRect(0, 0, innerWidth, innerHeight);

    c.drawImage(dvdImg, x, y, imgWidth, imgHeight);

    if(x + imgWidth > innerWidth || x < 0){
        dx = -dx
    }
    if(y + imgHeight > innerHeight || y < 0){
        dy = -dy
    }

    x += dx;
    y += dy;
}

dvdImg.onload = () => {
    animate();  
}      
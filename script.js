// 1. ENGINE 3D - POEIRA ESTELAR DOURADA
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('canvas-3d'), alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);

const particlesGeo = new THREE.BufferGeometry();
const pCount = 3000;
const posArray = new Float32Array(pCount * 3);

for(let i=0; i < pCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 10;
}
particlesGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
const particlesMat = new THREE.PointsMaterial({ size: 0.005, color: 0xd4af37 });
const particlesMesh = new THREE.Points(particlesGeo, particlesMat);
scene.add(particlesMesh);
camera.position.z = 3;

function animate() {
    requestAnimationFrame(animate);
    particlesMesh.rotation.y += 0.001;
    renderer.render(scene, camera);
}
animate();

// 2. CURSOR MOUSE
const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// 3. CATALOGO DE FOTOS REAIS (Unsplash Premium)
const CARROS = [
    { nome: "Porsche 911 GT3 RS", preco: "R$ 1.950.000", img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800" },
    { nome: "Lamborghini Aventador", preco: "R$ 4.200.000", img: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800" },
    { nome: "Ferrari SF90 Stradale", preco: "R$ 5.800.000", img: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=800" },
    { nome: "McLaren 720S Spider", preco: "R$ 3.100.000", img: "https://images.unsplash.com/photo-1621135802920-133df287f89c?w=800" },
    { nome: "Rolls-Royce Cullinan", preco: "R$ 6.500.000", img: "https://images.unsplash.com/photo-1631215333159-8664684b069d?w=800" },
    { nome: "Aston Martin DBS", preco: "R$ 2.900.000", img: "https://images.unsplash.com/photo-1603584173870-7f37fe4eac4f?w=800" },
    { nome: "Bugatti Chiron", preco: "R$ 28.000.000", img: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800" },
    { nome: "Mercedes-AMG G63", preco: "R$ 1.800.000", img: "https://images.unsplash.com/photo-1520031444948-4ce9961633c2?w=800" },
    { nome: "Bentley Flying Spur", preco: "R$ 2.400.000", img: "https://images.unsplash.com/photo-1621359953476-b16299ca2761?w=800" },
    { nome: "Audi RS6 Avant", preco: "R$ 1.100.000", img: "https://images.unsplash.com/photo-1606152424101-ad2f9a287bd6?w=800" }
];

const grid = document.getElementById('car-grid');
CARROS.forEach(car => {
    grid.innerHTML += `
        <div class="car-card">
            <img src="${car.img}" alt="${car.nome}">
            <h3>${car.nome}</h3>
            <p class="price">${car.preco}</p>
            <button class="btn-outline" style="width:100%; margin-top:15px; padding: 10px;" onclick="toggleAuth()">Reservar Agora</button>
        </div>
    `;
});

// 4. FUNÇÕES DE INTERAÇÃO
function toggleAuth() {
    const modal = document.getElementById('auth-modal');
    modal.style.display = modal.style.display === 'flex' ? 'none' : 'flex';
}

function scrollToId(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Redimensionar 3D ao mudar tamanho da tela
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
<script>
function doSearch(){
  const q = document.getElementById('q').value.trim();
  alert(q ? 'Recherche: ' + q : 'Tape quelque chose pour lancer la recherche 🤙');
}

// SPA navigation
const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('.page-section');

navItems.forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    navItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active');

    const target = item.dataset.target;
    sections.forEach(s => {
      s.classList.toggle('active', s.id === target);
    });
  });
});

// Carousel
const track = document.querySelector('.carousel-track');
const items = document.querySelectorAll('.carousel-item');
const totalWidth = track.scrollWidth / 2;
let scrollSpeed = 0.5;
let isDragging = false;

// duplication pour loop
items.forEach(item => {
  const clone = item.cloneNode(true);
  track.appendChild(clone);
});

// auto-scroll
function autoScroll() {
  if (!isDragging) {
    track.scrollLeft += scrollSpeed;
    if (track.scrollLeft >= totalWidth) {
      track.scrollLeft = 0;
    }
  }
  requestAnimationFrame(autoScroll);
}
autoScroll();

// 👉 LIGNE CORRIGÉE (IMPORTANT)
const blocks = document.querySelectorAll('#accueil .block');

// ouvrir produit
function openProduct(productId) {
  document.querySelectorAll('.page-section').forEach(sec => {
    sec.classList.remove('active');
  });

  const productSection = document.getElementById(productId);
  if (productSection) {
    productSection.classList.add('active');
  }

  document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
}
function toggleAccountMini(){
  const box = document.getElementById('account-mini-box');
  box.style.display = box.style.display === 'block' ? 'none' : 'block';
}

function openSection(id){
  document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');

  document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
}

function logout(){
  alert("Déconnexion réussie 👋");
}

const avatarBtn = document.getElementById('avatarBtn');
const accountMini = document.getElementById('accountMini');

// ouvrir / fermer au clic
avatarBtn.addEventListener('click', (e) => {
  e.stopPropagation(); // empêche fermeture immédiate
  accountMini.style.display =
    accountMini.style.display === 'block' ? 'none' : 'block';
});

// fermer si clic ailleurs
document.addEventListener('click', () => {
  accountMini.style.display = 'none';
});

// empêcher fermeture si clic dans la box
accountMini.addEventListener('click', (e) => {
  e.stopPropagation();
});

</script>

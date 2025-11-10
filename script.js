// script.js — UNCHAINED store logic

// Select modal elements
const items = document.querySelectorAll('.item');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalPrice = document.getElementById('modalPrice');
const modalImage = document.getElementById('modalImage');
const addToCart = document.getElementById('addToCart');
const modalSize = document.getElementById('modalSize');

let selectedItem = {};

// Open modal when product clicked
if (items) {
  items.forEach(item => {
    item.addEventListener('click', () => {
      selectedItem = {
        name: item.dataset.name,
        price: parseFloat(item.dataset.price),
        image: item.dataset.image
      };
      modalTitle.textContent = selectedItem.name;
      modalPrice.textContent = `Price: ₦${selectedItem.price.toLocaleString()}`;
      modalImage.src = selectedItem.image;
      modal.style.display = 'block';
    });
  });
}

// Close modal
const closeModal = document.getElementById('closeModal');
if (closeModal) {
  closeModal.onclick = () => modal.style.display = 'none';
}
window.onclick = (e) => { if (e.target == modal) modal.style.display = 'none'; };

// Add to cart
if (addToCart) {
  addToCart.onclick = () => {
    if (!modalSize.value) {
      alert('Please select a size');
      return;
    }
    selectedItem.size = modalSize.value;
    let cart = JSON.parse(localStorage.getItem('ugmCart')) || [];
    cart.push(selectedItem);
    localStorage.setItem('ugmCart', JSON.stringify(cart));
    modal.style.display = 'none';
  };
}

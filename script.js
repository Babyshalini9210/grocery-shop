const productCategory = document.getElementById('productCategory');
const categoryTableBody = document.querySelector('#categoryTable tbody');
const productTableBody = document.querySelector('#productTable tbody');

// Load all categories
async function loadCategories() {
  const res = await fetch('/api/categories/getAll');
  const data = await res.json();

  categoryTableBody.innerHTML = '';
  productCategory.innerHTML = '<option disabled selected>Select Category</option>';

  data.forEach(cat => {
    // Table row
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${cat.id}</td>
      <td>${cat.name}</td>
      <td><button class="delete" onclick="deleteCategory(${cat.id})">Delete</button></td>
    `;
    categoryTableBody.appendChild(tr);

    // Dropdown
    const option = document.createElement('option');
    option.value = cat.id;
    option.textContent = cat.name;
    productCategory.appendChild(option);
  });
}

// Load all products
async function loadProducts() {
  const res = await fetch('/api/products/getall');
  const data = await res.json();
  productTableBody.innerHTML = '';

  data.forEach(prod => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${prod.name}</td>
      <td>${prod.price}</td>
      <td>${prod.quantity}</td>
      <td>${prod.category_name || 'None'}</td>
      <td><button class="delete" onclick="deleteProduct(${prod.id})">Delete</button></td>
    `;
    productTableBody.appendChild(tr);
  });
}

// Add Category
document.getElementById('categoryForm').addEventListener('submit', async e => {
  e.preventDefault();
  const name = document.getElementById('categoryName').value;

  await fetch('/api/categories/addCategory', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name })
  });

  document.getElementById('categoryName').value = '';
  loadCategories();
});

// Add Product
document.getElementById('productForm').addEventListener('submit', async e => {
  e.preventDefault();
  const name = document.getElementById('productName').value;
  const price = document.getElementById('productPrice').value;
  const quantity = document.getElementById('productQuantity').value;
  const category_id = document.getElementById('productCategory').value;

  await fetch('/api/products/postcreate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, price, quantity, category_id })
  });

  document.getElementById('productForm').reset();
  loadProducts();
});

// Delete Product
async function deleteProduct(id) {
  if (confirm("Are you sure you want to delete this product?")) {
    await fetch(`/api/products/delete/${id}`, { method: 'DELETE' });
    loadProducts();
  }
}

// Delete Category
async function deleteCategory(id) {
  if (confirm("Are you sure you want to delete this category?")) {
    await fetch(`/api/categories/delete/${id}`, { method: 'DELETE' });
    loadCategories();
    loadProducts();
  }
}

// Initial load
window.addEventListener('DOMContentLoaded', () => {
  loadCategories();
  loadProducts();
});



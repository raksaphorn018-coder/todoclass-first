// Empty array so you can insert your own product data
let products = [];

// Track which row is currently being edited (-1 means adding new)
let editIndex = -1;

// Get DOM Elements
const idInput = document.getElementById("productId");
const nameInput = document.getElementById("productName");
const priceInput = document.getElementById("productPrice");
const categoryInput = document.getElementById("productCategory");
const submitBtn = document.getElementById("submitBtn");
const tableBody = document.getElementById("productTableBody");

// 1. Load data from array to table
function renderTable() {
  tableBody.innerHTML = "";

  products.forEach((product, index) => {
    const row = `
      <tr>
        <td>${product.id}</td>
        <td>${product.name}</td>
        <td>$${Number(product.price).toFixed(2)}</td>
        <td>${product.category}</td>
        <td>
          <button class="btn-edit" onclick="editProduct(${index})" title="Edit">
            <i class="fa-solid fa-pen-to-square"></i>
          </button>
          <button class="btn-action" onclick="deleteProduct(${index})" title="Delete">
            <i class="fa-solid fa-trash"></i>
          </button>
        </td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });
}


function clearForm() {
  idInput.value = "";
  nameInput.value = "";
  priceInput.value = "";
  categoryInput.value = "";
  editIndex = -1;
  submitBtn.textContent = "Add Product";
}


function handleSubmit() {
  const id = idInput.value.trim();
  const name = nameInput.value.trim();
  const price = priceInput.value.trim();
  const category = categoryInput.value;

  if (!id || !name || !price || !category) {
    alert("Please fill in all fields!");
    return;
  }

  const productData = { id, name, price, category };

  if (editIndex === -1) {
    products.push(productData);
  } else {

    products[editIndex] = productData;
  }

  renderTable();
  clearForm();
}
function editProduct(index) {
  const product = products[index];

  idInput.value = product.id;
  nameInput.value = product.name;
  priceInput.value = product.price;
  categoryInput.value = product.category;

  editIndex = index;
  submitBtn.textContent = "Update Product";
}

function deleteProduct(index) {
  if (confirm("Are you sure you want to delete this product?")) {
    products.splice(index, 1);

    if (editIndex === index) {
      clearForm();
    } else if (editIndex > index) {
      editIndex--;
    }

    renderTable();
  }
}

renderTable();
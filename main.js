const prodForm = document.getElementById('prodForm')
const prodEditId = document.getElementById('prodEditId')
const prodName = document.getElementById('prodName')
const prodPrice = document.getElementById('prodPrice')
const prodQuantity = document.getElementById('prodQuantity')
const result = document.getElementById('result')
const productCount = document.getElementById('productCount')
const lowStockCount = document.getElementById('lowStockCount')
let products = JSON.parse(localStorage.getItem('products') || '[]')

displayProducts()

prodForm.addEventListener('submit', (event) => {
    event.preventDefault()

    const name = prodName.value.trim()
    const price = prodPrice.value
    const quantity = prodQuantity.value
    const editIndex = prodEditId.value

    if (!name || !price || !quantity) {
        alert('Please fill the form')
        return
    }

    const product = { name, price, quantity }

    if (editIndex === '') {
        products.push(product)
    } else {
        products[editIndex] = product
    }

    localStorage.setItem('products', JSON.stringify(products))
    prodForm.reset()
    displayProducts()
})

function displayProducts() {
    result.innerHTML = ''

    products.forEach((product, index) => {
        result.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${product.name}</td>
                <td>${product.price}</td>
                <td>${product.quantity}</td>
                <td>
                    <button onclick="editProduct(${index})"
                        class="btn btn-warning">Edit</button>
                    <button onclick="deleteProduct(${index})"
                        class="btn btn-danger">Delete</button>
                </td>
            </tr>`
    })

    productCount.textContent = products.length
    lowStockCount.textContent = products.filter(
        product => Number(product.quantity) < 5
    ).length
}

function editProduct(index) {
    const product = products[index]

    prodName.value = product.name
    prodPrice.value = product.price
    prodQuantity.value = product.quantity
    prodEditId.value = index
}

function deleteProduct(index) {
    if (confirm('Are you sure you want to delete this product?')) {
        products.splice(index, 1)
        localStorage.setItem('products', JSON.stringify(products))
        displayProducts()
    }
}
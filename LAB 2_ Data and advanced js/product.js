// product.js
export class Product {
    constructor(name, price) {
        this.name = name;
        this.price = parseFloat(price);
    }

    getTaxInclusivePrice() {
        return (this.price * 1.16).toFixed(2); // 16% tax
    }

    toHTML(addToCartCallback) {
        const div = document.createElement('div');
        div.className = 'card';
        div.innerHTML = `
            <h3>${this.name}</h3>
            <p>Price: $${this.price}</p>
            <p><strong>With Tax: $${this.getTaxInclusivePrice()}</strong></p>
            <button class="add-to-cart">Add to Cart</button>
        `;
        div.querySelector('.add-to-cart').addEventListener('click', () => {
            addToCartCallback(this);
        });
        return div;
    }
}


const productLoader = () => {
    const prodLink = 'https://dummyjson.com/products';
    fetch(prodLink)
    .then((reply)=> reply.json())
    .then((list)=>displayProduct(list.products));
}

const displayProduct = (products) =>{
    // 1. Get Product container
    const productCard = document.getElementById('product_card');
    // 2. Emptyfied HTML
    productCard.innerHTML="";
    // 3. traversing products array
    for(let product of products){
        const createCard = ""
        //console.log(
        // product.id,
       const productDiv = document.createElement("div");
       productDiv.innerHTML = `
       <div class="card border border-gray-400 shadow-xl bg-white p-4">
          <img src="${product.thumbnail}" alt="product_image" class="mx-auto" />
          <h3>${product.title}</h3>
          <div class="flex justify-between">
            <p>Category: ${product.category}</p>
            <span>Rating: ${product.rating}</span>
          </div>
          <div class="flex justify-between">
            <p>$ <span class="line-through">${product.price}</span></p>
            <p>$ <span class="font-bold">${prodDiscount(product.price, product.discountPercentage)}</span></p>
          </div>
        </div>`;

        productCard.append(productDiv);


    }

};

const prodDiscount = (price, discount) => {
    return (price = price - (price * discount)/100).toFixed(2)
}

productLoader();
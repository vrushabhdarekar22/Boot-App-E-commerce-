document.getElementById('inStock').addEventListener('change',filterProduct);
document.getElementById('bestseller').addEventListener('change',filterProduct);
document.getElementById('newArrival').addEventListener('change',filterProduct);


function filterProduct(){

    //see later
    let products = Array.from(document.querySelectorAll('product'));

    //check is checked
    let stock = document.getElementById(inStock).checked;
    let best = document.getElementById(bestseller).checked;
    let newArrival = document.getElementById(newArrival).checked;

    products.forEach((product)=>{
        let show = true;
        console.log("I am in JS")
        let productStock = product.dataset.inStock === "true";
        let productTag = product.dataset.tag;
       

        if(stock && !productStock){
            show = false;
        }

        if(best && productTag !== "bestseller"){
            show = false;
        }

        if(newArrival && productTag !== "new"){
            show = false;
        }

        product.style.display = show ? "" : "none";
    })
}
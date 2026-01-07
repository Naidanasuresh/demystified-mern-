class Product{
    constructor(Name ,price ,quantity ){
        this.Name=Name;
        this.price=price;
        this.quantity=quantity;

    }
  
    updateQuantity(newQuantity) {
        this.quantity+=newQuantity
        console.log(this.quantity)

    }

      getTotalValue(){
        console.log(this.price*this.quantity)
    }
}


var Mobiles=new Product('Realme 7pro',20000, 2);
var Mobiles=new Product('Readme 12',25000, 2);

Mobiles.getTotalValue()
Mobiles.updateQuantity(4) 
class Rectangle{
    constructor (length,width){
        this.length=length;
        this.width=width;

    }

    getArea(){
        console.log('area:', this.width*this.length)
    }
    getPerimeter(){
        console.log('Perimeter:', 2*(this.length+this.width))
    }
}

const Rec1=new Rectangle(10,12)
const Rec2=new Rectangle(20,40)

Rec1.getArea()
Rec2.getArea()
Rec1.getPerimeter()
Rec2.getPerimeter()
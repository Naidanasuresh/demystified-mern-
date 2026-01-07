function Student (fullname,rollnumber, email,phonenumber){
    this.fullname=fullname,
    this.rollnumber=rollnumber,
    this.email=email,
    this.phonenumber=phonenumber
    this.getfullname=function(){
        console.log('Fullname:',this.rollnumber)
    }

}

console.log(Student.prototype)
Student.prototype.getmobilenumber=function(){
    console.log("Mobile:", this.email)
}
const suresh= new Student('Suresh','21p35a0215','naidanasuresh@gmail.com','8341868322') // new create an object.
console.log(suresh)

const Sundeep=new Student ('Sundeep','21p35a0216','Sundeep@gmail.com','8341868321')
console.log(Sundeep)
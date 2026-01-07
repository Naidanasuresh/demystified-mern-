class Student{
    constructor(name, age,course){
        this.Name=name;
        this.Age=age;
        this.Course=course;
    }

    getDetails(){
        console.log("Name:",this.Name, 'Age:',this.Age,'Course',this.Course)

    }
    isAdult(){
        if (this.Age>=18){
            console.log(true)
        }
        else{
            console.log(false)
            
        }
    }

}


const Suresh_Details=new Student('Suresh Naidana',23,'MERN');
const Gopal_Details=new Student('Gopal Sappa', 15, '.Net');

Suresh_Details.getDetails()
Suresh_Details.isAdult()
Gopal_Details.getDetails()
Gopal_Details.isAdult()
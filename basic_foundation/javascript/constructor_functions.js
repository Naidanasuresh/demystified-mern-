function Suresh_Bank_Application(Account_Name, Account_Number,IFSC_Code, Branch, Address,balance){
    this.account_name=Account_Name;
    this.account_number=Account_Number;
    this.ifsc_code=IFSC_Code;
    this.branch=Branch;
    this.Address=Address
    this.balance=0

}


Suresh_Bank_Application.prototype.Deposite=function(amount){
        
        if (amount>=0){
            total_balance=this.balance+amount
            // console.log("new balance :" ,balance)
            this.balance=total_balance
            console.log(`Your Balance is: ${total_balance}`)
            
        }
        else{
            console.log('Enter Positive Values')
        }
    }


Suresh_Bank_Application.prototype.Withdraw=function(amount){
    console.log('current Balance:', this.balance)

    if (amount>this.balance){
        console.log("Insuficient Balance")
    }
    else{
        remaing_balance=this.balance - amount

        this.balance=remaing_balance        
        console.log(`your withdraw amount ${amount} and Remaining Balance:${this.balance}`)
    }

}

Suresh_Bank_Application.prototype.Checkbalance=function(){
    console.log("Total Balance:", this.balance)

}





const suresh=new Suresh_Bank_Application('Suresh','1234567890', 'SBIN0000789','Kakinada',
    {
        city: 'Kirlampudi',
        state: 'Andhra Pradesh',
        pincode: 533431
    } )
console.log(suresh)

const vinod=new Suresh_Bank_Application('Vinod','34567893456', 'Sbin0000789','Hyderbad',
    {
        city: 'Hyderabad',
        state: 'Telangana',
        pincode: 500032
    } )

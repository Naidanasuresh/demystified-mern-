class Suresh_Bank {
    constructor(accountName, accountNumber, ifscCode, address, balance) {
        this.account_name = accountName;
        this.account_number = accountNumber;
        this.ifsc_code = ifscCode;
        this.address = address;
        this.balance = balance;
    }

    deposit(amount) {
        if (amount > 0) {
            this.balance += amount;
            console.log(`Balance after deposit: ${this.balance}`);
        } else {
            console.log('Enter a positive amount');
        }
    }

    withdraw(amount) {
        if (amount > this.balance) {
            console.log('Insufficient balance');
        } else {
            this.balance -= amount;
            console.log(`Withdrawn: ${amount}, Remaining balance: ${this.balance}`);
        }
    }

    checkBalance() {
        console.log(`Current balance: ${this.balance}`);
    }
}

// Create objects
const Suresh = new Suresh_Bank(
    'Suresh',
    'SBINJ13234',
    'SBIN000123',
    { city: 'Hyderabad', state: 'Telangana', pincode: '500032' },
    2000
);

const Gopal = new Suresh_Bank(
    'Gopal',
    'SBINJ13235',
    'SBIN000124',
    { city: 'Hyderabad', state: 'Telangana', pincode: '500084' },
    1000
);

// Call methods
Suresh.deposit(1000);
Suresh.withdraw(500);
Suresh.checkBalance();
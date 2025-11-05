// user.js
export default class User {
  constructor( username, email, password) {
    this.username = username;
    this.email = email;
    this.password = password;
    // this.balance = 0;
    // this.transactions = [];
  }

//   deposit(amount) {
//     this.balance += amount;
//     this.transactions.push({
//       type: "Deposit",
//       amount,
//       date: new Date().toLocaleString()
//     });
//   }

//   withdraw(amount, service = "Withdraw") {
//     if (amount > this.balance) {
//       throw new Error("Insufficient funds");
//     }
//     this.balance -= amount;
//     this.transactions.push({
//       type: service,
//       amount,
//       date: new Date().toLocaleString()
//     });
//   }

//   getBalance() {
//     return this.balance;
//   }

//   getHistory() {
//     return this.transactions;
//   }

//   fullName() {
//     return `${this.firstName} ${this.lastName}`;
//   }

  greet(){
    return `welcome ${this.username}`
  }
}
    
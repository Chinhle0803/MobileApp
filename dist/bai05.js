"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankAccount = void 0;
class BankAccount {
    constructor(balance) {
        this.deposit = (money) => {
            if (money >= 0) {
                this.balance = this.balance + money;
                return 'Nap thanh cong';
            }
            return 'Loi nap';
        };
        this.withdraw = (money) => {
            if (money > this.balance)
                return 'Tai khoan khong du so du';
            this.balance = this.balance - money;
            return 'Rut tien thanh coong';
        };
        this.balance = balance;
    }
    showBance() {
        console.log(`So du: ${this.balance}`);
    }
}
exports.BankAccount = BankAccount;

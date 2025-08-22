export class BankAccount{
    balance: number

    constructor(balance: number){
        this.balance = balance;
    }

    public deposit= (money :  number) => {
        if(money >=0 ) {
            this.balance = this.balance + money
            return 'Nap thanh cong'
        }
        return 'Loi nap'
    }

    public withdraw = (money: number) => {
        if(money> this.balance) return 'Tai khoan khong du so du'
        this.balance = this.balance - money
        return 'Rut tien thanh coong'
    }
    public showBance(): void{
        console.log(`So du: ${this.balance}`)
    }
}
import { Person } from "./bai01"
import Student from "./bai02"
import { Car } from "./bai03"
import { Rectangle } from "./bai04"
import { BankAccount } from "./bai05"

var hs1 = new Person('An',40)
var hs2 = new Student('Nguyen', 80, 7.8)
hs1.displayInfo()
hs2.displayInfoStudent()

var car1 = new Car('Toyota', 'Sh-541', 2021)
car1.showCarInfo()

var cn1 = new Rectangle(4, 5)

console.log(`Chu vi: ${cn1.perimeter()}`)
console.log(`Dien tich: ${cn1.area()}`)

var user1 = new BankAccount(200000)
user1.deposit(10000)
user1.showBance()
user1.withdraw(20000)
user1.showBance()
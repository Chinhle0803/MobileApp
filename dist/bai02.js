"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const bai01_1 = require("./bai01");
class Student extends bai01_1.Person {
    constructor(name, age, grade) {
        super(name, age);
        this.grade = grade;
    }
    displayInfoStudent() {
        console.log(`Ten cua ban la: ${this.name}`);
        console.log(`Tuoi cua ban la: ${this.age}`);
        console.log(`Diem cua ban la: ${this.grade}`);
    }
}
exports.default = Student;

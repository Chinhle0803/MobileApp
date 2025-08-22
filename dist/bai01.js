"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Person = void 0;
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    displayInfo() {
        console.log(`Ten cua ban la: ${this.name}`);
        console.log(`Tuoi cua ban la: ${this.age}`);
    }
}
exports.Person = Person;

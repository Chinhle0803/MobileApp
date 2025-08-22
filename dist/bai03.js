"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Car = void 0;
class Car {
    constructor(barand, model, year) {
        this.barand = barand;
        this.model = model;
        this.year = year;
    }
    showCarInfo() {
        console.log(`Car info: ${this.barand} ${this.model} ${this.year}`);
    }
}
exports.Car = Car;

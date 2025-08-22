"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Rectangle = void 0;
class Rectangle {
    constructor(width, height) {
        this.height = height;
        this.width = width;
    }
    area() {
        return (this.width * this.height);
    }
    perimeter() {
        return (this.width + this.height) * 2;
    }
}
exports.Rectangle = Rectangle;

export class Person{
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
    public displayInfo(): void{
        console.log(`Ten cua ban la: ${this.name}`);
        console.log(`Tuoi cua ban la: ${this.age}`);
        
    }

}

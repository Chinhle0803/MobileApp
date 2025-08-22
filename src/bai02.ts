import { Person } from "./bai01";
class Student extends Person{
    grade: number

    constructor(name: string, age: number, grade: number){
        super(name, age);
        this.grade = grade
    }
    public displayInfoStudent(): void{
        console.log(`Ten cua ban la: ${this.name}`);
        console.log(`Tuoi cua ban la: ${this.age}`);
        console.log(`Diem cua ban la: ${this.grade}`);
        
    }
}
export default Student
export class Car {
    barand: string
    model: string;
    year: number;
    
    constructor(barand: string,model: string,year: number){
        this.barand = barand
        this.model = model
        this.year = year
    }
    public showCarInfo(): void{
        console.log(`Car info: ${this.barand} ${this.model} ${this.year}`)
    }
}
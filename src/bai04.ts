export class Rectangle{
    width: number
    height: number

    constructor( width: number, height: number){
        this.height = height
        this.width = width
    }
    public area(): number{
        return (this.width * this.height)
    }
    public perimeter(): number{
        return (this.width + this.height) *2
    }
}
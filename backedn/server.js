class Rectangle{
   constructor(width,height,color){
      this.width = width
      this.height = height
      this.color = color
   }

   area() {
      return  this.width * this.height
   }
   perimeter() {
      return 2*(this.width+this.height)
   }
    display() {
      return `the ${this.color}`
   }
}

const rect = new Rectangle(20,10,"red")
console.log(rect.area());
console.log(rect.perimeter());
console.log(rect.display());
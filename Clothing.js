/*
Clothing
Define a Clothing class with properties name, color, material, and isDirty.
isDirty should always be false at instantiation of an object.
Add a describe() method that prints a statement using the values stored in the object's other properties. The statement should read differently depending on whether the clothing item is dirty or not.
Add a wear() method outside the constructor that changes the value of isDirty and prints a notification.
Add a launder() method outside the constructor that changes the value of isDirty and prints a notification.
Instantiate at least 3 different kinds of clothing with unique properties.
Use the describe() method to print descriptions of each clothing item.
Use the wear() method on two of the clothing items.
Use the launder() method on one of the dirty clothing items and describe() it again.
*/

class Clothing {
    constructor(name, color, material) {
        this.name = name;
        this.color = color;
        this.material = material;
        this.isDirty = false;
    }
    describe() {
        if (this.isDirty) {
            console.log(`The ${this.color} ${this.name} made of ${this.material} is dirty.`);
        } else {
            console.log(`The ${this.color} ${this.name} made of ${this.material} is clean.`);
        }
    }

    wear() {
        this.isDirty = true;
        console.log("You wore the " + this.name + ". It is now dirty.");
    }

    launder() {
        this.isDirty = false;
        console.log("You laundered the " + this.name + ". It is now clean.");
    }

}

const shirt = new Clothing("shirt", "blue", "cotton");
const pants = new Clothing("pants", "black", "denim");
const jacket = new Clothing("jacket", "red", "leather");

shirt.describe();
pants.describe();
jacket.describe();

shirt.wear();
pants.wear();

jacket.launder();
jacket.describe();




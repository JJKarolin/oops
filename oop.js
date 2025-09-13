////////////////////////////// Class,Object,Constructor,Methods,Inheritance,Encapsulation,Polymorphism
// class Students{
//     constructor(name,course)
//     {
//         this.name = name;
//         this.course = course;
//     }
//     displayInfo()
//     {
//         console.log(`${this.name} is learning ${this.course}`)
//     }
// }
// let s1 = new Students("Geetha","JavaScript");
// let s2 = new Students("Malar", "React JS");

// s1.displayInfo();
// s2.displayInfo();
//////////////////////////////// Teachers
// class Teachers{
//     constructor(name,subject)
//     {
//         this.name = name;
//         this.subject = subject
//     }

//     displayInfo()
//     {
//         console.log(`${this.name} is Teaching ${this.subject}`);
//     }
// }

// let T1 = new Teachers("Jaya","JS");
// let T2 = new Teachers("Tamil","React JS");

// T1.displayInfo();
// T2.displayInfo();

//////////////////////////// Inheritance
// class person{
//     constructor(name)
//     {
//         this.name = name;
//     }
//     displayInfo()
//     {
//         console.log(`My name is ${this.name}`)
//     }
// }
// class Employee extends person{
//     constructor(name,Position)
//     {
//         super(name)
//         this.Position = Position;
//     }
//     displayInfo()
//     { 
//         console.log(`Hi i am ${this.name} i am a ${this.Position}`)
//     }
// }
// let P1 = new person("Karolin");
// let E1 = new Employee("Meena","Developer");
// P1.displayInfo()
// E1.displayInfo()

/////////////////////////// Encapsulation
// class Account {
//     #balance = 0;

//     constructor(amount)
//     {
//         this.#balance += amount; 
//     }

//     getbalance(){
//         console.log(`Deposited : ${this.#balance}`) 
//         return this.#balance;
//     }
// }
// let acc = new Account(1000);
// acc.getbalance()
///////////////////////////////
// class Vote{
//     #votes = 0;
//     constructor(count)
//     {
//         this.#votes = count;
//     }
//     displayInfo(){
//         console.log(`Vote Count ${this.#votes}`);
//         return this.#votes
//     }
// }
// let V1 = new Vote(12000);
// V1.displayInfo();
/////////////////////////////////// Class Object ,Inheritance,Encapsulation
// class candidate {
//    constructor(name)
//    {
//       this.name = name;
//    }
//    displayInfo()
//    {
//       console.log(`Candidate Name ${this.name}`);
//    }
// }

// class Voters extends candidate{
//     #count = 0;
//     constructor(name,votes)
//     {
//         super(name);
//         this.#count = votes;
//     }
//     displayInfo()
//     {
//         console.log(`Election Result is ${this.name} - ${this.#count}`);
//     }
// }
// let C1 = new candidate("DMK");
// let V1 = new Voters("TVK",1200000);
// let V2 = new Voters("DMK",10000)
// C1.displayInfo();
// V1.displayInfo();
// V2.displayInfo()

// ///////////////////
try
{
class Employee{
    constructor(name)
    {
       this.name = name
    }
    displayInfo()
    {
        console.log(`Developer ${this.name}`);
    }
}
class Developer extends Employee{
    displayInfo()
    {
     console.log(`${this.name} is a Developer`)
    }
}
class Tester extends Employee{
    displayInfo()
    {
        console.log(`${this.name} is a Tester`);
    }
}
class Manager extends Employee{
    displayInfo(){
        console.log(`${this.name} is a Manager`)
    }
}
 let team = [
    new Developer("Karolin"),
    new Tester("Meena"),
    new Manager("Ramya")
 ];
 team.forEach(emp => emp.displayInfo())
}
catch(err)
{
    console.log(err.message)
}

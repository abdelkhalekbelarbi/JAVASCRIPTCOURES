/*
let name ="abdo";
console.log(name);
const fullname="belarbi";
console.log(`my name is  ${name} and my fullname is : ${fullname}`);
const s="hello abdo";
console.log(s.substring(0,5));
console.log(s.length);
console.log(s.toUpperCase());
console.log(s.toLowerCase());
console.log(s.split());
*/
/*
///array:
const numbers=new Array(1,2,3,4,5);
console.log(numbers);
const numbers1=[1,2,3,4,4];
console.log( typeof numbers1);
let names2;
names2=new Array("islam","ahlam","abdo","andertiker","joney");
names2.push("abdelkhalek"); //add elements in the end of array 
names2.unshift("belarbi")//add elements  at the begining of array 
console.log(names2);
console.log(names2.indexOf("abdelkhalek"));
console.log(typeof names2);
*/
/*
///create object:
const person={
name:"abdo",
fullname:"belarbi",
hobbies:["music","coding","gym"],
address:{
street:"haj belkasem",
phone:"0664267123",
}
}
console.log(person.address.street);
console.log(person.fullname);
*/

/*
///create array object: 
const list=[
{
id:1,
name:"belarbi",
address:true,

},

{
id:2,
name:"abdo",
address:false,

},
{
id:3,
name:"abdelkhalek",
address:false,
}
]
/*
 ////for loop"
list.forEach(function (par) {
      console.log(par.name);
})
const abdo=list.map(function (params) {
return params.id;
})

console.log(abdo);

const islam=list.filter(function (args) {
    return args.address===false;
}).map(function (parm) {
    return parm.name;
})
console.log(islam);
*/
/*
let name ="abdo";
switch (name) {
    case name:
        break;
    default:
        break;
}
///function :

function add(n1,n2) {
return n1+n2;

}
function substraction(n1,n2) {
    return n2-n1;
}
function multiply(n1,n2) {
    return n1*n2;
}

const abdo=()=>{console.log("hello world");};
console.log(abdo);
console.log(add(1,2));
console.log(multiply(1,3));
console.log(substraction(2,4));
alert("a bear per the day keeps the dumb fack a way");
*/
///constructor function :
/*
function Person(fullname,lastname,Placeofbirth,dateofbirth) {
this.lastname=lastname;
this.fullname=fullname;
this.Placeofbirth=Placeofbirth;
this.dateofbirth=dateofbirth;
}
Person.prototype.getBirthday=function () { 
    return this.dateofbirth.getFullYear();
}

Person.prototype.getFullname=function () {
return `${this.fullname} ${this.lastname}`;
}
////initiate object :
const person1=new Person("belarbi","abdelkhalek","mostaganem","12-12-1974");
console.log(person1);
console.log(person1.getBirthday);
console.log(person1.getFullname());
*/
/*
class Person{
constructor(fullname,lastname,dateofbirth){
this.fullname=fullname;
this.dateofbirth=dateofbirth;
this.lastname=lastname
}
getBirthday(){
return this.dateofbirth;
}
getFullname(){
return`${this.fullname} ${this.lastname}`;
}
}
const P1=new Person("abdo","belarbi","2004");
console.log(P1.getBirthday());
console.log(P1.getFullname());
*/
/////dom :documents 
////single elements:
/*
console.log(document.getElementById("my-form"));
console.log(document.querySelector("h1"));
console.log(document.querySelector(".items"));
*/
////multiple elements:
/*
console.log(document.querySelectorAll("item"));
console.log(document.querySelectorAll(".items"));
console.log(document.getElementsByClassName("container"));
console.log(document.getElementsByTagName("li"));
*/









        






// // Switch statement 
// let day ;

// let date = new Date().getDay();

// switch(date){
//     case 0 :
//     day = "Sunday" ;
//     break ;
//     case 1 :
//     day = "Monday" ;
//     break ;
//     case 2 :
//     day = "Tusday" ;

//     break ;
//     case 3 :
//     day = "wed" ;
//     break ;
//     case 4 :
//     day = "thu" ;
//     break ;
//     case 5 :
//     day = "fri" ;
//     break ;
//     case 6 :
//     day = "Sat" ;


// }

//     console.log("day outer" , day)




    // loop  and arry 

    let arry = []
 
    // push  add end of arry
    // arry.push("aadi;" , "raheel")

    arry.push("ali" , "asad")
    arry.push("aadil" , "raheel")

    // unshift add in the start of arry
    // arry.unshift("sohaib")

    // pop remove from end
    // arry.pop()


    // shift remove from start 
    // arry.shift()
    // console.log("arry" , arry)


    // // for loop 


    // for(let i= 0 ; i<arry.length ; i++){

    //     console.log("name" , arry[i])
    // }


    // let name = "aadil"

    // console.log(`my name is ${name}`)

//     function add(a , b){

//         // console.log(a+b)

//         return a+b

//     }

//    let addition = add(10 ,11)

//    console.log("addition" , addition)


// const add = () =>{
//     console.log("this" , this)
// }

// add()


//  function sub(){
//     console.log("this is" , this)

//  }
// sub()


// const person = {
//   firstName: "ali",
//   lastName: "aadil",
//   age: 50,
//   fullName: function() {
//     return this.firstName + " " + this.lastName;
//   }

  
// };

// let name = person.fullName()
// console.log(name)


// Async function create karte hain


// const numbers = [1, 2, 3, 4, 5];

// Array ka sum nikalna
// const sum = numbers.reduce((accumulator, currentValue) => {
//   return accumulator + currentValue;
// }, 0);

// console.log(sum); // Output: 15



// const numbers = [1, 2, 3, 4, 5];

// // Sirf even numbers chahiye
// const evenNumbers = numbers.filter(num => num % 2 === 0);

// console.log(evenNumbers); // Output: [2, 4]


// const numbers = [1, 2, 3, 4, 5];

// // Har number ko 2 se multiply karte hain
// const doubled = numbers.map(num => num * 2);

// console.log(doubled); // Output: [2, 4, 6, 8, 10]


async function fetchProducts() {
  try {
  
    const response = await fetch("https://fakestoreapi.com/products");
    
    
    const products = await response.json();
   
    console.log(products);
    
   
    console.log("First product:", products[0].title);
    
  } catch (error) {
 e
    console.log("Error fetching products:", error);
  }
}


fetchProducts();
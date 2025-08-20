
// const user = {
//     id: 1,
//     name: 'Aniket',
//     isOnline: true
//   };
  
//   // type User = typeof user;
//   type UserKeys = keyof User;


// type Product = {
//     id?: number;
//     title?: string;
//     available?: boolean;
//   }
  

// type User = {
//     id: number;
//     name: string;
//     password: string;
//   };
  
//   type PublicUser = Omit<User, 'password'>;

  
// type Role = 'admin' | 'editor' | 'viewer';

// const rolePermissions: Permissions = {
//   admin: ['create', 'edit', 'delete'],
//   editor: ['edit'],
//   viewer: ['read'],
// }

// type User = {
//     id: number;
//     name: string;
//     password: string;
//     email: string;
//   };

//   export type response= Omit<User,'password'>

//  export  type loginDto = Pick <User, 'email'| 'password'>

//  export type forgerPassword = Pick<User,'email'>


// type isString<T> = T extends string ? 'YES': 'NO'

// type check = isString<123>;

// function greet(user: { name: string; age: number }) {
//     return `Hello, ${user.name}`;
//   }
  
//   type getType<T> = T extends (...arg: any[])=>infer r ? r : never



// function sum (...a:number[]):number{

//     let sum=0;

//    a.forEach(element=>{
     
//      sum+=element
//    })

//    return sum
// }

// console.log(sum(1,2,3,11))

// interface User{

//     name:String
//     email:String
//     password:String
// }

// interface User{
//     id:number
// }
// interface Admin extends User{
//     adminId:number
// }


// const Aniket :Admin={
//     name:"naiket",
//     email:"djjdj@hdb.com",
//     password:"msbcdhjmscbj",
//     id:1,
//     adminId:5
// // }

// // console.log(Aniket)

 
// //   type User ={
// //     name:String
// //     id:number

// //   }
// //   type Admin  ={

// //     email:String
// //   }

// //   type person = User & Admin

// //   const Aniket:person={
// //     name:"aniket",
// //     id:1,
// //     email:"aniket@wwhd"
// //   }
// //   console.log(Aniket)

//   type User = String  | boolean

//    const aniket :User=""

//    console.log(typeof aniket)


   


// interface  a{

//   email:string,
//   username:string
// }

//  interface a{
//    id :number
//  }

// const aniket :a={
//   email:"aniket@mbx",
//   username:"saj,bxa",
//   id:1
// }

// console.log(aniket)
type aniket = {
    email: string,
    id: number,
    username: string
  }
  
  type bunty = {
    email: string,
    password: string
  }

  
  type inter = bunty & aniket;
  
  const data: inter = {
    email: "sdmb@123",
    id: 1,
    username: "sjxjsnx",
     password: "sjxjxsnxjs"
  };

  console.log(data)
  
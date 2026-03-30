function fun(){
     let user = {
       name : document.getElementById("one").value,
       email : document.getElementById("two").value,
       pass : document.getElementById("three").value,
       role : document.getElementById("four").value,
    }
    let a =localStorage.getItem("user")
    console.log(a);
    let c =a?JSON.parse(a):[]
    console.log(c)
    c.push(user)
    localStorage.setItem("user",JSON.stringify(c))
    document.querySelectorAll("input").value=""
    location.href ="login.html"
    
//     localStorage.setItem("user",JSON.stringify(user))
 }
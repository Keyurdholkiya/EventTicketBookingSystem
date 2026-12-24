


const submit = document.getElementsByTagName("form")[0]

submit.addEventListener("submit",async (e)=>{
  e.preventDefault()

  const formData = new FormData(submit);

  const response = await fetch("/login",{
    method: "post",
    body: new URLSearchParams(formData)
  })
  if (response.redirected) {
      window.location.href = response.url;
      console.log(response.url)
      return;
  }
  const jsonData = await response.json()
 
  const ptage = document.querySelector(".login-container").children[1]

  if (jsonData.status == "200"){

    ptage.innerHTML = "User login successfully"
    ptage.style.color = "green"

    const time = setTimeout(()=>{

      window.location.href = "http://localhost:3000/home"

    },5000)
    
  }else if(jsonData.status == "400"){
    ptage.innerHTML = "Password not correct"
    ptage.style.color = "red"
  }
})
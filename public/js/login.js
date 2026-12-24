const form = document.getElementsByTagName("form")[0]


form.addEventListener("submit",async(e)=>{
  e.preventDefault()

  const formData = new FormData(form)

  const response = await fetch("/register",{
    method:"post",
    body: new URLSearchParams(formData)
  })

  const jsonres = await response.text()
  console.log(jsonres)
  document.open();
  document.write(jsonres);
  document.close();
})
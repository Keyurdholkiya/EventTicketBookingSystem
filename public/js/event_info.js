const booked = document.getElementsByClassName("book-btn")[0]
const form = document.getElementsByTagName("form")[0]


form.addEventListener("submit",async(e)=>{
  e.preventDefault()

  
  const formData = new FormData(form);

  const eventData = Object.fromEntries(formData);

  console.log(eventData);

  const data = await fetch(`/book-ticket?id=${eventData.eventId}&quantity=${eventData.quantity}`,{
    method:"get"

  })

  const jsondata = await data.json()


  window.location.href = `/home`


})
const events = document.getElementsByClassName("eventContainer")[0]

async function eventdata() {

  const data = await fetch("/getevent",{
    method:"POST"
  });

  const event = await data.json()

  for (const item of event) {

    events.innerHTML+= ` <div class="event"  data-id="${item._id}" >
        <div class="eventDescription">
          <h1>${item.name}</h1>
          <p>${item.description}</p>
          <div class="eventinfo">

            <div class="date">📅 ${new Date(item.date).toLocaleDateString()}</div>
            <div class="time">⏰ ${item.time}</div>
            <div class="time">${item.category}</div>

          </div>

        </div>
        <div class="eventlocation">
          <p>📍${item.location}</p>
          <p>🎟️ Available Seats: ${item.seats - item.bookedSeats}</p>
          <p>💰 ₹${item.ticketPrice}</p>     
        </div>
        <button class="btn">BookTicket</button>
      </div>`
    
  }
  
}

async function main() {
  await eventdata()


  const eventscard = document.getElementsByClassName("event")


  for (const card of eventscard) {
    
    card.getElementsByClassName("btn")[0].addEventListener("click", async()=>{
      const id = card.dataset.id
      window.location.href = `/event-info?id=${id}`;
    })

    

  }
}

main()


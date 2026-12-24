import express from "express";
import { model } from "./mongodb/register.js"
import { eventmodel } from "./mongodb/event.js"

import mongoose from "mongoose";
// import { render } from "ejs";
const app = express();
const port = 3000;
//Data base connect
const mongoDB = "mongodb://localhost:27017/"
await mongoose.connect(mongoDB)

// EJS configuration
app.set("view engine", "ejs");
app.set("views", "./views");

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
const images = {

    Rock: [
        "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=1200",
        "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200"
    ],

    EDM: [
        "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200",
        "https://images.unsplash.com/photo-1571266028243-d220c9c3b2d2?w=1200"
    ],

    Bollywood: [
        "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200",
        "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=1200"
    ],

    Classical: [
        "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=1200",
        "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=1200"
    ],

    Jazz: [
        "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=1200",
        "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=1200"
    ],

    Punjabi: [
        "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200",
        "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200"
    ],

    "Music Festival": [
        "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200",
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200"
    ],

    Sufi: [
        "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=1200",
        "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=1200"
    ],

    "Hip-Hop": [
        "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=1200",
        "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=1200"
    ],

    Pop: [
        "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200",
        "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=1200"
    ],

    "Indie Music": [
        "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=1200",
        "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200"
    ]

};

function getCategoryImage(category) {
    const categoryImages = images[category] || images.Entertainment;

    return categoryImages[
        Math.floor(Math.random() * categoryImages.length)
    ];
}

app.get("/", (req, res) => {
  res.render("login", { message: "Login to your account", messageType: "normal" })
})
app.post("/login", async (req, res) => {
  const email = req.body.email;
  const password = req.body.password;

  const userverified = await model.findOne({
    email: email,
  });

  if (!userverified) {
    return res.redirect("register")
  }

  if (userverified.password != password) {
    console.log(userverified.password, password)
    res.json({
      message: "password not match",
      status: "400"

    })

  }
  return res.json({
    message: "User verified",
    status: "200"
  });

})
app.post('/register', async (req, res) => {

  const { name, email, password } = req.body
  const findexist = await model.findOne({
    email: email,
  })

  if (!findexist) {
    const user = new model({ name: req.body.name, email: req.body.email, password: req.body.password })
    await user.save()
    return res.status(201).render("login", { message: "User data save", messageType: "success" })

  } else {
    return res.status(400).render("register")
  }

})


app.post("/create-event", (req, res) => {

  console.log(req.body)
  const event = new eventmodel({ name: req.body.eventName, category: req.body.category, description: req.body.description, date: req.body.eventDate, time: req.body.eventTime, location: req.body.location, seats: req.body.totalSeats, ticketPrice: req.body.ticketPrice })
  event.save()

  res.redirect("home")

})

app.post("/getevent", async (req, res) => {

  const eventdata = await eventmodel.find({})

  res.json(eventdata)

})




app.get("/book-ticket",async(req,res)=>{

  const id = req.query.id
  const ticket = req.query.quantity



  const data = await eventmodel.findByIdAndUpdate(id,{bookedSeats:ticket},{new:true , runValidators:true})


  console.log(data.location)


  booking.save()

  res.json({

    message:"successful"
  })

  

});

app.get("/booked", async (req, res) => {

    const id = req.query.id;

    // const event = await eventmodel.findById(id);

   res.render("booked" , {id:id})
});

app.get("/bookevent", async (req, res) => {

    const id = req.query.id;

    const event = await eventmodel.findById(id);

   res.send(event)
});


app.get("/booksection",(req,res)=>{
  
  res.render("booked")
})





app.get('/register', (req, res) => {
  res.render("register")
})



app.get("/home", (req, res) => {
  res.render("home")
})

app.get("/event", (req, res) => {
  res.render("events")
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
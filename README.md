# 🎵 Concert Ticket Booking System

A full-stack web application where users can explore concerts, view concert details, and book tickets online.

Built using **Node.js, Express.js, EJS, MongoDB and JavaScript**.

## 🚀 Features

- User Registration and Login
- Browse available concerts
- Concert categories:
  - Rock
  - EDM
  - Bollywood
  - Classical
  - Jazz
  - Punjabi
  - Music Festival
  - Sufi
  - Hip-Hop
  - Pop
  - Indie Music
- View concert details
- View concert date, time, location and ticket price
- Book concert tickets
- Manage concert information
- Dynamic concert images based on category

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structure |
| CSS3 | Styling |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | Server and routing |
| EJS | Template engine |
| MongoDB | Database |
| Mongoose | Database management |
| Git & GitHub | Version control |

## 📁 Project Structure

```text
EventTicketBookingSystem/
│
├── mongodb/
│   ├── register.js
│   └── event.js
│
├── public/
│   ├── css/
│   ├── js/
│   └── images/
│
├── views/
│   ├── login.ejs
│   ├── register.ejs
│   ├── home.ejs
│   ├── events.ejs
│   ├── event_info.ejs
│   └── booked.ejs
│
├── app.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/Keyurdholkiya/EventTicketBookingSystem.git
```

### 2. Open Project Folder

```bash
cd EventTicketBookingSystem
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start MongoDB

Make sure MongoDB is installed and running on your system.

The project uses the following MongoDB connection:

```javascript
mongodb://localhost:27017/
```

### 5. Start the Application

```bash
node app.js
```

### 6. Open in Browser

```text
http://localhost:3000
```

## 🎸 Concert Categories

The application supports different music and concert categories, including Rock, EDM, Bollywood, Classical, Jazz, Punjabi, Sufi, Hip-Hop, Pop and Indie Music.

## 📌 Future Improvements

- Secure user authentication
- User dashboard
- Cancel concert bookings
- Real-time seat availability

## 👨‍💻 Author

**Keyur Dholkiya**

Computer Engineering Student

GitHub: [@Keyurdholkiya](https://github.com/Keyurdholkiya)

---

⭐ If you like this project, consider giving it a star!

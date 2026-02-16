import EventProps from './EventCard'
import './App.css'

function App() {
  const events = [
    {
    eventName: "Tech Symposium" ,
    venue: "Hotel Veniz",
    date: "20/02/2026",
    organizer: "University of Baguio",
    capacity: 10,
    registeredStudents: ["Fernando Bumatay, ","Jr Aclibon, ","Kevin Amistad"]
    },
    {
      eventName: "Sports Fest" ,
      venue: "University of Baguio, GYM",
      date: "17/02/2026",
      organizer: "University of Baguio",
      capacity: 5,
      registeredStudents: ["Fernando Bumatay, ","Jr Aclibon, ","Kevin Amistad "]
    },
    {
      eventName: "Leadership Seminar" ,
      venue: "UB, FGB Building",
      date: "21/02/2026",
      organizer: "University of Baguio",
      capacity: 15,
      registeredStudents: ["Fernando Bumatay, ","Jr Aclibon, ","Kevin Amistad "]
    }
  ]

  return (
    <>
      <h1>University Event Registration Dashboard</h1>
      <h2>Event List</h2>
      <section>
        <>
        {events.map((event, index) => (
          <EventProps 
          key={index}
          eventName={event.eventName}
          venue={event.venue}
          date={event.date}
          organizer={event.organizer}
          capacity={event.capacity}
          registeredStudents={event.registeredStudents}
          />
        ))
        }
        </>
      </section>
    </>
  )
}

export default App
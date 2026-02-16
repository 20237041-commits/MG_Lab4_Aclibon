
import './App.css'
import EventProps from './EventP'



function App() {
  const Event = [
    {
      eventName: "Online Games",
      venue: "University Of Baguio",
      date: "Febuary 16, 2026",
      organizer: "Asura Scans",
      capacity: 20,
      registeredStudents: [""],
      
    },
    {
      eventName: "Debate Me",
      venue: "University Of Baguio",
      date: "Febuary 16, 2026",
      organizer: "Ramon malagay",
      capacity: 20,
      registeredStudents: [""],

    },
    {
      eventName: "Sing It",
      venue: "University Of Baguio",
      date: "Febuary 16, 2026",
      organizer: "Jezer Nadudu",
      capacity: 20,
      registeredStudents: [""],

    }
  ]


  return (
    <>
    <h1 className='Head'><strong>"University Event Registration Dashboard"</strong></h1><br />
    <h2>Event List</h2>
    <section>
      {Event.map((member, index) =>(
            <EventProps
            key={index}
            eventName={member.eventName}
            venue={member.venue}
            date={member.date}
            organizer={member.organizer}
            capacity={member.capacity}
            registeredStudents ={member.registeredStudents}

            />
            ))}

    </section>

    
      

      
    </>
    
  )
}

export default App

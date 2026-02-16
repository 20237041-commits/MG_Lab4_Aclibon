import StudentListProps from "./Student";


type EventProps = {
    eventName: string;
    venue: string;
    date: string;
    organizer: string;
    capacity: number;
    registeredStudents: string[];
    };


    const EventProps =({
        eventName,
        venue,
        date,
        organizer,
        capacity,
        registeredStudents,}: EventProps) => {
        return(
            <>
            <h3>{eventName}</h3>
            <p><strong>venue:</strong> {venue}</p>
            <p><strong>date:</strong> {date}</p>
            <p><strong>organizer:</strong> {organizer}</p>
            <p><strong>capacity:</strong> {capacity}</p>
            <p><strong>registeredStudents:</strong> {registeredStudents}</p>
            <StudentListProps/>
            
            
            </>
        );
    }
    export default EventProps;
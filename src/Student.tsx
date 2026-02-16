

function StudentListProps (){
    const student1 = ["Asura","Tagtag","Benben"];
    const student2 = ["Shizu","Deku","Bakugo"];
    return(
        <>
        
            {student1.map((student) => (
            <li>{student}</li>
            ))}
        
        
            {student2.map((student) => (
            <li>{student}</li>
            ))}
        
        
        </>
    );

}

export default StudentListProps;
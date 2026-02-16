type Student = {
    students: string[];
   };
const Student = ({students}: Student)=> {
   return (
     <>
       <ul>
       {students.map((Students, index) => (
       <li key={index}>{Students}</li>
       ))}
       </ul>
     </>
   )
 }
 export default Student
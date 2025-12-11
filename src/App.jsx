import Header from "./components/Header"
import CoursesList from "./components/CoursesList"
import {courses} from "./mocks/coursesData"
import { useState } from "react"

function App() {

  
  const [level,setLevel] = useState("All");
  const [newCard,setNewCard] = useState(false);
  const [free,setFree] = useState(false);

  
  
  const arrCourses = ()=>{
    if(newCard === true && free === true && level !== "All") return sortCourses(true,true,level);
    if(newCard === true && free === false && level !== "All") return sortCourses(true,false,level);
    if(newCard === false && free === true && level !== "All") return sortCourses(false,true,level);
    if(newCard === false && free === false && level !== "All") return sortCourses(null,null,level);
    if(newCard === false && free === true && level === "All") return sortCourses(false,true);
    if(newCard === true && free === false && level === "All") return sortCourses(true,false);
    if(newCard === true && free === true && level === "All") return sortCourses(true,true);
    return courses;
  }

  function sortCourses(isNewC,isFreeC,isLevel = null){
    if(isLevel === null){
      const newCourses = courses.filter(c => c.isFree === isFreeC && c.isNew === isNewC);
      return newCourses;
    }
    if(isNewC == null && isFreeC == null){
      const newCourses = courses.filter(c => c.level === isLevel);
      return newCourses;
    }
      const newCourses = courses.filter(c => c.isFree === isFreeC && c.isNew === isNewC && c.level === isLevel);
      return newCourses;
  }
  return (
    <>
      <Header count={arrCourses().length} newCard={newCard} onsetNewCard={setNewCard} freeCard={free} onSetFreeCard={setFree} level={level} onSetLevel={setLevel}/>
      <CoursesList courses={arrCourses()}/>
    </>
  )
}

export default App

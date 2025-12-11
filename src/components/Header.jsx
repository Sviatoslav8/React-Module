import styles from "./Header.module.css"

const Header = ({count,onsetNewCard,newCard,freeCard,onSetFreeCard,level,onSetLevel}) => {

  const newCoursesSort = ()=> {
    onsetNewCard(newCard === true ? false : true);
  }
  const freeCoursesSort = ()=> {
    onSetFreeCard(freeCard === true ? false : true);
  }
  const levelCoursesSort = (e)=> {
    onSetLevel(e.target.value);
  }
  return (
    <header className={styles.header}>
        
            <p className={styles.title}>Level:</p>
            <select onChange={(e)=>levelCoursesSort(e)} className={styles.levels}>
            <option value="All">All Levels</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
            </select>
            <input type="checkbox" onChange={()=>freeCoursesSort()} className={styles.freeCourses}/>
            <p className={styles.text}>Only Free Courses</p>
            <input type="checkbox"  onChange={()=>newCoursesSort()}/>
            <p>Only New Courses</p> 
        <p className={styles.found}>Found: {count} courses</p>
        
    </header>
  )
}

export default Header

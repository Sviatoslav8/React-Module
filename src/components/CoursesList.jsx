import CourseCard from "./CourseCard"
import styles from "./CourseList.module.css"

const CoursesList = ({courses}) => {
  return (
    <section className={styles.section}>
      {courses.map((c,index)=>(
        <CourseCard key={index} courses={c}/>
      ))}
    </section>
  )
}

export default CoursesList

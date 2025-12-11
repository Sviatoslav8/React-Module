import clsx from "clsx";
import styles from "./CourseCard.module.css"

const CourseCard = ({courses}) => {
    
    const {title,level,isFree,isNew,duration} = courses;
  return (
    <div className={clsx(styles.card,{
        [styles.intermediate]: level === "intermediate",
        [styles.advanced]: level === "advanced",
        [styles.beginner]: level === "beginner",
        [styles.cardFree]: isFree,
        [styles.cardNew]: isNew,
        
    })}>
        {isNew ? <span className={styles.newCourse}>New</span>:""}
        {isFree ? <span className={styles.freeCourse}>Free</span>:""}
        {isFree && isNew ? <label className={styles.mixCourses}><span className={styles.freeCourse}>Free</span><span className={styles.newCourse}>New</span></label> :""}
        <div className={styles.item}>
            <h2 className={styles.title}>{title}</h2>
            <p className={styles.level}>Level: {level}</p>
            <p>Duration: {duration} hours</p>
        </div>
      
    </div>
  )
}

export default CourseCard

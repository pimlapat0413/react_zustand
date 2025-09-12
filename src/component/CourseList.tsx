import DropButton from "./DropButton";
import { useCourseStore } from "../store/courseStore";

export default function CourseList() {
  const courses = useCourseStore(state => state.courses);

  return (
    <div>
      <h3>รายวิชา</h3>
      {courses.map(course => (
        <div key={course.id} style={{ marginBottom: "10px", border: "1px solid #ccc", padding: "5px" }}>
          <p>{course.id} - {course.nameTH} ({course.credit} หน่วย)</p>
          <p>อาจารย์: {course.teacher} | เกรด: {course.grade}</p>
          <DropButton id={course.id} />
        </div>
      ))}
    </div>
  );
}

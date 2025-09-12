import { useCourseStore } from "../store/courseStore";

export default function CourseDrop() {
  const dropped = useCourseStore(state => state.dropped);

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>รายวิชาที่ถอน</h3>
      {dropped.length === 0 ? <p>ยังไม่มีรายวิชาที่ถอน</p> :
        dropped.map(course => (
          <div key={course.id}>
            {course.id} - {course.nameTH} ({course.credit} หน่วย)
          </div>
        ))
      }
    </div>
  );
}

import CourseForm from "./component/CourseForm";
import CourseList from "./component/CourseList";
import CourseDrop from "./component/CourseDrop";
import { useCourseStore } from "./store/courseStore";

function App() {
  const gpa = useCourseStore(state => state.calculateGPA());

  return (
    <div style={{ padding: "20px" }}>
      <h2>ระบบการถอนรายวิชา</h2>
      <CourseForm />
      <CourseList />
      <CourseDrop />
      <h3>GPA ปัจจุบัน: {gpa.toFixed(2)}</h3>
    </div>
  );
}

export default App;

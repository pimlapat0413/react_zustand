import { useState } from "react";
import { useCourseStore } from "../store/courseStore";

export default function CourseForm() {
  const addCourse = useCourseStore((state) => state.addCourse);
  const [id, setId] = useState("");
  const [nameTH, setNameTH] = useState("");
  const [nameEN, setNameEN] = useState("");
  const [credit, setCredit] = useState<number>(0);
  const [teacher, setTeacher] = useState("");
  const [grade, setGrade] = useState<number>(0);

  const handleAdd = () => {
    if (!id || !nameTH || credit <= 0) return;
    addCourse({ id, nameTH, nameEN, credit, teacher, grade });
    setId(""); 
    setNameTH(""); 
    setNameEN(""); 
    setCredit(0); 
    setTeacher(""); 
    setGrade(0);
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <h3>เพิ่มรายวิชา</h3>
      <input placeholder="รหัสวิชา" value={id} onChange={(e) => setId(e.target.value)} />
      <input placeholder="ชื่อวิชา(TH)" value={nameTH} onChange={(e) => setNameTH(e.target.value)} />
      <input placeholder="ชื่อวิชา(EN)" value={nameEN} onChange={(e) => setNameEN(e.target.value)} />
      <input
        type="number"
        placeholder="หน่วยกิต"
        value={credit.toString()}
        onChange={(e) => setCredit(Number(e.target.value))}
      />
      <input placeholder="อาจารย์" value={teacher} onChange={(e) => setTeacher(e.target.value)} />
      <input
        type="number"
        placeholder="เกรด (0-4)"
        value={grade.toString()}
        onChange={(e) => setGrade(Number(e.target.value))}
      />
      <button onClick={handleAdd}>เพิ่มรายวิชา</button>
    </div>
  );
}

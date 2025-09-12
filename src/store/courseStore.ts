import { create } from "zustand";

export interface Course {
  id: string;
  nameTH: string;
  nameEN: string;
  credit: number;
  teacher: string;
  grade?: number; // 0-4 scale
}

interface CourseState {
  courses: Course[];
  dropped: Course[];
  addCourse: (course: Course) => void;
  dropCourse: (id: string) => void;
  calculateGPA: () => number;
}

export const useCourseStore = create<CourseState>((set, get) => ({
  courses: [],
  dropped: [],
  addCourse: (course) =>
    set((state) => ({ courses: [...state.courses, course] })),
  dropCourse: (id) => {
    set((state) => {
      const courseToDrop = state.courses.find(c => c.id === id);
      if (!courseToDrop) return state;
      return {
        courses: state.courses.filter(c => c.id !== id),
        dropped: [...state.dropped, courseToDrop],
      };
    });
  },
  calculateGPA: () => {
    const { courses } = get();
    if (courses.length === 0) return 0;
    const totalCredits = courses.reduce((sum, c) => sum + c.credit, 0);
    const totalPoints = courses.reduce((sum, c) => sum + ((c.grade ?? 0) * c.credit), 0);
    return totalPoints / totalCredits;
  },
}));

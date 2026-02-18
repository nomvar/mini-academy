import { create } from "zustand";

export interface Course {
    id: string;
    title: string;
    description: string;
    category: string;
    price: number;
    isFavorite: boolean;
}

interface CourseState {
    courses: Course[];
    isLoading: boolean;
}

interface CourseAction {
    fetchCourses: () => Promise<void>;
    toggleFavorite: (courseId: string) => Promise<void>;
}

export const useCourseStore = create<CourseState & CourseAction>((set, get) => ({
    courses: [],
    isLoading: false,

    fetchCourses: async () => {
        set({ isLoading: true });

        try {
            const res = await fetch("http://localhost:3004/courses");
            const data = await res.json();
            set({ courses: data });
        } catch (error) {
            console.log(error);
        } finally {
            set({ isLoading: false });
        }
    },

    toggleFavorite: async (courseId) => {
        const course = get().courses.find(c => c.id === courseId);
        if (!course) return;

        try {
            const res = await fetch(
                `http://localhost:3004/courses/${courseId}`,
                {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        isFavorite: !course.isFavorite
                    })
                }
            );

            if (!res.ok) {
                throw new Error("Ошибка обновления");
            }


            set((state) => ({
                courses: state.courses.map(c => {
                    if(c.id === courseId){
                        c.isFavorite = !c.isFavorite
                    };
                    return c;
                }
                    // c.id === courseId
                    //     ? { ...c, isFavorite: !c.isFavorite }
                    //     : c

                )
            }));

        } catch (error) {
            console.log(error);
        }
    }
}));

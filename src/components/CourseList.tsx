import { useCourseStore } from "../store/useCourseStore";
import { useFilterStore } from "../store/useFilterStore";
import CourseCard from "./CourseCard";

function CourseList() {
    const courses = useCourseStore(state => state.courses)
    const searchQuery = useFilterStore(state => state.searchQuery);
    const category = useFilterStore(state => state.category)

    const filteredCourses = courses.filter(course => {
        const matchTitle = course.title.toLowerCase().includes(searchQuery.toLowerCase())
        const matchCategory = category ? course.category === category : true
        
        return matchCategory && matchTitle
    });
    return (
        <div className="flex flex-wrap gap-4 ">
            {filteredCourses.length === 0 
            ? <div className="w-ful h-60 flex items-center justify-center border-2 border-dashed border-slate-300">
                <p className="text-950 text-2xl">Пока пусто...</p>
            </div>
            :filteredCourses.map(item => (
                <CourseCard key={item.id} course={item} />
            ))}
        </div>
    )
}

export default CourseList
import { useEffect } from "react"

import { useCourseStore } from "../store/useCourseStore"
import CourseList from "../components/CourseList"
import Filter from "../components/Filter"

function Home () {
    const fetchCourses = useCourseStore(state => state.fetchCourses)
    const isLoading = useCourseStore(state => state.isLoading)
    

    useEffect(() => {
        fetchCourses();
        
    }, [fetchCourses])

    if (isLoading) return <div>Загрузка...</div>

    return (
        <div className="container mx-auto px-2">
            <h1 className="text-4xl font-bold mb-3">Курсы</h1>
            <div className="flex gap-8 items-start">
                <Filter />
                <CourseList />
            </div>
            
        </div>
    )
}
export default Home
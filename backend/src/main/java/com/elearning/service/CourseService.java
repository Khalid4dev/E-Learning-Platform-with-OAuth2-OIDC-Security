package com.elearning.service;

import com.elearning.model.Course;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.atomic.AtomicLong;

/**
 * Course Service
 * 
 * Business logic for managing courses
 * Uses in-memory storage for simplicity (can be replaced with JPA/Database)
 * 
 * @author E-Learning Team
 */
@Service
public class CourseService {

    private final List<Course> courses = new ArrayList<>();
    private final AtomicLong idCounter = new AtomicLong(1);

    /**
     * Initialize with sample courses
     */
    public CourseService() {
        // Sample courses
        courses.add(new Course(
            idCounter.getAndIncrement(),
            "Introduction to Java",
            "Learn Java programming from scratch",
            "John Doe",
            40,
            "BEGINNER",
            "Programming"
        ));
        
        courses.add(new Course(
            idCounter.getAndIncrement(),
            "Spring Boot Masterclass",
            "Build production-ready applications with Spring Boot",
            "Jane Smith",
            60,
            "INTERMEDIATE",
            "Programming"
        ));
        
        courses.add(new Course(
            idCounter.getAndIncrement(),
            "OAuth2 and Security",
            "Master modern authentication and authorization",
            "Bob Johnson",
            30,
            "ADVANCED",
            "Security"
        ));
        
        courses.add(new Course(
            idCounter.getAndIncrement(),
            "React for Beginners",
            "Build interactive UIs with React",
            "Alice Williams",
            35,
            "BEGINNER",
            "Frontend"
        ));
    }

    /**
     * Get all courses
     */
    public List<Course> getAllCourses() {
        return new ArrayList<>(courses);
    }

    /**
     * Get course by ID
     */
    public Optional<Course> getCourseById(Long id) {
        return courses.stream()
                .filter(course -> course.getId().equals(id))
                .findFirst();
    }

    /**
     * Create new course
     */
    public Course createCourse(Course course) {
        course.setId(idCounter.getAndIncrement());
        courses.add(course);
        return course;
    }

    /**
     * Update existing course
     */
    public Optional<Course> updateCourse(Long id, Course updatedCourse) {
        Optional<Course> existingCourse = getCourseById(id);
        
        if (existingCourse.isPresent()) {
            Course course = existingCourse.get();
            course.setTitle(updatedCourse.getTitle());
            course.setDescription(updatedCourse.getDescription());
            course.setInstructor(updatedCourse.getInstructor());
            course.setDuration(updatedCourse.getDuration());
            course.setLevel(updatedCourse.getLevel());
            course.setCategory(updatedCourse.getCategory());
            return Optional.of(course);
        }
        
        return Optional.empty();
    }

    /**
     * Delete course
     */
    public boolean deleteCourse(Long id) {
        return courses.removeIf(course -> course.getId().equals(id));
    }

    /**
     * Search courses by category
     */
    public List<Course> getCoursesByCategory(String category) {
        return courses.stream()
                .filter(course -> course.getCategory().equalsIgnoreCase(category))
                .toList();
    }

    /**
     * Search courses by level
     */
    public List<Course> getCoursesByLevel(String level) {
        return courses.stream()
                .filter(course -> course.getLevel().equalsIgnoreCase(level))
                .toList();
    }
}

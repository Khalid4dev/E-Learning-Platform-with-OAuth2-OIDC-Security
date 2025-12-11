package com.elearning.controller;

import com.elearning.model.Course;
import com.elearning.service.CourseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Course Controller
 * 
 * REST API endpoints for course management
 * 
 * Endpoints:
 * - GET /courses - List all courses (STUDENT, ADMIN)
 * - GET /courses/{id} - Get course by ID (STUDENT, ADMIN)
 * - POST /courses - Create new course (ADMIN only)
 * - PUT /courses/{id} - Update course (ADMIN only)
 * - DELETE /courses/{id} - Delete course (ADMIN only)
 * - GET /me - Get current user info
 * 
 * @author E-Learning Team
 */
@RestController
@RequestMapping("/courses")
@CrossOrigin(origins = "http://localhost:3000")
public class CourseController {

    @Autowired
    private CourseService courseService;

    /**
     * GET /courses
     * Get all courses
     * Accessible by: STUDENT, ADMIN
     */
    @GetMapping
    @PreAuthorize("hasAnyRole('STUDENT', 'ADMIN')")
    public ResponseEntity<List<Course>> getAllCourses() {
        List<Course> courses = courseService.getAllCourses();
        return ResponseEntity.ok(courses);
    }

    /**
     * GET /courses/{id}
     * Get course by ID
     * Accessible by: STUDENT, ADMIN
     */
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('STUDENT', 'ADMIN')")
    public ResponseEntity<Course> getCourseById(@PathVariable Long id) {
        return courseService.getCourseById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * POST /courses
     * Create new course
     * Accessible by: ADMIN only
     */
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Course> createCourse(@RequestBody Course course) {
        Course createdCourse = courseService.createCourse(course);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdCourse);
    }

    /**
     * PUT /courses/{id}
     * Update existing course
     * Accessible by: ADMIN only
     */
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Course> updateCourse(@PathVariable Long id, @RequestBody Course course) {
        return courseService.updateCourse(id, course)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * DELETE /courses/{id}
     * Delete course
     * Accessible by: ADMIN only
     */
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteCourse(@PathVariable Long id) {
        boolean deleted = courseService.deleteCourse(id);
        return deleted ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }

    /**
     * GET /courses/category/{category}
     * Get courses by category
     * Accessible by: STUDENT, ADMIN
     */
    @GetMapping("/category/{category}")
    @PreAuthorize("hasAnyRole('STUDENT', 'ADMIN')")
    public ResponseEntity<List<Course>> getCoursesByCategory(@PathVariable String category) {
        List<Course> courses = courseService.getCoursesByCategory(category);
        return ResponseEntity.ok(courses);
    }

    /**
     * GET /courses/level/{level}
     * Get courses by level
     * Accessible by: STUDENT, ADMIN
     */
    @GetMapping("/level/{level}")
    @PreAuthorize("hasAnyRole('STUDENT', 'ADMIN')")
    public ResponseEntity<List<Course>> getCoursesByLevel(@PathVariable String level) {
        List<Course> courses = courseService.getCoursesByLevel(level);
        return ResponseEntity.ok(courses);
    }

    /**
     * GET /me
     * Get current authenticated user information
     * Accessible by: Any authenticated user
     * 
     * This endpoint returns JWT claims including:
     * - sub (user ID)
     * - preferred_username
     * - email
     * - name
     * - roles
     */
    @GetMapping("/me")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Map<String, Object>> getCurrentUser(@AuthenticationPrincipal Jwt jwt) {
        Map<String, Object> userInfo = new HashMap<>();
        
        // Extract common claims
        userInfo.put("sub", jwt.getSubject());
        userInfo.put("username", jwt.getClaim("preferred_username"));
        userInfo.put("email", jwt.getClaim("email"));
        userInfo.put("firstName", jwt.getClaim("given_name"));
        userInfo.put("lastName", jwt.getClaim("family_name"));
        userInfo.put("name", jwt.getClaim("name"));
        
        // Extract roles
        Map<String, Object> realmAccess = jwt.getClaim("realm_access");
        if (realmAccess != null && realmAccess.containsKey("roles")) {
            userInfo.put("roles", realmAccess.get("roles"));
        }
        
        // Extract all claims (optional - for debugging)
        userInfo.put("allClaims", jwt.getClaims());
        
        return ResponseEntity.ok(userInfo);
    }

    /**
     * GET /health
     * Simple health check endpoint
     * Accessible by: Everyone (no authentication required)
     */
    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        Map<String, String> health = new HashMap<>();
        health.put("status", "UP");
        health.put("service", "elearning-backend");
        return ResponseEntity.ok(health);
    }
}

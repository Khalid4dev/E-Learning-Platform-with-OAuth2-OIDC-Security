package com.elearning.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Course Entity
 * 
 * Represents an e-learning course in the system
 * 
 * @author E-Learning Team
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Course {
    
    private Long id;
    private String title;
    private String description;
    private String instructor;
    private Integer duration; // in hours
    private String level; // BEGINNER, INTERMEDIATE, ADVANCED
    private String category;
    
    /**
     * Constructor without ID (for creating new courses)
     */
    public Course(String title, String description, String instructor, Integer duration, String level, String category) {
        this.title = title;
        this.description = description;
        this.instructor = instructor;
        this.duration = duration;
        this.level = level;
        this.category = category;
    }
}

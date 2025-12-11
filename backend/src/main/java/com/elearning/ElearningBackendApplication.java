package com.elearning;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Main entry point for the E-Learning Backend Application
 * 
 * This application provides a secure REST API for managing courses
 * with OAuth2/OIDC authentication via Keycloak.
 * 
 * @author E-Learning Team
 * @version 1.0.0
 */
@SpringBootApplication
public class ElearningBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(ElearningBackendApplication.class, args);
        System.out.println("\n" +
                "╔════════════════════════════════════════════════════════╗\n" +
                "║   E-Learning Backend API Started Successfully! 🚀      ║\n" +
                "║                                                        ║\n" +
                "║   API: http://localhost:8081                          ║\n" +
                "║   Health: http://localhost:8081/actuator/health       ║\n" +
                "║                                                        ║\n" +
                "║   Secured with OAuth2 + Keycloak                      ║\n" +
                "╚════════════════════════════════════════════════════════╝\n");
    }
}

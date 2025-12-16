package com.church;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication(scanBasePackages = {"com.church.tracker"})
public class ChurchTrackerApplication {
    public static void main(String[] args) {
        SpringApplication.run(ChurchTrackerApplication.class, args);
        System.out.println("\n========================================");
        System.out.println("🇰🇪 Church Contribution Tracker Started!");
        System.out.println("========================================");
        System.out.println("📍 API: http://localhost:8080/api");
        System.out.println("📚 Swagger: http://localhost:8080/swagger-ui.html");
        System.out.println("💾 H2 Console: http://localhost:8080/h2-console");
        System.out.println("========================================\n");
    }
}

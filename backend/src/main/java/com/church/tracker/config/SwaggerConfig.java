package com.church.tracker.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.Contact;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SwaggerConfig {
    
    @Bean
    public OpenAPI churchTrackerOpenAPI() {
        return new OpenAPI()
            .info(new Info()
                .title("Church Contribution Tracker API")
                .description("RESTful API for managing church members, contributions, and attendance in Kenya")
                .version("1.0")
                .contact(new Contact()
                    .name("Church Admin")
                    .email("admin@church.co.ke")));
    }
}
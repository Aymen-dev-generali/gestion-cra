package com.cra;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class CRAApplication {
    public static void main(String[] args) {
        SpringApplication.run(CRAApplication.class, args);
    }
}
package com.janhavi.portfolio.controller;



import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class helloController {

    @GetMapping("/api/hello")
    public String hello() {
        return "Janhavi Portfolio Backend is Working!";
    }
}

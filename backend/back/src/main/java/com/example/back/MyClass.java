package com.example.back;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class MyClass {

    @GetMapping("/hello")
    public String SayHello() {
        return "Hello Sushant";
    }

}
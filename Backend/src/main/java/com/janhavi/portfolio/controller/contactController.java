
package com.janhavi.portfolio.controller;

import com.janhavi.portfolio.entity.contactMessage;
import com.janhavi.portfolio.repository.contactMessageRepository;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "http://localhost:5173")
public class contactController {

    private final contactMessageRepository repository;

    public contactController(contactMessageRepository repository) {
        this.repository = repository;
    }

    public record ContactRequest(
            @NotBlank(message = "Name is required")
            String name,

            @NotBlank(message = "Email is required")
            @Email(message = "Enter a valid email")
            String email,

            @NotBlank(message = "Message is required")
            @Size(max = 2000, message = "Message is too long")
            String message
    ) {
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, String> saveMessage(
            @Valid @RequestBody ContactRequest request) {

        contactMessage contact = new contactMessage();

        contact.setName(request.name());
        contact.setEmail(request.email());
        contact.setMessage(request.message());

        repository.save(contact);

        return Map.of(
                "message", "Contact message saved successfully!"
        );
    }
}

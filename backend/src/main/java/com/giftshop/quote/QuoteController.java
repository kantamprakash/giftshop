package com.giftshop.quote;

import jakarta.validation.Valid;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/quotes")
public class QuoteController {

    private final QuoteService service;

    public QuoteController(QuoteService service) {
        this.service = service;
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, String> submit(@Valid @RequestPart("quote") QuoteSubmission quote,
                                      @RequestPart(value = "logo", required = false) MultipartFile logo,
                                      @RequestPart(value = "names", required = false) MultipartFile names) {
        if (quote.website() != null && !quote.website().isBlank()) {
            // Bot filled the honeypot: pretend success, store nothing.
            return Map.of("reference", "Q000000-OK");
        }
        return Map.of("reference", service.submit(quote, logo, names).getReference());
    }
}

package com.giftshop.quote;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.time.LocalDate;
import java.util.List;

/** What the public quote form sends. Item names are looked up server side, never trusted from the client. */
public record QuoteSubmission(
        @NotBlank @Size(max = 200) String companyName,
        @NotBlank @Size(max = 150) String contactName,
        @Size(max = 150) String designation,
        @NotBlank @Email @Size(max = 200) String email,
        @NotBlank @Pattern(regexp = "[+0-9 ()-]{8,20}", message = "must be a valid phone number") String phone,
        @Size(max = 60) String budgetPerUnit,
        @FutureOrPresent LocalDate deliveryDate,
        @Size(max = 300) String deliveryLocation,
        @Size(max = 5000) String personalization,
        @Size(max = 200) String brandColours,
        @Size(max = 5000) String message,
        @Size(max = 50) List<@Valid Item> items,
        /** Honeypot: hidden field that real visitors leave empty. */
        String website) {

    public record Item(
            @NotBlank @Pattern(regexp = "PRODUCT|KIT") String type,
            @NotBlank @Size(max = 120) String slug,
            @Min(1) @Max(100000) int quantity) {}
}

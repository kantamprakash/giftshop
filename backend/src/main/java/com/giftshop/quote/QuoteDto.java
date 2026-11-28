package com.giftshop.quote;

import java.time.Instant;
import java.time.LocalDate;
import java.util.List;

/** Admin view of a quote request. */
public record QuoteDto(
        Long id, String reference, String companyName, String contactName, String designation, String email,
        String phone, String budgetPerUnit, LocalDate deliveryDate, String deliveryLocation, String personalization,
        String brandColours, String message, String logoOriginalName, String namesOriginalName, QuoteStatus status,
        String adminNotes, Instant createdAt, Instant updatedAt, List<Item> items, int totalQuantity) {

    public record Item(String type, String slug, String name, int quantity) {}

    public static QuoteDto from(QuoteRequest q) {
        var items = q.getItems().stream()
                .map(i -> new Item(i.getItemType(), i.getItemSlug(), i.getItemName(), i.getQuantity()))
                .toList();
        return new QuoteDto(q.getId(), q.getReference(), q.getCompanyName(), q.getContactName(), q.getDesignation(),
                q.getEmail(), q.getPhone(), q.getBudgetPerUnit(), q.getDeliveryDate(), q.getDeliveryLocation(),
                q.getPersonalization(), q.getBrandColours(), q.getMessage(),
                q.getLogoFile() == null ? null : q.getLogoOriginalName(),
                q.getNamesFile() == null ? null : q.getNamesOriginalName(),
                q.getStatus(), q.getAdminNotes(), q.getCreatedAt(), q.getUpdatedAt(), items,
                items.stream().mapToInt(Item::quantity).sum());
    }
}

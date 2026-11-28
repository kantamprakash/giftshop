package com.giftshop.quote;

import jakarta.persistence.*;
import java.time.Instant;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "quote_request")
public class QuoteRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String reference;

    @Column(nullable = false) private String companyName;
    @Column(nullable = false) private String contactName;
    private String designation;
    @Column(nullable = false) private String email;
    @Column(nullable = false) private String phone;
    private String budgetPerUnit;
    private LocalDate deliveryDate;
    private String deliveryLocation;
    private String personalization;
    private String brandColours;
    private String message;

    private String logoFile;
    private String logoOriginalName;
    private String namesFile;
    private String namesOriginalName;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private QuoteStatus status = QuoteStatus.NEW;

    private String adminNotes;

    @Column(nullable = false) private Instant createdAt;
    @Column(nullable = false) private Instant updatedAt;

    @ElementCollection
    @CollectionTable(name = "quote_item", joinColumns = @JoinColumn(name = "quote_id"))
    @OrderColumn(name = "position")
    private List<QuoteItem> items = new ArrayList<>();

    @PrePersist
    void onCreate() {
        createdAt = updatedAt = Instant.now();
    }

    @PreUpdate
    void onUpdate() {
        updatedAt = Instant.now();
    }

    public Long getId() { return id; }
    public String getReference() { return reference; }
    public void setReference(String reference) { this.reference = reference; }
    public String getCompanyName() { return companyName; }
    public void setCompanyName(String companyName) { this.companyName = companyName; }
    public String getContactName() { return contactName; }
    public void setContactName(String contactName) { this.contactName = contactName; }
    public String getDesignation() { return designation; }
    public void setDesignation(String designation) { this.designation = designation; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getBudgetPerUnit() { return budgetPerUnit; }
    public void setBudgetPerUnit(String budgetPerUnit) { this.budgetPerUnit = budgetPerUnit; }
    public LocalDate getDeliveryDate() { return deliveryDate; }
    public void setDeliveryDate(LocalDate deliveryDate) { this.deliveryDate = deliveryDate; }
    public String getDeliveryLocation() { return deliveryLocation; }
    public void setDeliveryLocation(String deliveryLocation) { this.deliveryLocation = deliveryLocation; }
    public String getPersonalization() { return personalization; }
    public void setPersonalization(String personalization) { this.personalization = personalization; }
    public String getBrandColours() { return brandColours; }
    public void setBrandColours(String brandColours) { this.brandColours = brandColours; }
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    public String getLogoFile() { return logoFile; }
    public void setLogoFile(String logoFile) { this.logoFile = logoFile; }
    public String getLogoOriginalName() { return logoOriginalName; }
    public void setLogoOriginalName(String logoOriginalName) { this.logoOriginalName = logoOriginalName; }
    public String getNamesFile() { return namesFile; }
    public void setNamesFile(String namesFile) { this.namesFile = namesFile; }
    public String getNamesOriginalName() { return namesOriginalName; }
    public void setNamesOriginalName(String namesOriginalName) { this.namesOriginalName = namesOriginalName; }
    public QuoteStatus getStatus() { return status; }
    public void setStatus(QuoteStatus status) { this.status = status; }
    public String getAdminNotes() { return adminNotes; }
    public void setAdminNotes(String adminNotes) { this.adminNotes = adminNotes; }
    public Instant getCreatedAt() { return createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
    public List<QuoteItem> getItems() { return items; }
}

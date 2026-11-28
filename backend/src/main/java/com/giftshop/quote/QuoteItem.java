package com.giftshop.quote;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class QuoteItem {

    /** PRODUCT or KIT. */
    @Column(nullable = false)
    private String itemType;

    @Column(nullable = false)
    private String itemSlug;

    @Column(nullable = false)
    private String itemName;

    @Column(nullable = false)
    private int quantity;

    protected QuoteItem() {}

    public QuoteItem(String itemType, String itemSlug, String itemName, int quantity) {
        this.itemType = itemType;
        this.itemSlug = itemSlug;
        this.itemName = itemName;
        this.quantity = quantity;
    }

    public String getItemType() { return itemType; }
    public String getItemSlug() { return itemSlug; }
    public String getItemName() { return itemName; }
    public int getQuantity() { return quantity; }
}

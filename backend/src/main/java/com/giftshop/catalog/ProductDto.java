package com.giftshop.catalog;

import jakarta.validation.constraints.*;
import java.util.List;

public record ProductDto(
        Long id,
        @NotBlank @Pattern(regexp = "[a-z0-9]+(-[a-z0-9]+)*") @Size(max = 120) String slug,
        @NotBlank @Size(max = 200) String name,
        @NotNull ProductCategory category,
        @NotBlank @Size(max = 300) String shortDescription,
        String description,
        @Min(0) int startingPrice,
        @Min(1) int minOrderQty,
        @Min(1) int leadTimeDays,
        List<String> customizationOptions,
        @Size(max = 500) String imageUrl,
        boolean featured,
        boolean active,
        int sortOrder) {

    public static ProductDto from(Product p) {
        return new ProductDto(p.getId(), p.getSlug(), p.getName(), p.getCategory(), p.getShortDescription(),
                p.getDescription(), p.getStartingPrice(), p.getMinOrderQty(), p.getLeadTimeDays(),
                Pipes.split(p.getCustomizationOptions()), p.getImageUrl(), p.isFeatured(), p.isActive(),
                p.getSortOrder());
    }

    public Product applyTo(Product p) {
        p.setSlug(slug);
        p.setName(name);
        p.setCategory(category);
        p.setShortDescription(shortDescription);
        p.setDescription(description);
        p.setStartingPrice(startingPrice);
        p.setMinOrderQty(minOrderQty);
        p.setLeadTimeDays(leadTimeDays);
        p.setCustomizationOptions(Pipes.join(customizationOptions));
        p.setImageUrl(imageUrl);
        p.setFeatured(featured);
        p.setActive(active);
        p.setSortOrder(sortOrder);
        return p;
    }
}

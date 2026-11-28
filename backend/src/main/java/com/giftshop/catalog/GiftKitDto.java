package com.giftshop.catalog;

import jakarta.validation.constraints.*;
import java.util.List;

public record GiftKitDto(
        Long id,
        @NotBlank @Pattern(regexp = "[a-z0-9]+(-[a-z0-9]+)*") @Size(max = 120) String slug,
        @NotBlank @Size(max = 200) String name,
        @NotNull KitType kitType,
        @NotBlank @Size(max = 300) String shortDescription,
        String description,
        @NotEmpty List<String> contents,
        @Min(0) int startingPrice,
        @Min(1) int minOrderQty,
        @Min(1) int leadTimeDays,
        @Size(max = 500) String imageUrl,
        boolean active,
        int sortOrder) {

    public static GiftKitDto from(GiftKit k) {
        return new GiftKitDto(k.getId(), k.getSlug(), k.getName(), k.getKitType(), k.getShortDescription(),
                k.getDescription(), Pipes.split(k.getContents()), k.getStartingPrice(), k.getMinOrderQty(),
                k.getLeadTimeDays(), k.getImageUrl(), k.isActive(), k.getSortOrder());
    }

    public GiftKit applyTo(GiftKit k) {
        k.setSlug(slug);
        k.setName(name);
        k.setKitType(kitType);
        k.setShortDescription(shortDescription);
        k.setDescription(description);
        k.setContents(Pipes.join(contents));
        k.setStartingPrice(startingPrice);
        k.setMinOrderQty(minOrderQty);
        k.setLeadTimeDays(leadTimeDays);
        k.setImageUrl(imageUrl);
        k.setActive(active);
        k.setSortOrder(sortOrder);
        return k;
    }
}

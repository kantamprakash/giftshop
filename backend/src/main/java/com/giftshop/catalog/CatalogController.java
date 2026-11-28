package com.giftshop.catalog;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api")
public class CatalogController {

    private final ProductRepository products;
    private final GiftKitRepository kits;

    public CatalogController(ProductRepository products, GiftKitRepository kits) {
        this.products = products;
        this.kits = kits;
    }

    @GetMapping("/products")
    public List<ProductDto> products(@RequestParam(required = false) ProductCategory category) {
        var list = category == null
                ? products.findByActiveTrueOrderBySortOrderAscNameAsc()
                : products.findByActiveTrueAndCategoryOrderBySortOrderAscNameAsc(category);
        return list.stream().map(ProductDto::from).toList();
    }

    @GetMapping("/products/{slug}")
    public ProductDto product(@PathVariable String slug) {
        return products.findBySlugAndActiveTrue(slug).map(ProductDto::from)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    @GetMapping("/kits")
    public List<GiftKitDto> kits(@RequestParam(required = false) KitType type) {
        var list = type == null
                ? kits.findByActiveTrueOrderBySortOrderAscNameAsc()
                : kits.findByActiveTrueAndKitTypeOrderBySortOrderAscNameAsc(type);
        return list.stream().map(GiftKitDto::from).toList();
    }

    @GetMapping("/kits/{slug}")
    public GiftKitDto kit(@PathVariable String slug) {
        return kits.findBySlugAndActiveTrue(slug).map(GiftKitDto::from)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }
}

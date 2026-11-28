package com.giftshop.catalog;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByActiveTrueOrderBySortOrderAscNameAsc();
    List<Product> findByActiveTrueAndCategoryOrderBySortOrderAscNameAsc(ProductCategory category);
    List<Product> findAllByOrderBySortOrderAscNameAsc();
    Optional<Product> findBySlugAndActiveTrue(String slug);
    Optional<Product> findBySlug(String slug);
}

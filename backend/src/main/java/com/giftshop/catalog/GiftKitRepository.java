package com.giftshop.catalog;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface GiftKitRepository extends JpaRepository<GiftKit, Long> {
    List<GiftKit> findByActiveTrueOrderBySortOrderAscNameAsc();
    List<GiftKit> findByActiveTrueAndKitTypeOrderBySortOrderAscNameAsc(KitType kitType);
    List<GiftKit> findAllByOrderBySortOrderAscNameAsc();
    Optional<GiftKit> findBySlugAndActiveTrue(String slug);
    Optional<GiftKit> findBySlug(String slug);
}

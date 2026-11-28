package com.giftshop.quote;

import java.util.List;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

public interface QuoteRequestRepository extends JpaRepository<QuoteRequest, Long> {
    @EntityGraph(attributePaths = "items")
    List<QuoteRequest> findAllByOrderByCreatedAtDesc();

    @EntityGraph(attributePaths = "items")
    List<QuoteRequest> findByStatusOrderByCreatedAtDesc(QuoteStatus status);

    boolean existsByReference(String reference);
}

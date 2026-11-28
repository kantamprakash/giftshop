package com.giftshop.quote;

import com.giftshop.catalog.GiftKitRepository;
import com.giftshop.catalog.ProductRepository;
import com.giftshop.notify.NotificationService;
import com.giftshop.storage.FileStorage;
import java.security.SecureRandom;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Set;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

@Service
public class QuoteService {

    static final Set<String> LOGO_TYPES = Set.of("png", "jpg", "jpeg", "webp", "svg", "pdf", "ai", "eps", "cdr");
    static final Set<String> NAMES_TYPES = Set.of("csv", "xlsx", "xls", "txt", "pdf", "docx");

    private static final String REF_CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
    private static final DateTimeFormatter REF_DATE = DateTimeFormatter.ofPattern("yyMMdd");
    private static final ZoneId CHENNAI = ZoneId.of("Asia/Kolkata");

    private final QuoteRequestRepository quotes;
    private final ProductRepository products;
    private final GiftKitRepository kits;
    private final FileStorage storage;
    private final NotificationService notifications;
    private final SecureRandom random = new SecureRandom();

    public QuoteService(QuoteRequestRepository quotes, ProductRepository products, GiftKitRepository kits,
                        FileStorage storage, NotificationService notifications) {
        this.quotes = quotes;
        this.products = products;
        this.kits = kits;
        this.storage = storage;
        this.notifications = notifications;
    }

    @Transactional
    public QuoteRequest submit(QuoteSubmission s, MultipartFile logo, MultipartFile names) {
        List<QuoteSubmission.Item> items = s.items() == null ? List.of() : s.items();
        if (items.isEmpty() && (s.message() == null || s.message().isBlank())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Add at least one product or kit, or describe your requirement in the message.");
        }

        var q = new QuoteRequest();
        q.setReference(newReference());
        q.setCompanyName(s.companyName().trim());
        q.setContactName(s.contactName().trim());
        q.setDesignation(trimToNull(s.designation()));
        q.setEmail(s.email().trim());
        q.setPhone(s.phone().trim());
        q.setBudgetPerUnit(trimToNull(s.budgetPerUnit()));
        q.setDeliveryDate(s.deliveryDate());
        q.setDeliveryLocation(trimToNull(s.deliveryLocation()));
        q.setPersonalization(trimToNull(s.personalization()));
        q.setBrandColours(trimToNull(s.brandColours()));
        q.setMessage(trimToNull(s.message()));
        for (var item : items) {
            q.getItems().add(new QuoteItem(item.type(), item.slug(), lookupName(item), item.quantity()));
        }

        String folder = "quotes/" + q.getReference();
        if (logo != null && !logo.isEmpty()) {
            q.setLogoFile(storage.store(logo, folder, LOGO_TYPES));
            q.setLogoOriginalName(safeName(logo.getOriginalFilename()));
        }
        if (names != null && !names.isEmpty()) {
            q.setNamesFile(storage.store(names, folder, NAMES_TYPES));
            q.setNamesOriginalName(safeName(names.getOriginalFilename()));
        }

        QuoteRequest saved = quotes.save(q);
        notifications.quoteReceived(QuoteDto.from(saved));
        return saved;
    }

    private String lookupName(QuoteSubmission.Item item) {
        var name = "KIT".equals(item.type())
                ? kits.findBySlugAndActiveTrue(item.slug()).map(k -> k.getName())
                : products.findBySlugAndActiveTrue(item.slug()).map(p -> p.getName());
        return name.orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST,
                "Unknown item: " + item.slug()));
    }

    private String newReference() {
        String date = LocalDate.now(CHENNAI).format(REF_DATE);
        for (int attempt = 0; attempt < 10; attempt++) {
            var sb = new StringBuilder("Q").append(date).append('-');
            for (int i = 0; i < 4; i++) sb.append(REF_CHARS.charAt(random.nextInt(REF_CHARS.length())));
            if (!quotes.existsByReference(sb.toString())) return sb.toString();
        }
        throw new IllegalStateException("Could not generate a unique quote reference");
    }

    private static String trimToNull(String v) {
        return v == null || v.isBlank() ? null : v.trim();
    }

    private static String safeName(String original) {
        if (original == null) return "file";
        String base = original.replace('\\', '/');
        base = base.substring(base.lastIndexOf('/') + 1).replaceAll("[\\r\\n\"]", "_");
        return base.length() > 200 ? base.substring(base.length() - 200) : base;
    }
}

package com.giftshop.admin;

import com.giftshop.catalog.*;
import com.giftshop.quote.*;
import com.giftshop.storage.FileStorage;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Size;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.springframework.core.io.Resource;
import org.springframework.http.*;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private static final Set<String> IMAGE_TYPES = Set.of("png", "jpg", "jpeg", "webp");

    private final QuoteRequestRepository quotes;
    private final ProductRepository products;
    private final GiftKitRepository kits;
    private final FileStorage storage;

    public AdminController(QuoteRequestRepository quotes, ProductRepository products, GiftKitRepository kits,
                           FileStorage storage) {
        this.quotes = quotes;
        this.products = products;
        this.kits = kits;
        this.storage = storage;
    }

    /** Used by the admin login screen to check credentials. */
    @GetMapping("/me")
    public Map<String, String> me(java.security.Principal principal) {
        return Map.of("username", principal.getName());
    }

    // ---- Quotes ----

    @GetMapping("/quotes")
    @Transactional(readOnly = true)
    public List<QuoteDto> quotes(@RequestParam(required = false) QuoteStatus status) {
        var list = status == null ? quotes.findAllByOrderByCreatedAtDesc()
                : quotes.findByStatusOrderByCreatedAtDesc(status);
        return list.stream().map(QuoteDto::from).toList();
    }

    @GetMapping("/quotes/{id}")
    @Transactional(readOnly = true)
    public QuoteDto quote(@PathVariable long id) {
        return QuoteDto.from(findQuote(id));
    }

    public record QuoteUpdate(QuoteStatus status, @Size(max = 10000) String adminNotes) {}

    @PatchMapping("/quotes/{id}")
    @Transactional
    public QuoteDto updateQuote(@PathVariable long id, @Valid @RequestBody QuoteUpdate update) {
        var q = findQuote(id);
        if (update.status() != null) q.setStatus(update.status());
        if (update.adminNotes() != null) q.setAdminNotes(update.adminNotes());
        return QuoteDto.from(quotes.saveAndFlush(q));
    }

    @GetMapping("/quotes/{id}/files/{kind:logo|names}")
    @Transactional(readOnly = true)
    public ResponseEntity<Resource> quoteFile(@PathVariable long id, @PathVariable String kind) {
        var q = findQuote(id);
        String path = "logo".equals(kind) ? q.getLogoFile() : q.getNamesFile();
        String name = "logo".equals(kind) ? q.getLogoOriginalName() : q.getNamesOriginalName();
        if (path == null) throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        // Always a download, never rendered inline (uploads such as SVG could contain script).
        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_OCTET_STREAM)
                .header(HttpHeaders.CONTENT_DISPOSITION, ContentDisposition.attachment().filename(name,
                        java.nio.charset.StandardCharsets.UTF_8).build().toString())
                .header("X-Content-Type-Options", "nosniff")
                .body(storage.load(path));
    }

    private QuoteRequest findQuote(long id) {
        return quotes.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    // ---- Products ----

    @GetMapping("/products")
    public List<ProductDto> products() {
        return products.findAllByOrderBySortOrderAscNameAsc().stream().map(ProductDto::from).toList();
    }

    @PostMapping("/products")
    @ResponseStatus(HttpStatus.CREATED)
    public ProductDto createProduct(@Valid @RequestBody ProductDto dto) {
        if (products.findBySlug(dto.slug()).isPresent()) throw conflict(dto.slug());
        return ProductDto.from(products.save(dto.applyTo(new Product())));
    }

    @PutMapping("/products/{id}")
    public ProductDto updateProduct(@PathVariable long id, @Valid @RequestBody ProductDto dto) {
        var p = products.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
        products.findBySlug(dto.slug()).filter(o -> !o.getId().equals(id)).ifPresent(o -> { throw conflict(dto.slug()); });
        return ProductDto.from(products.save(dto.applyTo(p)));
    }

    @DeleteMapping("/products/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteProduct(@PathVariable long id) {
        products.deleteById(id);
    }

    // ---- Kits ----

    @GetMapping("/kits")
    public List<GiftKitDto> kits() {
        return kits.findAllByOrderBySortOrderAscNameAsc().stream().map(GiftKitDto::from).toList();
    }

    @PostMapping("/kits")
    @ResponseStatus(HttpStatus.CREATED)
    public GiftKitDto createKit(@Valid @RequestBody GiftKitDto dto) {
        if (kits.findBySlug(dto.slug()).isPresent()) throw conflict(dto.slug());
        return GiftKitDto.from(kits.save(dto.applyTo(new GiftKit())));
    }

    @PutMapping("/kits/{id}")
    public GiftKitDto updateKit(@PathVariable long id, @Valid @RequestBody GiftKitDto dto) {
        var k = kits.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
        kits.findBySlug(dto.slug()).filter(o -> !o.getId().equals(id)).ifPresent(o -> { throw conflict(dto.slug()); });
        return GiftKitDto.from(kits.save(dto.applyTo(k)));
    }

    @DeleteMapping("/kits/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteKit(@PathVariable long id) {
        kits.deleteById(id);
    }

    // ---- Images ----

    @PostMapping(value = "/images", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, String> uploadImage(@RequestPart("file") MultipartFile file) {
        String relative = storage.store(file, "images", IMAGE_TYPES);
        return Map.of("url", "/api/" + relative);
    }

    private static ResponseStatusException conflict(String slug) {
        return new ResponseStatusException(HttpStatus.CONFLICT, "Slug already in use: " + slug);
    }
}

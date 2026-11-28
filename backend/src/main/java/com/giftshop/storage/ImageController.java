package com.giftshop.storage;

import java.time.Duration;
import org.springframework.core.io.Resource;
import org.springframework.http.CacheControl;
import org.springframework.http.MediaType;
import org.springframework.http.MediaTypeFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/** Public product images uploaded through the admin panel. */
@RestController
public class ImageController {

    private final FileStorage storage;

    public ImageController(FileStorage storage) {
        this.storage = storage;
    }

    @GetMapping("/api/images/{name:[a-f0-9-]+\\.(?:png|jpg|jpeg|webp)}")
    public ResponseEntity<Resource> image(@PathVariable String name) {
        Resource file = storage.load("images/" + name);
        return ResponseEntity.ok()
                .contentType(MediaTypeFactory.getMediaType(name).orElse(MediaType.APPLICATION_OCTET_STREAM))
                .cacheControl(CacheControl.maxAge(Duration.ofDays(30)).cachePublic())
                .body(file);
    }
}

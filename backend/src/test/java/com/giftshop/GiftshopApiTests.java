package com.giftshop;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import com.giftshop.quote.QuoteRequestRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.RequestPostProcessor;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.httpBasic;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class GiftshopApiTests {

    @Autowired MockMvc mvc;
    @Autowired QuoteRequestRepository quotes;

    private static final RequestPostProcessor ADMIN = httpBasic("admin", "test-pass");

    private static MockMultipartFile json(String body) {
        return new MockMultipartFile("quote", "", MediaType.APPLICATION_JSON_VALUE, body.getBytes());
    }

    private static final String VALID = """
            {"companyName":"Acme Tech","contactName":"Priya","email":"hr@acme.example","phone":"+91 98765 43210",
             "budgetPerUnit":"₹800–₹1,200","items":[{"type":"KIT","slug":"premium-welcome-kit","quantity":100},
             {"type":"PRODUCT","slug":"metal-pen","quantity":50}]}""";

    @Test
    void catalogueIsSeeded() throws Exception {
        mvc.perform(get("/api/kits")).andExpect(status().isOk())
                .andExpect(jsonPath("$[0].slug").value("starter-welcome-kit"))
                .andExpect(jsonPath("$[0].contents", hasSize(4)))
                .andExpect(jsonPath("$[0].imageUrl").value("/samples/starter-welcome-kit.svg"));
        mvc.perform(get("/api/products").param("category", "DRINKWARE")).andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(3)));
        mvc.perform(get("/api/products/no-such")).andExpect(status().isNotFound());
    }

    @Test
    void submitQuoteWithLogoThenAdminSeesAndUpdatesIt() throws Exception {
        var logo = new MockMultipartFile("logo", "acme logo.png", "image/png", new byte[]{1, 2, 3});
        mvc.perform(multipart("/api/quotes").file(json(VALID)).file(logo))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.reference", startsWith("Q")));

        var saved = quotes.findAllByOrderByCreatedAtDesc().getFirst();
        mvc.perform(get("/api/admin/quotes")).andExpect(status().isUnauthorized())
                .andExpect(header().doesNotExist("WWW-Authenticate"));
        mvc.perform(get("/api/admin/quotes/" + saved.getId()).with(ADMIN)).andExpect(status().isOk())
                .andExpect(jsonPath("$.items[0].name").value("Premium Welcome Kit"))
                .andExpect(jsonPath("$.totalQuantity").value(150))
                .andExpect(jsonPath("$.logoOriginalName").value("acme logo.png"));
        mvc.perform(get("/api/admin/quotes/" + saved.getId() + "/files/logo").with(ADMIN))
                .andExpect(status().isOk())
                .andExpect(header().string("Content-Disposition", containsString("attachment")));
        mvc.perform(patch("/api/admin/quotes/" + saved.getId()).with(ADMIN)
                        .contentType(MediaType.APPLICATION_JSON).content("{\"status\":\"QUOTED\",\"adminNotes\":\"Sent PDF\"}"))
                .andExpect(status().isOk()).andExpect(jsonPath("$.status").value("QUOTED"));
    }

    @Test
    void rejectsBadInput() throws Exception {
        mvc.perform(multipart("/api/quotes").file(json(VALID.replace("hr@acme.example", "not-an-email"))))
                .andExpect(status().isBadRequest()).andExpect(jsonPath("$.error", containsString("email")));
        mvc.perform(multipart("/api/quotes").file(json(VALID.replace("metal-pen", "unknown-item"))))
                .andExpect(status().isBadRequest());
        var exe = new MockMultipartFile("logo", "virus.exe", "application/octet-stream", new byte[]{1});
        mvc.perform(multipart("/api/quotes").file(json(VALID)).file(exe)).andExpect(status().isBadRequest());
    }

    @Test
    void honeypotSubmissionIsNotStored() throws Exception {
        long before = quotes.count();
        mvc.perform(multipart("/api/quotes").file(json(VALID.replace("{\"companyName\"", "{\"website\":\"spam.example\",\"companyName\""))))
                .andExpect(status().isCreated());
        org.junit.jupiter.api.Assertions.assertEquals(before, quotes.count());
    }

    @Test
    void adminCanCreateProduct() throws Exception {
        String body = """
                {"slug":"bamboo-pen","name":"Bamboo Pen","category":"STATIONERY","shortDescription":"Eco pen",
                 "startingPrice":69,"minOrderQty":100,"leadTimeDays":7,"customizationOptions":["Logo"],
                 "featured":false,"active":true,"sortOrder":20}""";
        mvc.perform(post("/api/admin/products").with(ADMIN).contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isCreated());
        mvc.perform(post("/api/admin/products").with(ADMIN).contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isConflict());
        mvc.perform(get("/api/products/bamboo-pen")).andExpect(status().isOk());
    }
}

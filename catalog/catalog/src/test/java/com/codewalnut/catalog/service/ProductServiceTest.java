
package com.codewalnut.catalog.service;


import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.ResponseEntity;

import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;

@ExtendWith(MockitoExtension.class)
class ProductServiceTest {

    @InjectMocks
    private ProductService productService;

    private void assertBadRequest(
            String q, String category, int page, int size,
            String expectedError
    ) {
        ResponseEntity<?> response =
                productService.search(q, category, page, size);

        assertEquals(400, response.getStatusCode().value());

        assertNotNull(response.getBody());
        assertInstanceOf(Map.class, response.getBody());

        Map<?, ?> body = (Map<?, ?>) response.getBody();

        assertEquals(expectedError, body.get("error"));
    }

    @Test
    void shouldRejectQueryLongerThan80Characters() {
        assertBadRequest(
                "a".repeat(81), "", 0, 20,
                "Query cannot exceed 80 characters"
        );
    }

    @Test
    void shouldRejectInvalidCategory() {
        assertBadRequest(
                "alpha", "TO", 0, 20,
                "Invalid category"
        );
    }

    @Test
    void shouldRejectNegativePage() {
        assertBadRequest(
                "alpha", "TOOLS", -1, 20,
                "Page must be between 0 and 1000"
        );
    }

    @Test
    void shouldRejectPageGreaterThan1000() {
        assertBadRequest(
                "alpha", "TOOLS", 1001, 20,
                "Page must be between 0 and 1000"
        );
    }

    @Test
    void shouldRejectZeroSize() {
        assertBadRequest(
                "alpha", "TOOLS", 0, 0,
                "Size must be between 1 and 100"
        );
    }

    @Test
    void shouldRejectSizeGreaterThan100() {
        assertBadRequest(
                "alpha", "TOOLS", 0, 101,
                "Size must be between 1 and 100"
        );
    }
}

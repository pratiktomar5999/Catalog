
package com.codewalnut.catalog.service;

import com.codewalnut.catalog.dto.ProductResponse;
import com.codewalnut.catalog.dto.SearchResponse;

import com.codewalnut.catalog.entity.Product;

import org.springframework.data.domain.Sort;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.regex.Pattern;

@Service
public class ProductService {

        private final MongoTemplate mongoTemplate;

        private static final List<String> CATEGORIES = List.of("TOOLS", "OFFICE", "ELECTRONICS");

        public ProductService(MongoTemplate mongoTemplate) {
                this.mongoTemplate = mongoTemplate;
        }

        public ResponseEntity<?> search(String q,String category,int page,int size) {

                try{
                        validateInput(q, category, page, size);
                        String normalizedQuery = q == null ? "" : q.trim().toLowerCase(Locale.ROOT);
                        String normalizedCategory = category == null ? "" : category.trim();
                        Query query = new Query();
                        query.addCriteria(Criteria.where("active").is(true));
                        if (!normalizedQuery.isEmpty()) {
                                String prefix = "^" + Pattern.quote(normalizedQuery);
                                query.addCriteria(Criteria.where("nameKey").regex(prefix));
                        }
                        if (!normalizedCategory.isEmpty()) {
                                query.addCriteria( Criteria.where("category").is(normalizedCategory));
                        }

                        long total = mongoTemplate.count(query,Product.class);
                        query.with(Sort.by(Sort.Order.asc("nameKey"),Sort.Order.asc("_id")));
                        query.skip((long) page * size);
                        query.limit(size);

                        List<Product> products = mongoTemplate.find(query, Product.class);
                        List<ProductResponse> items = products.stream()
                                .map(product -> ProductResponse.builder()
                                        .id(product.getId())
                                        .name(product.getName())
                                        .category(product.getCategory())
                                        .priceCents(product.getPriceCents())
                                        .build())
                                .toList();

                        long totalPages = total == 0 ? 0 : (total + size - 1) / size;

                        SearchResponse response = new SearchResponse(
                                        items,
                                        page,
                                        size,
                                        total,
                                        totalPages);

                        return ResponseEntity.ok(response);
                } catch (IllegalArgumentException ex) {
                        return ResponseEntity.badRequest().body(Map.of("error", ex.getMessage()));
                }

        }

        private void validateInput(String q, String category, int page, int size) {
                //Sanitizing input
                String normalizedQuery = q == null? "": q.trim();

                if (normalizedQuery.length() > 80) {
                        throw new IllegalArgumentException("Query cannot exceed 80 characters");
                }
                if (page < 0 || page > 1000) {
                        throw new IllegalArgumentException("Page must be between 0 and 1000");
                }
                // Validate size
                if (size < 1 || size > 100) {
                        throw new IllegalArgumentException("Size must be between 1 and 100");
                }
                String normalizedCategory = category == null? "": category.trim();
                if (!normalizedCategory.isEmpty()&& !CATEGORIES.contains(normalizedCategory)) {
                        throw new IllegalArgumentException("Invalid category");
                }
        }
}

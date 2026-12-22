
package com.codewalnut.catalog.dto;

import com.codewalnut.catalog.entity.Product;

public class ProductResponse {

    private String id;
    private String name;
    private String category;
    private Integer priceCents;

    // Private constructor
    private ProductResponse(Builder builder) {
        this.id = builder.id;
        this.name = builder.name;
        this.category = builder.category;
        this.priceCents = builder.priceCents;
    }

    // Static builder method
    public static Builder builder() {
        return new Builder();
    }

    // Convert Product to SearchResponse
    public static ProductResponse from(Product product) {
        return ProductResponse.builder()
                .id(product.getId())
                .name(product.getName())
                .category(product.getCategory())
                .priceCents(product.getPriceCents())
                .build();
    }

    // Getters
    public String getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getCategory() {
        return category;
    }

    public Integer getPriceCents() {
        return priceCents;
    }

    // Builder class
    public static class Builder {

        private String id;
        private String name;
        private String category;
        private Integer priceCents;

        public Builder id(String id) {
            this.id = id;
            return this;
        }

        public Builder name(String name) {
            this.name = name;
            return this;
        }

        public Builder category(String category) {
            this.category = category;
            return this;
        }

        public Builder priceCents(Integer priceCents) {
            this.priceCents = priceCents;
            return this;
        }

        public ProductResponse build() {
            return new ProductResponse(this);
        }
    }
}

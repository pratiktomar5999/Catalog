
package com.codewalnut.catalog.util;

import com.codewalnut.catalog.entity.Product;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Query;

import java.util.ArrayList;
import java.util.List;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedProducts(MongoTemplate mongoTemplate) {

        return args -> {

            if (mongoTemplate.count(
                    new Query(), Product.class) > 0) {
                System.out.println("Products already seeded");
                return;
            }

            List<Product> products = new ArrayList<>();

            add(products, "FIX-001", "Alpha Drill",
                    "TOOLS", 10000, true);

            add(products, "FIX-002", "Alpha Drill",
                    "TOOLS", 12000, true);

            add(products, "FIX-003", "Alpha Driver",
                    "TOOLS", 8500, true);

            add(products, "FIX-004", "Alpha Hidden",
                    "TOOLS", 5000, false);

            add(products, "FIX-005", "A+B Adapter",
                    "ELECTRONICS", 2500, true);

            add(products, "FIX-006", "AB Adapter",
                    "ELECTRONICS", 3000, true);

            add(products, "FIX-007", "Alpha Notebook",
                    "OFFICE", 1500, true);

            String[] categories = {
                    "TOOLS", "OFFICE", "ELECTRONICS"
            };

            for (int i = 1; i <= 50000; i++) {

                String name = String.format("Item %05d", i);

                add(
                        products,
                        String.format("ITEM-%05d", i),
                        name,
                        categories[i % 3],
                        1000 + (i % 10000),
                        true
                );
            }

            // Insert in batches to avoid a large single operation.
            for (int start = 0; start < products.size(); start += 1000) {

                int end = Math.min(start + 1000, products.size());

                mongoTemplate.insert(
                        products.subList(start, end),
                        Product.class
                );
            }

            System.out.println(
                    "Seeded " + products.size() + " products"
            );
        };
    }

    private void add(
            List<Product> products,
            String id,
            String name,
            String category,
            int price,
            boolean active
    ) {

        Product product = new Product();

        product.setId(id);
        product.setName(name);
        product.setNameKey(name.toLowerCase(java.util.Locale.ROOT));
        product.setCategory(category);
        product.setPriceCents(price);
        product.setActive(active);

        products.add(product);
    }
}

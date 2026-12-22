
package com.codewalnut.catalog.repo;

import com.codewalnut.catalog.entity.Product;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface ProductRepo
        extends MongoRepository<Product, String> {
}
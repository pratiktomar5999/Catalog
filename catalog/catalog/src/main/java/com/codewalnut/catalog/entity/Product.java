
package com.codewalnut.catalog.entity;


import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.CompoundIndex;
import org.springframework.data.mongodb.core.index.CompoundIndexes;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "products")
@CompoundIndexes({

    @CompoundIndex(
        name = "active_nameKey_id_idx",
        def = "{'active': 1, 'nameKey': 1, '_id': 1}"
    ),

    @CompoundIndex(
        name = "active_category_nameKey_id_idx",
        def = "{'active': 1, 'category': 1, 'nameKey': 1, '_id': 1}"
    )

})
public class Product {

    @Id
    private String id;
    private String name;
    private String nameKey;
    private String category;
    private Integer priceCents;
    private Boolean active;

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getNameKey() {
        return nameKey;
    }

    public void setNameKey(String nameKey) {
        this.nameKey = nameKey;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public Integer getPriceCents() {
        return priceCents;
    }

    public void setPriceCents(Integer priceCents) {
        this.priceCents = priceCents;
    }

    public Boolean getActive() {
        return active;
    }

    public void setActive(Boolean active) {
        this.active = active;
    }

}

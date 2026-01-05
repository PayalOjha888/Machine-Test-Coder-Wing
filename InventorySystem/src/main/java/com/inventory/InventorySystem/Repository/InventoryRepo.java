package com.inventory.InventorySystem.Repository;

import com.inventory.InventorySystem.Model.InventoryData;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface InventoryRepo extends JpaRepository<InventoryData, Integer> {

}

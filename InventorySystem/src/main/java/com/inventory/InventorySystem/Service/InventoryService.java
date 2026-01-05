package com.inventory.InventorySystem.Service;

import com.inventory.InventorySystem.Model.InventoryData;
import com.inventory.InventorySystem.Repository.InventoryRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.List;
import java.util.Optional;

@Service
public class InventoryService {

    @Autowired
    private InventoryRepo repo;

    public List<InventoryData> getData() {
        return repo.findAll();
    }

    public ResponseEntity<String> addItem(InventoryData data) {

        try{
            repo.save(data);
        } catch (Exception e) {
            return new ResponseEntity<>("Data not found", HttpStatus.NOT_MODIFIED);
        }
        return new ResponseEntity<>("Added!", HttpStatus.OK);
    }

    public ResponseEntity<String> updateDataById(Integer id, InventoryData data) {
        try{
            Optional<InventoryData> data1 = repo.findById(id);
            InventoryData data2 = data1.get();
            data2.setItemName(data.getItemName());
            data2.setItemPrice(data.getItemPrice());
            data2.setRemainingItems(data.getRemainingItems());
            repo.save(data2);
            return new ResponseEntity<>("Changes made successfully!", HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>("Error in updation!", HttpStatus.NOT_MODIFIED);
        }
    }

    public ResponseEntity<String> removeItem(Integer id) {
        try {
            repo.deleteById(id);
            return new ResponseEntity<>("Item deleted successfully!", HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>("Item not found", HttpStatus.NOT_FOUND);
        }
    }

    public InventoryData getItem(Integer id) {
        Optional<InventoryData> data = repo.findById(id);
        return data.get();
    }
}

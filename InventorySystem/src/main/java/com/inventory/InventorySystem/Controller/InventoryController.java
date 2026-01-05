package com.inventory.InventorySystem.Controller;

import com.inventory.InventorySystem.Model.InventoryData;
import com.inventory.InventorySystem.Service.InventoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin("http://localhost:3000")
public class InventoryController {

    @Autowired
    private InventoryService service;

    @GetMapping("/viewAll")
    public List<InventoryData> getAllItems(){
        return service.getData();
    }


    @GetMapping("/viewItem/{id}")
    public InventoryData getItem(@PathVariable Integer id){
        return service.getItem(id);
    }

    @PostMapping("/addItem")
    public ResponseEntity<String> addItem(@RequestBody InventoryData data){
        return service.addItem(data);
    }

    @PutMapping("/updateItem/{id}")
    public ResponseEntity<String> UpdateData(@PathVariable Integer id, @RequestBody InventoryData data){
        return service.updateDataById(id, data);
    }

    @DeleteMapping("/deleteItem/{id}")
    public ResponseEntity<String> getAllItems(@PathVariable Integer id){
        return service.removeItem(id);
    }

}

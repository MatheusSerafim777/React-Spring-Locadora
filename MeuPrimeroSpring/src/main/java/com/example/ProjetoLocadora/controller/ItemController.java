package com.example.ProjetoLocadora.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.ProjetoLocadora.exceptions.NotFoundException;
import com.example.ProjetoLocadora.model.Item;
import com.example.ProjetoLocadora.service.ItemService;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

@CrossOrigin(origins = "*", allowedHeaders = "*")
@RestController
@RequestMapping("/api/item")
public class ItemController {
  
  //@Autowired substitui o construtor
  private final ItemService itemService;

  public ItemController(ItemService itemService){
    this.itemService = itemService;
  }

  @GetMapping
  public List<Item> listarItem() {
      return itemService.listarItem();
  }

  @GetMapping("/{id}")
  public ResponseEntity<?> buscarItem(@PathVariable long id) {
      try{
        Item Item = itemService.buscarPorId(id);
        return ResponseEntity.ok(Item);
      }catch(NotFoundException e){
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
      }
  }
  
  @PostMapping
  public Item inserirItem(@RequestBody Item Item) {
      return itemService.inserirItem(Item);
  }

  @PutMapping("/{id}")
  public ResponseEntity<?> editarItem(@PathVariable long id, @RequestBody Item itemAtualizado) {
    try {
      Item item = itemService.editarItem(id, itemAtualizado);
      return ResponseEntity.ok(item);
    } catch (NotFoundException e) {
      return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
    }
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> excluirItem(@PathVariable long id) {
    itemService.deletarItem(id);
      return ResponseEntity.noContent().build();
  }
  

}

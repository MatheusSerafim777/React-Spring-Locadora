package com.example.ProjetoLocadora.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.ProjetoLocadora.exceptions.NotFoundException;
import com.example.ProjetoLocadora.model.Classe;
import com.example.ProjetoLocadora.service.ClasseService;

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
@RequestMapping("/api/classe")
public class ClasseController {
  
  //@Autowired substitui o construtor
  private final ClasseService classeService;

  public ClasseController(ClasseService classeService){
    this.classeService = classeService;
  }

  @GetMapping
  public List<Classe> listarClasse() {
      return classeService.listarClasse();
  }

  @GetMapping("/{id}")
  public ResponseEntity<?> buscarClasse(@PathVariable long id) {
      try{
        Classe Classe = classeService.buscarPorId(id);
        return ResponseEntity.ok(Classe);
      }catch(NotFoundException e){
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
      }
  }
  
  @PostMapping
  public Classe inserirClasse(@RequestBody Classe Classe) {
      return classeService.inserirClasse(Classe);
  }

  @PutMapping("/{id}")
  public ResponseEntity<?> editarClasse(@PathVariable long id, @RequestBody Classe classeAtualizado) {
    try {
      Classe classe = classeService.editarClasse(id, classeAtualizado);
      return ResponseEntity.ok(classe);
    } catch (NotFoundException e) {
      return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
    }
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> excluirClasse(@PathVariable long id) {
    classeService.deletarClasse(id);
      return ResponseEntity.noContent().build();
  }
  

}

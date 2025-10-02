package com.example.ProjetoLocadora.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.ProjetoLocadora.exceptions.NotFoundException;
import com.example.ProjetoLocadora.model.Diretor;
import com.example.ProjetoLocadora.service.DiretorService;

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
@RequestMapping("/api/diretor")
public class DiretorController {
  
  //@Autowired substitui o construtor
  private final DiretorService diretorService;

  public DiretorController(DiretorService diretorService){
    this.diretorService = diretorService;
  }

  @GetMapping
  public List<Diretor> listarDiretor() {
      return diretorService.listarDiretor();
  }

  @GetMapping("/{id}")
  public ResponseEntity<?> buscarDiretor(@PathVariable long id) {
      try{
        Diretor diretor = diretorService.buscarPorId(id);
        return ResponseEntity.ok(diretor);
      }catch(NotFoundException e){
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
      }
  }
  
  @PostMapping
  public Diretor inserirDiretor(@RequestBody Diretor diretor) {
      return diretorService.inserirDiretor(diretor);
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> excluirDiretor(@PathVariable long id) {
      diretorService.deletarDiretor(id);
      return ResponseEntity.noContent().build();
  }
  
  @PutMapping("/{id}")
  public ResponseEntity<?> editarDiretor(@PathVariable long id, @RequestBody Diretor diretorAtualizado) {
    try {
      Diretor diretor = diretorService.editarDiretor(id, diretorAtualizado);
      return ResponseEntity.ok(diretor);
    } catch (NotFoundException e) {
      return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
    }
  }

}

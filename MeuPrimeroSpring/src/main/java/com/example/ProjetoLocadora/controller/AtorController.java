package com.example.ProjetoLocadora.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.ProjetoLocadora.exceptions.NotFoundException;
import com.example.ProjetoLocadora.model.Ator;
import com.example.ProjetoLocadora.service.AtorService;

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
@RequestMapping("/api/ator")
public class AtorController {

  // @Autowired substitui o construtor
  private final AtorService atorService;

  public AtorController(AtorService atorService) {
    this.atorService = atorService;
  }

  @GetMapping
  public List<Ator> listarAtores() {
    return atorService.listarAtores();
  }

  @GetMapping("/{id}")
  public ResponseEntity<?> buscarAtor(@PathVariable long id) {
    try {
      Ator ator = atorService.buscarPorId(id);
      return ResponseEntity.ok(ator);
    } catch (NotFoundException e) {
      return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
    }
  }

  @PostMapping
  public Ator inserirAtor(@RequestBody Ator ator) {
    return atorService.inserirAtor(ator);
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> excluirAtor(@PathVariable long id) {
    atorService.deletarAtor(id);
    return ResponseEntity.noContent().build();
  }

  @PutMapping("/{id}")
  public ResponseEntity<?> atualizarAtor(@PathVariable long id, @RequestBody Ator atorAtualizado) {
    try {
      Ator ator = atorService.atualizarAtor(id, atorAtualizado);
      return ResponseEntity.ok(ator);
    } catch (NotFoundException e) {
      return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
    }
  }
  
  @GetMapping("/{id}/titulos")
  public ResponseEntity<?> buscarTitulosDoAtor(@PathVariable long id) {
    try {
      Ator ator = atorService.buscarPorId(id);
      return ResponseEntity.ok(ator.getTitulos());
    } catch (NotFoundException e) {
      return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
    }
  }

}

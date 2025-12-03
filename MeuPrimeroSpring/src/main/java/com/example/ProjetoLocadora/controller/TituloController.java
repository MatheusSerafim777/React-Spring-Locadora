package com.example.ProjetoLocadora.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.ProjetoLocadora.exceptions.NotFoundException;
import com.example.ProjetoLocadora.model.Titulo;
import com.example.ProjetoLocadora.service.TituloService;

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
@RequestMapping("/api/titulo")
public class TituloController {
  
  private final TituloService tituloService;

  public TituloController(TituloService tituloService){
    this.tituloService = tituloService;
  }

  @GetMapping
  public List<Titulo> listarTitulo() {
      return tituloService.listarTitulo();
  }

  @GetMapping("/{id}")
  public ResponseEntity<?> buscarTitulo(@PathVariable long id) {
      try{
        Titulo titulo = tituloService.buscarPorId(id);
        return ResponseEntity.ok(titulo);
      }catch(NotFoundException e){
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
      }
  }
  
  @PostMapping
  public Titulo inserirTitulo(@RequestBody Titulo titulo) {
      return tituloService.inserirTitulo(titulo);
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> excluirTitulo(@PathVariable long id) {
      tituloService.deletarTitulo(id);
      return ResponseEntity.noContent().build();
  }
  
  @PutMapping("/{id}")
  public ResponseEntity<?> editarTitulo(@PathVariable long id, @RequestBody Titulo tituloAtualizado) {
    try {
      Titulo titulo = tituloService.editarTitulo(id, tituloAtualizado);
      return ResponseEntity.ok(titulo);
    } catch (NotFoundException e) {
      return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
    }
  }
  
  @PostMapping("/{tituloId}/ator/{atorId}")
  public ResponseEntity<?> adicionarAtorAoTitulo(@PathVariable Long tituloId, @PathVariable Long atorId) {
    try {
      Titulo titulo = tituloService.adicionarAtorAoTitulo(tituloId, atorId);
      return ResponseEntity.ok(titulo);
    } catch (NotFoundException e) {
      return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
    }
  }

  @PostMapping("/{tituloId}/diretor/{diretorId}")
  public ResponseEntity<?> adicionarDiretorAoTitulo(@PathVariable Long tituloId, @PathVariable Long diretorId) {
    try {
      Titulo titulo = tituloService.adicionarDiretorAoTitulo(tituloId, diretorId);
      return ResponseEntity.ok(titulo);
    } catch (NotFoundException e) {
      return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
    }
  }

  @PostMapping("/{tituloId}/classe/{classeId}")
  public ResponseEntity<?> adicionarClasseAoTitulo(@PathVariable Long tituloId, @PathVariable Long classeId) {
    try {
      Titulo titulo = tituloService.adicionarClasseAoTitulo(tituloId, classeId);
      return ResponseEntity.ok(titulo);
    } catch (NotFoundException e) {
      return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
    }
  }
  
  @DeleteMapping("/{tituloId}/ator/{atorId}")
  public ResponseEntity<?> removerAtorDoTitulo(@PathVariable Long tituloId, @PathVariable Long atorId) {
    try {
      Titulo titulo = tituloService.removerAtorDoTitulo(tituloId, atorId);
      return ResponseEntity.ok(titulo);
    } catch (NotFoundException e) {
      return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
    }
  }

  // Caso de uso: Consultar por Nome
  @GetMapping("/consultar/nome/{nome}")
  public ResponseEntity<?> consultarPorNome(@PathVariable String nome) {
    try {
      Titulo titulo = tituloService.consultarPorNome(nome);
      return ResponseEntity.ok(titulo);
    } catch (NotFoundException e) {
      return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
    }
  }
  
  // Busca parcial por nome
  @GetMapping("/buscar/nome/{nome}")
  public ResponseEntity<?> buscarPorNomeParcial(@PathVariable String nome) {
    try {
      List<Titulo> titulos = tituloService.buscarPorNomeParcial(nome);
      return ResponseEntity.ok(titulos);
    } catch (NotFoundException e) {
      return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
    }
  }

  // Caso de uso: Consultar por Categoria
  @GetMapping("/consultar/categoria/{categoria}")
  public ResponseEntity<?> consultarPorCategoria(@PathVariable String categoria) {
    try {
      List<Titulo> titulos = tituloService.consultarPorCategoria(categoria);
      return ResponseEntity.ok(titulos);
    } catch (NotFoundException e) {
      return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
    }
  }

  // Caso de uso: Consultar por Ator (ID)
  @GetMapping("/consultar/ator/{atorId}")
  public ResponseEntity<?> consultarPorAtor(@PathVariable Long atorId) {
    try {
      List<Titulo> titulos = tituloService.consultarPorAtor(atorId);
      return ResponseEntity.ok(titulos);
    } catch (NotFoundException e) {
      return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
    }
  }
  
  // Caso de uso: Consultar por Nome do Ator
  @GetMapping("/consultar/ator/nome/{nomeAtor}")
  public ResponseEntity<?> consultarPorNomeAtor(@PathVariable String nomeAtor) {
    try {
      List<Titulo> titulos = tituloService.consultarPorNomeAtor(nomeAtor);
      return ResponseEntity.ok(titulos);
    } catch (NotFoundException e) {
      return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
    }
  }
  
  // Obter quantidade de fitas disponíveis
  @GetMapping("/{tituloId}/fitas-disponiveis")
  public ResponseEntity<?> obterQuantidadeFitasDisponiveis(@PathVariable Long tituloId) {
    try {
      long quantidade = tituloService.obterQuantidadeFitasDisponiveis(tituloId);
      return ResponseEntity.ok(quantidade);
    } catch (NotFoundException e) {
      return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
    }
  }

}

package com.example.ProjetoLocadora.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.ProjetoLocadora.model.Cliente;
import com.example.ProjetoLocadora.model.Socio;
import com.example.ProjetoLocadora.model.Dependente;
import com.example.ProjetoLocadora.service.ClienteService;

@CrossOrigin(origins = "*", allowedHeaders = "*")
@RestController
@RequestMapping("/api/cliente")
public class ClienteController {
  
  //@Autowired substitui o construtor
  private final ClienteService clienteService;

  public ClienteController(ClienteService clienteService){
    this.clienteService = clienteService;
  }

  @GetMapping("/socios")
  public ResponseEntity<List<Socio>> listarSocios() {
    return ResponseEntity.ok(clienteService.listarSocios());
  }

  @GetMapping("/dependentes")
  public ResponseEntity<List<Dependente>> listarDependentes() {
    return ResponseEntity.ok(clienteService.listarDependentes());
  }

  @GetMapping("/{id}")
  public ResponseEntity<Cliente> buscarClientePorId(@PathVariable Long id) {
    return ResponseEntity.ok(clienteService.buscarPorId(id));
  }

  @PostMapping("/socio")
  public ResponseEntity<Cliente> inserirSocio(@RequestBody Socio socio) {
    Cliente clienteCriado = clienteService.inserirCliente(socio);
    return ResponseEntity.status(HttpStatus.CREATED).body(clienteCriado);
  }

  @PostMapping("/dependente")
  public ResponseEntity<Cliente> inserirDependente(@RequestBody Dependente dependente) {
    Cliente clienteCriado = clienteService.inserirCliente(dependente);
    return ResponseEntity.status(HttpStatus.CREATED).body(clienteCriado);
  }

  @PutMapping("/socio/{id}")
  public ResponseEntity<Cliente> editarSocio(@PathVariable Long id, @RequestBody Socio socio) {
    return ResponseEntity.ok(clienteService.editarCliente(id, socio));
  }

  @PutMapping("/dependente/{id}")
  public ResponseEntity<Cliente> editarDependente(@PathVariable Long id, @RequestBody Dependente dependente) {
    return ResponseEntity.ok(clienteService.editarCliente(id, dependente));
  }

  @PutMapping("/{id}")
  public ResponseEntity<Cliente> editarCliente(@PathVariable Long id, @RequestBody Cliente cliente) {
    return ResponseEntity.ok(clienteService.editarCliente(id, cliente));
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> deletarCliente(@PathVariable Long id) {
    clienteService.deletarCliente(id);
    return ResponseEntity.noContent().build();
  }
}

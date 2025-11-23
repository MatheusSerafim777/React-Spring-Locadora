package com.example.ProjetoLocadora.controller;

import java.util.Set;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.ProjetoLocadora.model.Locacao;
import com.example.ProjetoLocadora.service.LocacaoService;

@CrossOrigin(origins = "*", allowedHeaders = "*")
@RestController
@RequestMapping("/api/locacao")
public class LocacaoController {

    private final LocacaoService locacaoService;

    public LocacaoController(LocacaoService locacaoService) {
        this.locacaoService = locacaoService;
    }

    @GetMapping
    public ResponseEntity<Set<Locacao>> listarLocacoes() {
        return ResponseEntity.ok(locacaoService.listarLocacoes());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Locacao> buscarLocacaoPorId(@PathVariable Long id) {
        return ResponseEntity.ok(locacaoService.buscarPorId(id));
    }

    @GetMapping("/cliente/{clienteId}")
    public ResponseEntity<Set<Locacao>> buscarLocacoesPorCliente(@PathVariable Long clienteId) {
        return ResponseEntity.ok(locacaoService.buscarPorCliente(clienteId));
    }

    @GetMapping("/item/{itemId}")
    public ResponseEntity<Set<Locacao>> buscarLocacoesPorItem(@PathVariable Long itemId) {
        return ResponseEntity.ok(locacaoService.buscarPorItem(itemId));
    }

    @GetMapping("/debito/cliente/{clienteId}")
    public ResponseEntity<Set<Locacao>> buscarLocacoesEmDebito(@PathVariable Long clienteId) {
        return ResponseEntity.ok(locacaoService.buscarLocacoesEmDebito(clienteId));
    }

    @GetMapping("/nao-pagas")
    public ResponseEntity<Set<Locacao>> buscarLocacoesNaoPagas() {
        return ResponseEntity.ok(locacaoService.buscarLocacoesNaoPagas());
    }

    @PostMapping
    public ResponseEntity<Locacao> efetuarLocacao(@RequestBody Locacao locacao) {
        Locacao novaLocacao = locacaoService.efetuarLocacao(locacao);
        return ResponseEntity.status(HttpStatus.CREATED).body(novaLocacao);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Locacao> alterarLocacao(@PathVariable Long id, @RequestBody Locacao locacao) {
        return ResponseEntity.ok(locacaoService.alterarLocacao(id, locacao));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> cancelarLocacao(@PathVariable Long id) {
        locacaoService.cancelarLocacao(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/vigente/item/numserie/{numSerie}")
    public ResponseEntity<Locacao> buscarLocacaoVigentePorNumSerie(@PathVariable int numSerie) {
        return ResponseEntity.ok(locacaoService.buscarLocacaoVigentePorNumSerie(numSerie));
    }

    @PostMapping("/devolucao/numserie/{numSerie}")
    public ResponseEntity<Locacao> efetuarDevolucao(@PathVariable int numSerie) {
        Locacao locacaoDevolvida = locacaoService.efetuarDevolucao(numSerie);
        return ResponseEntity.ok(locacaoDevolvida);
    }

    @PostMapping("/devolucao/numserie/{numSerie}/multa/{multa}")
    public ResponseEntity<Locacao> efetuarDevolucaoComMulta(
            @PathVariable int numSerie,
            @PathVariable double multa) {
        Locacao locacaoDevolvida = locacaoService.efetuarDevolucaoComMultaCustomizada(numSerie, multa);
        return ResponseEntity.ok(locacaoDevolvida);
    }

    @GetMapping("/{id}/valor-total")
    public ResponseEntity<Double> calcularValorTotal(@PathVariable Long id) {
        return ResponseEntity.ok(locacaoService.calcularValorTotal(id));
    }
}

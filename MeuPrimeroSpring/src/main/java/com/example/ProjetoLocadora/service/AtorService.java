package com.example.ProjetoLocadora.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.ProjetoLocadora.exceptions.NotFoundException;
import com.example.ProjetoLocadora.model.Ator;
import com.example.ProjetoLocadora.repository.AtorRepository;

@Service
public class AtorService {
  private final AtorRepository atorRepository;

  public AtorService(AtorRepository atorRepository) {
    this.atorRepository = atorRepository;
  }

  public List<Ator> listarAtores() {
    return atorRepository.findAll();
  }

  public Ator buscarPorId(long id) {
    return atorRepository.findById(id).orElseThrow(() -> new NotFoundException("Ator id: " + id + " nao Encontrado!"));
  }

  public Ator inserirAtor(Ator ator) {
    return atorRepository.save(ator);
  }

  public Ator atualizarAtor(Long id, Ator atorAtualizado) {
    Ator ator = buscarPorId(id); // já lança NotFoundException se não encontrar
    ator.setNome(atorAtualizado.getNome());
    return atorRepository.save(ator);
  }

  public void deletarAtor(long id) {

    if (!atorRepository.existsById(id)) {
      throw new NotFoundException("Ator id: " + id + " nao Encontrado!");
    }

    atorRepository.deleteById(id);
  }

}

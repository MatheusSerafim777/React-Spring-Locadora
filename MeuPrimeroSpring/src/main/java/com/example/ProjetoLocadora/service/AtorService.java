package com.example.ProjetoLocadora.service;

import java.util.List;
import java.util.Set;
import java.util.HashSet;

import org.springframework.stereotype.Service;

import com.example.ProjetoLocadora.exceptions.NotFoundException;
import com.example.ProjetoLocadora.model.Ator;
import com.example.ProjetoLocadora.model.Titulo;
import com.example.ProjetoLocadora.repository.AtorRepository;
import com.example.ProjetoLocadora.repository.TituloRepository;

@Service
public class AtorService {
  private final AtorRepository atorRepository;
  private final TituloRepository tituloRepository;

  public AtorService(AtorRepository atorRepository, TituloRepository tituloRepository) {
    this.atorRepository = atorRepository;
    this.tituloRepository = tituloRepository;
  }

  public List<Ator> listarAtores() {
    return atorRepository.findAll();
  }

  public Ator buscarPorId(long id) {
    return atorRepository.findById(id).orElseThrow(() -> new NotFoundException("Ator id: " + id + " nao Encontrado!"));
  }

  public Ator inserirAtor(Ator ator) {
    Ator atorSalvo = atorRepository.save(ator);
    
    if (ator.getTitulos() != null && !ator.getTitulos().isEmpty()) {
      Set<Titulo> titulosGerenciados = new HashSet<>();
      
      for (Titulo titulo : ator.getTitulos()) {
        Titulo tituloExistente = tituloRepository.findById(titulo.getId())
            .orElseThrow(() -> new NotFoundException("Título id: " + titulo.getId() + " não encontrado!"));
        
        tituloExistente.getAtores().add(atorSalvo);
        tituloRepository.save(tituloExistente); 
        
        titulosGerenciados.add(tituloExistente);
      }
      
      atorSalvo.setTitulos(titulosGerenciados);
    }
    
    return atorSalvo;
  }

  public Ator atualizarAtor(Long id, Ator atorAtualizado) {
    Ator ator = buscarPorId(id); 
    ator.setNome(atorAtualizado.getNome());
    return atorRepository.save(ator);
  }

  public void deletarAtor(long id) {

    if (!atorRepository.existsById(id)) {
      throw new NotFoundException("Ator id: " + id + " nao Encontrado!");
    }

    // Verifica se o ator está relacionado a algum título
    Ator ator = atorRepository.findById(id).get();
    if (ator.getTitulos() != null && !ator.getTitulos().isEmpty()) {
      throw new IllegalStateException("Não é possível excluir este ator pois ele está relacionado a um ou mais títulos.");
    }

    atorRepository.deleteById(id);
  }

}

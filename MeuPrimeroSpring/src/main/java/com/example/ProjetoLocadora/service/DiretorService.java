package com.example.ProjetoLocadora.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.ProjetoLocadora.exceptions.NotFoundException;
import com.example.ProjetoLocadora.model.Diretor;
import com.example.ProjetoLocadora.repository.DiretorRepository;

@Service
public class DiretorService {
  private final DiretorRepository diretorRepository;

  public DiretorService(DiretorRepository diretorRepository) {
    this.diretorRepository = diretorRepository;
  }

  public List<Diretor> listarDiretor() {
    return diretorRepository.findAll();
  }

  public Diretor buscarPorId(long id) {
    return diretorRepository.findById(id)
        .orElseThrow(() -> new NotFoundException("diretor id: " + id + " nao Encontrado!"));
  }

  public Diretor inserirDiretor(Diretor diretor) {
    return diretorRepository.save(diretor);
  }

  public Diretor editarDiretor(Long id, Diretor diretorAtualizado) {
    Diretor diretor = buscarPorId(id); // já lança NotFoundException se não encontrar
    diretor.setNome(diretorAtualizado.getNome());
    return diretorRepository.save(diretor);
  }

  public void deletarDiretor(long id) {

    if (!diretorRepository.existsById(id)) {
      throw new NotFoundException("diretor id: " + id + " nao Encontrado!");
    }

    diretorRepository.deleteById(id);
  }

}

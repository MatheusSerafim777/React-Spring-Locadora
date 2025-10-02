package com.example.ProjetoLocadora.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.ProjetoLocadora.exceptions.NotFoundException;
import com.example.ProjetoLocadora.model.Classe;
import com.example.ProjetoLocadora.repository.ClasseRepository;

@Service
public class ClasseService {
  private final ClasseRepository classeRepository;

  public ClasseService(ClasseRepository classeRepository){
    this.classeRepository = classeRepository;
  }

  public List<Classe> listarClasse(){
    return classeRepository.findAll();
  }

  public Classe buscarPorId(long id){
    return classeRepository.findById(id).orElseThrow(() -> new NotFoundException("Classe id: "+id+" nao Encontrado!"));
  }

  public Classe inserirClasse(Classe classe){
    return classeRepository.save(classe);
  }

  public Classe editarClasse(Long id, Classe classeAtualizado) {
    Classe classe = buscarPorId(id); 
    classe.setNome(classeAtualizado.getNome());
    classe.setValor(classeAtualizado.getValor());
    classe.setPrazo_devolucao(classeAtualizado.getPrazo_devolucao());
    return classeRepository.save(classe);
  }

  public void deletarClasse(long id){

    if(!classeRepository.existsById(id)){
      throw new NotFoundException("Classe id: "+id+" nao Encontrado!"); 
    }

    classeRepository.deleteById(id);
  }

}


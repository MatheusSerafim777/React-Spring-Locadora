package com.example.ProjetoLocadora.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.ProjetoLocadora.model.Titulo;

@Repository
public interface TituloRepository extends JpaRepository<Titulo, Long>{
  
  // Consultar por nome exato (case sensitive)
  Optional<Titulo> findByNome(String nome);
  
  // Consultar por nome ignorando maiúsculas/minúsculas
  Optional<Titulo> findByNomeIgnoreCase(String nome);
  
  // Consultar por nome contendo uma string (busca parcial)
  List<Titulo> findByNomeContainingIgnoreCase(String nome);
  
  // Consultar todos os títulos de uma categoria
  List<Titulo> findByCategoria(String categoria);
  
  // Consultar por categoria ignorando case
  List<Titulo> findByCategoriaIgnoreCase(String categoria);
  
}

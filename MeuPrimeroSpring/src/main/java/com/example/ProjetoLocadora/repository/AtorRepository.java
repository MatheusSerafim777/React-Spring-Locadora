package com.example.ProjetoLocadora.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.ProjetoLocadora.model.Ator;

@Repository
public interface AtorRepository extends JpaRepository<Ator, Long>{
  
  // Buscar ator por nome
  Optional<Ator> findByNomeIgnoreCase(String nome);
  
}

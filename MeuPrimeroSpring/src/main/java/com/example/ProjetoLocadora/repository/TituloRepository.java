package com.example.ProjetoLocadora.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.ProjetoLocadora.model.Titulo;

@Repository
public interface TituloRepository extends JpaRepository<Titulo, Long>{
  
}

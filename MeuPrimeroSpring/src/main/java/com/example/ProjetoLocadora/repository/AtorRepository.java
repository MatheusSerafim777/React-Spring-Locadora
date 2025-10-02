package com.example.ProjetoLocadora.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.ProjetoLocadora.model.Ator;

@Repository
public interface AtorRepository extends JpaRepository<Ator, Long>{
  
}

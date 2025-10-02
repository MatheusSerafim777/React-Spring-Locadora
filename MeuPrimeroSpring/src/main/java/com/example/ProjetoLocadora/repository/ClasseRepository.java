package com.example.ProjetoLocadora.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.ProjetoLocadora.model.Classe;

@Repository
public interface ClasseRepository extends JpaRepository<Classe, Long>{
  
}

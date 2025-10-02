package com.example.ProjetoLocadora.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.ProjetoLocadora.model.Diretor;

@Repository
public interface DiretorRepository extends JpaRepository<Diretor, Long>{
  
}

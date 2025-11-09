package com.example.ProjetoLocadora.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.ProjetoLocadora.model.Dependente;

@Repository
public interface DependenteRepository extends JpaRepository<Dependente, Long>{
  
  List<Dependente> findBySocioId(Long socioId);
  
}
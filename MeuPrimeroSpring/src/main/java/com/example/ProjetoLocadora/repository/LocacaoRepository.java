package com.example.ProjetoLocadora.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.ProjetoLocadora.model.Locacao;

@Repository
public interface LocacaoRepository extends JpaRepository<Locacao, Long> {
    
}

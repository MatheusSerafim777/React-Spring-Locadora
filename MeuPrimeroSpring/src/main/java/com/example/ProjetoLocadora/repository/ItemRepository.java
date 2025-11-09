package com.example.ProjetoLocadora.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.ProjetoLocadora.model.Item;
import com.example.ProjetoLocadora.model.Titulo;

@Repository
public interface ItemRepository extends JpaRepository<Item, Long>{
  
  boolean existsByIdTitulo(Titulo titulo);
  
}

package com.example.ProjetoLocadora.model;

import java.sql.Date;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Inheritance;
import jakarta.persistence.InheritanceType;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(of = "id")
@Entity
@Inheritance(strategy = InheritanceType.JOINED)
public abstract class Cliente{
  
  @Id
  @GeneratedValue(strategy = GenerationType.AUTO)
  private Long id;

  private int numInscricao;
  private String nome;
  private Date dtNascimento;
  private String sexo;
  private Boolean estaAtivo;
  

}

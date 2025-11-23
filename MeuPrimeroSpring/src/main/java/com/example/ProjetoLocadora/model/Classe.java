package com.example.ProjetoLocadora.model;

import java.util.Set;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(of = "id") 
@Entity
@Table(name = "Classe")
public class Classe {
  
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private long id;

  private String nome;

  private double valor;

  private int prazo_devolucao;

  @OneToMany (mappedBy = "classe",fetch = FetchType.LAZY) 
  @JsonIgnoreProperties("classe")
  private Set<Titulo> titulos;

}

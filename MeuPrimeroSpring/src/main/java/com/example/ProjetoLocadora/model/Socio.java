package com.example.ProjetoLocadora.model;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.OneToMany;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
public class Socio extends Cliente {  

  private String cpf;
  private String endereco;
  private String telefone;
  
  @OneToMany(mappedBy = "socio", cascade = CascadeType.ALL, orphanRemoval = true)
  @JsonIgnoreProperties("socio")
  private List<Dependente> dependentes;

  
}

package com.example.ProjetoLocadora.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.Entity;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
public class Dependente extends Cliente {
  
  @ManyToOne
  @JoinColumn ( name = "idSocio", referencedColumnName = "id")
  @JsonIgnoreProperties("dependentes")
  private Socio socio;
}

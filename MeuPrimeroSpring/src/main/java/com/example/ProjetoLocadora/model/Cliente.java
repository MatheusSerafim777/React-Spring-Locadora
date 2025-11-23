package com.example.ProjetoLocadora.model;

import java.sql.Date;
import java.util.List;
import java.util.Set;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonSubTypes;
import com.fasterxml.jackson.annotation.JsonTypeInfo;

import jakarta.persistence.*;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(of = "id")
@Entity
@Inheritance(strategy = InheritanceType.JOINED)
@JsonTypeInfo(use = JsonTypeInfo.Id.NAME, include = JsonTypeInfo.As.PROPERTY, property = "tipo")
@JsonSubTypes({
    @JsonSubTypes.Type(value = Socio.class, name = "socio"),
    @JsonSubTypes.Type(value = Dependente.class, name = "dependente")
})
public abstract class Cliente{
  
  @Id
  @GeneratedValue(strategy = GenerationType.AUTO)
  private Long id;

  private int numInscricao;
  private String nome;
  private Date dtNascimento;
  private String sexo;
  private Boolean estaAtivo;

  @OneToMany(mappedBy = "idCliente") 
  @JsonIgnoreProperties("cliente")
  private Set<Locacao> locacoes;
}

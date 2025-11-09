package com.example.ProjetoLocadora.model;

import java.util.HashSet;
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
@Table(name = "titulo")
public class Titulo {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    private String nome;
    private int ano;
    private String sinopse;
    private String categoria;

    @ManyToMany
    @JoinTable(
        name = "titulo_ator",
        joinColumns = @JoinColumn(name = "id_titulo"),
        inverseJoinColumns = @JoinColumn(name = "id_ator")
    )

    @JsonIgnoreProperties("titulos")
    private Set<Ator> atores =  new  HashSet <>();

    @ManyToOne
    @JoinColumn ( name = "id_diretor",referencedColumnName = "id")
    @JsonIgnoreProperties("titulos")
    private Diretor diretor;

    @ManyToOne
    @JoinColumn ( name = "id_classe",referencedColumnName = "id")
    @JsonIgnoreProperties("titulos")
    private Classe classe;

}

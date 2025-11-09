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
@EqualsAndHashCode(of = "id") // boa prática com Set<>
@Entity
@Table(name = "ator") 
public class Ator {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id; 
    
    private String nome;

    
    @ManyToMany(mappedBy = "atores")
    @JsonIgnoreProperties("atores")
    private Set<Titulo> titulos = new HashSet<>();
}

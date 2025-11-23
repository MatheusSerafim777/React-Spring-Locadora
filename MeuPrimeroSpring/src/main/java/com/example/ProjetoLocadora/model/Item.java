package com.example.ProjetoLocadora.model;

import java.sql.Date;
import java.util.List;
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
public class Item {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private int numSerie;

    private Date datAquisicao;

    private String tipoItem;

    @ManyToOne
    @JoinColumn ( name = "idTitulo", referencedColumnName = "id")
    private Titulo idTitulo;

    @OneToMany(mappedBy = "idItem") 
    @JsonIgnoreProperties("item")
    private Set<Locacao> locacoes;
}

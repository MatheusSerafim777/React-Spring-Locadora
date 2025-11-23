package com.example.ProjetoLocadora.model;

import java.sql.Date;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(of = "id") 
@Entity
public class Locacao {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Date dtLocacao;
    private Date dtDevolucaoPrevista; 
    private Date dtDevolucaoEfetiva;
    private double valorCobrado;
    private double multaCobrada;

    @ManyToOne
    @JoinColumn ( name = "idItem", referencedColumnName = "id")
    @JsonIgnoreProperties("locacoes")
    private Item idItem;

    @ManyToOne
    @JoinColumn ( name = "idCliente", referencedColumnName = "id")
    @JsonIgnoreProperties("locacoes")
    private Cliente idCliente;
}

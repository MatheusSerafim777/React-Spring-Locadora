package com.example.ProjetoLocadora.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "Classe")
public class Classe {
  
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private long id;

  private String nome;

  private double valor;

  private int prazo_devolucao;

  public Classe(){
  }

  public Classe(Long id,String nome, double valor, int prazo_devolucao){
    this.id = id;
    this.nome = nome;
    this.valor = valor;
    this.prazo_devolucao = prazo_devolucao;
  }

  public long getId() {
    return id;
  }

  public String getNome() {
    return nome;
  }

  public double getValor() {
    return valor;
  }

  public int getPrazo_devolucao() {
    return prazo_devolucao;
  }

  public void setNome(String nome) {
    this.nome = nome;
  }

  public void setPrazo_devolucao(int prazo_devolucao) {
    this.prazo_devolucao = prazo_devolucao;
  }

  public void setValor(double valor) {
    this.valor = valor;
  }

}

package com.example.ProjetoLocadora.exceptions;

public class NotFoundException extends RuntimeException {
  public NotFoundException(String mensagem){
    super(mensagem);
  }
}

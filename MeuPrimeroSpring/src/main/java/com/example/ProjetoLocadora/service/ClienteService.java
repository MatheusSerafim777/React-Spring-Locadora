package com.example.ProjetoLocadora.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.example.ProjetoLocadora.exceptions.NotFoundException;
import com.example.ProjetoLocadora.model.Cliente;
import com.example.ProjetoLocadora.model.Socio;
import com.example.ProjetoLocadora.model.Dependente;
import com.example.ProjetoLocadora.repository.ClienteRepository;

@Service
public class ClienteService {
  private final ClienteRepository clienteRepository;

  public ClienteService(ClienteRepository clienteRepository){
    this.clienteRepository = clienteRepository;
  }

  public List<Cliente> listarCliente(){
    return clienteRepository.findAll();
  }

  public List<Socio> listarSocios(){
    return clienteRepository.findAll().stream()
      .filter(cliente -> cliente instanceof Socio)
      .map(cliente -> (Socio) cliente)
      .collect(Collectors.toList());
  }

  public List<Dependente> listarDependentes(){
    return clienteRepository.findAll().stream()
      .filter(cliente -> cliente instanceof Dependente)
      .map(cliente -> (Dependente) cliente)
      .collect(Collectors.toList());
  }

  public Cliente buscarPorId(long id){
    return clienteRepository.findById(id).orElseThrow(() -> new NotFoundException("Cliente id: "+id+" nao Encontrado!"));
  }

  // Método genérico que aceita Socio ou Dependente (ambos são Cliente)
  public Cliente inserirCliente(Cliente cliente){
    // Força o status como ativo na inserção
    cliente.setEstaAtivo(true);
    
    // Valida se é Socio ou Dependente
    if (cliente instanceof Socio) {
      return clienteRepository.save((Socio) cliente);
    } else if (cliente instanceof Dependente) {
      Dependente dependente = (Dependente) cliente;
      
      // Valida se o Sócio existe antes de inserir o Dependente
      if (dependente.getSocio() == null || dependente.getSocio().getId() == null) {
        throw new IllegalArgumentException("Dependente deve estar associado a um Sócio válido");
      }
      
      Long idSocio = dependente.getSocio().getId();
      Cliente clienteSocio = clienteRepository.findById(idSocio)
        .orElseThrow(() -> new NotFoundException("Sócio com id: " + idSocio + " não encontrado!"));
      
      // Verifica se é realmente um Sócio
      if (!(clienteSocio instanceof Socio)) {
        throw new IllegalArgumentException("O ID informado não pertence a um Sócio");
      }
      
      Socio socio = (Socio) clienteSocio;
      
      // Conta quantos dependentes ativos o sócio já possui
      long dependentesAtivos = socio.getDependentes() != null 
        ? socio.getDependentes().stream()
            .filter(Cliente::getEstaAtivo)
            .count()
        : 0;
      
      // Valida se o sócio já possui 3 dependentes ativos
      if (dependentesAtivos >= 3) {
        throw new IllegalStateException("Sócio já possui três dependentes ativos. Não é possível adicionar mais dependentes.");
      }
      
      return clienteRepository.save(dependente);
    }
    throw new IllegalArgumentException("Cliente deve ser do tipo Socio ou Dependente");
  }

  public Cliente editarCliente(Long id, Cliente clienteAtualizado) {
    Cliente cliente = buscarPorId(id); 
    cliente.setNome(clienteAtualizado.getNome());
    cliente.setNumInscricao(clienteAtualizado.getNumInscricao());
    cliente.setDtNascimento(clienteAtualizado.getDtNascimento());
    cliente.setSexo(clienteAtualizado.getSexo());
    cliente.setEstaAtivo(clienteAtualizado.getEstaAtivo());
    
    // Se for Socio, atualiza campos específicos
    if (cliente instanceof Socio && clienteAtualizado instanceof Socio) {
      Socio socio = (Socio) cliente;
      Socio socioAtualizado = (Socio) clienteAtualizado;
      socio.setCpf(socioAtualizado.getCpf());
      socio.setEndereco(socioAtualizado.getEndereco());
      socio.setTelefone(socioAtualizado.getTelefone());
    }
    
    // Se for Dependente, atualiza campos específicos
    if (cliente instanceof Dependente && clienteAtualizado instanceof Dependente) {
      Dependente dependente = (Dependente) cliente;
      Dependente dependenteAtualizado = (Dependente) clienteAtualizado;
      dependente.setSocio(dependenteAtualizado.getSocio());
    }
    
    return clienteRepository.save(cliente);
  }

  public void deletarCliente(long id){
    if(!clienteRepository.existsById(id)){
      throw new NotFoundException("Cliente id: "+id+" nao Encontrado!"); 
    }
    clienteRepository.deleteById(id);
  }

}


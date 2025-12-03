package com.example.ProjetoLocadora.service;

import java.util.List;
import java.util.Set;
import java.util.HashSet;

import org.springframework.stereotype.Service;

import com.example.ProjetoLocadora.exceptions.NotFoundException;
import com.example.ProjetoLocadora.model.Titulo;
import com.example.ProjetoLocadora.model.Ator;
import com.example.ProjetoLocadora.model.Classe;
import com.example.ProjetoLocadora.model.Diretor;
import com.example.ProjetoLocadora.repository.TituloRepository;
import com.example.ProjetoLocadora.repository.AtorRepository;
import com.example.ProjetoLocadora.repository.ClasseRepository;
import com.example.ProjetoLocadora.repository.DiretorRepository;
import com.example.ProjetoLocadora.repository.ItemRepository;

@Service
public class TituloService {

  private final TituloRepository tituloRepository;
  private final AtorRepository atorRepository;
  private final ClasseRepository classeRepository;
  private final DiretorRepository diretorRepository;
  private final ItemRepository itemRepository;

  public TituloService(TituloRepository tituloRepository, AtorRepository atorRepository, ClasseRepository classeRepository, DiretorRepository diretorRepository, ItemRepository itemRepository) {
    this.tituloRepository = tituloRepository;
    this.atorRepository = atorRepository;
    this.classeRepository = classeRepository;
    this.diretorRepository = diretorRepository;
    this.itemRepository = itemRepository;
  }

  public List<Titulo> listarTitulo() {
    return tituloRepository.findAll();
  }

  public Titulo buscarPorId(long id) {
    return tituloRepository.findById(id)
        .orElseThrow(() -> new NotFoundException("Titulo id: " + id + " nao Encontrado!"));
  }

  public Titulo inserirTitulo(Titulo titulo) {
    
    if (titulo.getAtores() != null && !titulo.getAtores().isEmpty()) {
      Set<Ator> atoresGerenciados = new HashSet<>();
      
      for (Ator ator : titulo.getAtores()) {
        Ator atorExistente = atorRepository.findById(ator.getId())
            .orElseThrow(() -> new NotFoundException("Ator id: " + ator.getId() + " não encontrado!"));
        atoresGerenciados.add(atorExistente);
      }
      
      titulo.setAtores(atoresGerenciados);
    }
    
    return tituloRepository.save(titulo);
  }

  public Titulo editarTitulo(Long id, Titulo tituloAtualizado) {
    Titulo titulo = buscarPorId(id); 
    titulo.setNome(tituloAtualizado.getNome());
    return tituloRepository.save(titulo);
  }

  public void deletarTitulo(long id) {

    if (!tituloRepository.existsById(id)) {
      throw new NotFoundException("Titulo id: " + id + " nao Encontrado!");
    }

    // Verifica se o título está relacionado a algum item
    Titulo titulo = tituloRepository.findById(id).get();
    if (itemRepository.existsByIdTitulo(titulo)) {
      throw new IllegalStateException("Não é possível excluir este título pois ele está relacionado a um ou mais itens.");
    }
    
    tituloRepository.deleteById(id);
  }
  
  public Titulo adicionarAtorAoTitulo(Long tituloId, Long atorId) {
    Titulo titulo = buscarPorId(tituloId);
    Ator ator = atorRepository.findById(atorId)
        .orElseThrow(() -> new NotFoundException("Ator id: " + atorId + " não encontrado!"));
    
    titulo.getAtores().add(ator);
    return tituloRepository.save(titulo);
  }

  public Titulo adicionarDiretorAoTitulo(Long tituloId, Long diretorId) {
    Titulo titulo = buscarPorId(tituloId);
    Diretor diretor = diretorRepository.findById(diretorId)
        .orElseThrow(() -> new NotFoundException("Diretor id: " + diretorId + " não encontrado!"));
    
    titulo.setDiretor(diretor);
    return tituloRepository.save(titulo);
  }

  public Titulo adicionarClasseAoTitulo(Long tituloId, Long classeId) {
    Titulo titulo = buscarPorId(tituloId);
    Classe classe = classeRepository.findById(classeId)
        .orElseThrow(() -> new NotFoundException("Classe id: " + classeId + " não encontrado!"));
    
    titulo.setClasse(classe);
    return tituloRepository.save(titulo);
  }
  
  public Titulo removerAtorDoTitulo(Long tituloId, Long atorId) {
    Titulo titulo = buscarPorId(tituloId);
    titulo.getAtores().removeIf(ator -> ator.getId().equals(atorId));
    return tituloRepository.save(titulo);
  }

  // Caso de uso: Consultar por Nome
  public Titulo consultarPorNome(String nome) {
    return tituloRepository.findByNomeIgnoreCase(nome)
        .orElseThrow(() -> new NotFoundException("Título com nome '" + nome + "' não encontrado!"));
  }
  
  // Caso de uso: Busca parcial por nome (retorna lista)
  public List<Titulo> buscarPorNomeParcial(String nome) {
    List<Titulo> titulos = tituloRepository.findByNomeContainingIgnoreCase(nome);
    if (titulos.isEmpty()) {
      throw new NotFoundException("Nenhum título encontrado com o nome contendo '" + nome + "'");
    }
    return titulos;
  }

  // Caso de uso: Consultar por Categoria
  public List<Titulo> consultarPorCategoria(String categoria) {
    List<Titulo> titulos = tituloRepository.findByCategoriaIgnoreCase(categoria);
    if (titulos.isEmpty()) {
      throw new NotFoundException("Nenhum título encontrado na categoria '" + categoria + "'");
    }
    return titulos;
  }

  // Caso de uso: Consultar por Ator
  public List<Titulo> consultarPorAtor(Long atorId) {
    Ator ator = atorRepository.findById(atorId)
        .orElseThrow(() -> new NotFoundException("Ator id: " + atorId + " não encontrado!"));
    
    if (ator.getTitulos() == null || ator.getTitulos().isEmpty()) {
      throw new NotFoundException("Nenhum título encontrado para o ator '" + ator.getNome() + "'");
    }
    
    return ator.getTitulos().stream().toList();
  }
  
  // Consultar por nome do ator
  public List<Titulo> consultarPorNomeAtor(String nomeAtor) {
    Ator ator = atorRepository.findByNomeIgnoreCase(nomeAtor)
        .orElseThrow(() -> new NotFoundException("Ator com nome '" + nomeAtor + "' não encontrado!"));
    
    if (ator.getTitulos() == null || ator.getTitulos().isEmpty()) {
      throw new NotFoundException("Nenhum título encontrado para o ator '" + ator.getNome() + "'");
    }
    
    return ator.getTitulos().stream().toList();
  }
  
  // Obter quantidade de fitas disponíveis de um título
  public long obterQuantidadeFitasDisponiveis(Long tituloId) {
    Titulo titulo = buscarPorId(tituloId);
    return itemRepository.countByIdTitulo(titulo);
  }

}

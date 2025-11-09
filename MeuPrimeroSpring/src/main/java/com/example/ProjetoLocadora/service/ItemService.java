package com.example.ProjetoLocadora.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.ProjetoLocadora.exceptions.NotFoundException;
import com.example.ProjetoLocadora.model.Item;
import com.example.ProjetoLocadora.repository.ItemRepository;
import com.example.ProjetoLocadora.repository.TituloRepository;

@Service
public class ItemService {
  private final ItemRepository itemRepository;
  private final TituloRepository tituloRepository;

  public ItemService(ItemRepository itemRepository, TituloRepository tituloRepository){
    this.itemRepository = itemRepository;
    this.tituloRepository = tituloRepository;
  }

  public List<Item> listarItem(){
    return itemRepository.findAll();
  }

  public Item buscarPorId(long id){
    return itemRepository.findById(id).orElseThrow(() -> new NotFoundException("Item id: "+id+" nao Encontrado!"));
  }

  public Item inserirItem(Item item){
    if(item.getIdTitulo() != null && !tituloRepository.existsById(item.getIdTitulo().getId())){
      throw new NotFoundException("Titulo id: "+item.getIdTitulo().getId()+" nao Encontrado!");
    }
    return itemRepository.save(item);
  }

  public Item editarItem(Long id, Item itemAtualizado) {
    Item item = buscarPorId(id); 
    if(itemAtualizado.getIdTitulo() != null && !tituloRepository.existsById(itemAtualizado.getIdTitulo().getId())){
      throw new NotFoundException("Titulo id: "+itemAtualizado.getIdTitulo().getId()+" nao Encontrado!");
    }
    item.setNumSerie(itemAtualizado.getNumSerie());
    item.setDatAquisicao(itemAtualizado.getDatAquisicao());
    item.setTipoItem(itemAtualizado.getTipoItem());
    item.setIdTitulo(itemAtualizado.getIdTitulo());
    return itemRepository.save(item);
  }

  public void deletarItem(long id){

    if(!itemRepository.existsById(id)){
      throw new NotFoundException("Item id: "+id+" nao Encontrado!"); 
    }

    itemRepository.deleteById(id);
  }

}


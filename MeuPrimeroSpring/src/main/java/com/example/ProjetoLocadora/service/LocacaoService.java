package com.example.ProjetoLocadora.service;

import java.sql.Date;
import java.time.LocalDate;
import java.util.HashSet;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.example.ProjetoLocadora.exceptions.NotFoundException;
import com.example.ProjetoLocadora.model.Cliente;
import com.example.ProjetoLocadora.model.Item;
import com.example.ProjetoLocadora.model.Locacao;
import com.example.ProjetoLocadora.model.Titulo;
import com.example.ProjetoLocadora.repository.ClienteRepository;
import com.example.ProjetoLocadora.repository.ItemRepository;
import com.example.ProjetoLocadora.repository.LocacaoRepository;

@Service
public class LocacaoService {
    
    private final LocacaoRepository locacaoRepository;
    private final ClienteRepository clienteRepository;
    private final ItemRepository itemRepository;

    public LocacaoService(LocacaoRepository locacaoRepository, ClienteRepository clienteRepository, ItemRepository itemRepository) {
        this.locacaoRepository = locacaoRepository;
        this.clienteRepository = clienteRepository;
        this.itemRepository = itemRepository;
    }
    public Set<Locacao> listarLocacoes() {
        return new HashSet<>(locacaoRepository.findAll());
    }

    public Locacao buscarPorId(Long id) {
        return locacaoRepository.findById(id)
            .orElseThrow(() -> new NotFoundException("Locação id: " + id + " não encontrada!"));
    }

    public Set<Locacao> buscarPorCliente(Long clienteId) {
        if (!clienteRepository.existsById(clienteId)) {
            throw new NotFoundException("Cliente id: " + clienteId + " não encontrado!");
        }
        
        return locacaoRepository.findAll().stream()
            .filter(loc -> loc.getIdCliente().getId().equals(clienteId))
            .collect(Collectors.toSet());
    }

    public Set<Locacao> buscarPorItem(Long itemId) {
        if (!itemRepository.existsById(itemId)) {
            throw new NotFoundException("Item id: " + itemId + " não encontrado!");
        }
        
        return locacaoRepository.findAll().stream()
            .filter(loc -> loc.getIdItem().getId().equals(itemId))
            .collect(Collectors.toSet());
    }

    public Locacao efetuarLocacao(Locacao locacao) {
        if (locacao.getIdCliente() == null || locacao.getIdCliente().getId() == null) {
            throw new IllegalArgumentException("Cliente é obrigatório para efetuar a locação");
        }
        if (locacao.getIdItem() == null || locacao.getIdItem().getId() == null) {
            throw new IllegalArgumentException("Item é obrigatório para efetuar a locação");
        }
        Long clienteId = locacao.getIdCliente().getId();
        Long itemId = locacao.getIdItem().getId();

        // Buscar cliente e item
        Cliente cliente = clienteRepository.findById(clienteId)
            .orElseThrow(() -> new NotFoundException("Cliente id: " + clienteId + " não encontrado!"));
        
        Item item = itemRepository.findById(itemId)
            .orElseThrow(() -> new NotFoundException("Item id: " + itemId + " não encontrado!"));

        if (!cliente.getEstaAtivo()) {
            throw new IllegalStateException("Cliente está inativo e não pode efetuar locações");
        }
        Date dataAtual = Date.valueOf(LocalDate.now());
        Set<Locacao> locacoesEmDebito = buscarLocacoesEmDebito(clienteId);
        
        if (!locacoesEmDebito.isEmpty()) {
            StringBuilder mensagem = new StringBuilder("Cliente está em débito. Locações em atraso: ");
            for (Locacao loc : locacoesEmDebito) {
                mensagem.append("ID ").append(loc.getId())
                       .append(" (Prevista: ").append(loc.getDtDevolucaoPrevista()).append("), ");
            }
            throw new IllegalStateException(mensagem.toString());
        }

        Set<Locacao> locacoesVigentes = locacaoRepository.findAll().stream()
            .filter(loc -> loc.getIdItem().getId().equals(itemId) && loc.getDtDevolucaoEfetiva() == null)
            .collect(Collectors.toSet());
        
        if (!locacoesVigentes.isEmpty()) {
            throw new IllegalStateException("A fita está em outra locação no momento");
        }

        Titulo titulo = item.getIdTitulo();
        if (titulo == null || titulo.getClasse() == null) {
            throw new IllegalStateException("Item não possui título ou classe definida");
        }

        if (locacao.getDtLocacao() == null) {
            locacao.setDtLocacao(dataAtual);
        }

        if (locacao.getValorCobrado() == 0) {
            locacao.setValorCobrado(titulo.getClasse().getValor());
        }


        if (!locacao.getDtDevolucaoPrevista().after(locacao.getDtLocacao())) {
            throw new IllegalArgumentException("Data de devolução prevista deve ser maior que a data de locação");
        }

        // Inicializar campos de devolução e multa
        locacao.setDtDevolucaoEfetiva(null);
        locacao.setMultaCobrada(0.0);

        // Associar cliente e item completos
        locacao.setIdCliente(cliente);
        locacao.setIdItem(item);

        return locacaoRepository.save(locacao);
    }

    public Locacao alterarLocacao(Long id, Locacao locacaoAtualizada) {
        Locacao locacao = buscarPorId(id);

        if (locacao.getDtDevolucaoEfetiva() != null) {
            throw new IllegalStateException("Não é possível alterar uma locação já paga/devolvida");
        }

        if (locacaoAtualizada.getValorCobrado() > 0) {
            locacao.setValorCobrado(locacaoAtualizada.getValorCobrado());
        }

        if (locacaoAtualizada.getDtDevolucaoPrevista() != null) {
            if (!locacaoAtualizada.getDtDevolucaoPrevista().after(locacao.getDtLocacao())) {
                throw new IllegalArgumentException("Data de devolução prevista deve ser maior que a data de locação");
            }
            locacao.setDtDevolucaoPrevista(locacaoAtualizada.getDtDevolucaoPrevista());
        }

        if (locacaoAtualizada.getDtLocacao() != null) {
            if (locacao.getDtDevolucaoPrevista() != null && 
                !locacao.getDtDevolucaoPrevista().after(locacaoAtualizada.getDtLocacao())) {
                throw new IllegalArgumentException("Data de devolução prevista deve ser maior que a nova data de locação");
            }
            locacao.setDtLocacao(locacaoAtualizada.getDtLocacao());
        }

        return locacaoRepository.save(locacao);
    }

    public void cancelarLocacao(Long id) {
        Locacao locacao = buscarPorId(id);

        if (locacao.getDtDevolucaoEfetiva() != null) {
            throw new IllegalStateException("Locação já foi paga e não pode ser cancelada. ID: " + id);
        }

        locacaoRepository.deleteById(id);
    }

    public Set<Locacao> buscarLocacoesEmDebito(Long clienteId) {
        if (!clienteRepository.existsById(clienteId)) {
            throw new NotFoundException("Cliente id: " + clienteId + " não encontrado!");
        }
        
        Date dataAtual = Date.valueOf(LocalDate.now());
        
        return locacaoRepository.findAll().stream()
            .filter(loc -> loc.getIdCliente().getId().equals(clienteId) 
                && loc.getDtDevolucaoEfetiva() == null 
                && loc.getDtDevolucaoPrevista().before(dataAtual))
            .collect(Collectors.toSet());
    }

    public Set<Locacao> buscarLocacoesNaoPagas() {
        return locacaoRepository.findAll().stream()
            .filter(loc -> loc.getDtDevolucaoEfetiva() == null)
            .collect(Collectors.toSet());
    }

    public Locacao buscarLocacaoVigentePorNumSerie(int numSerie) {
        Set<Item> itens = new HashSet<>(itemRepository.findAll());
        Item item = itens.stream()
            .filter(i -> i.getNumSerie() == numSerie)
            .findFirst()
            .orElseThrow(() -> new NotFoundException("Item com número de série " + numSerie + " não encontrado!"));

        Set<Locacao> locacoesVigentes = locacaoRepository.findAll().stream()
            .filter(loc -> loc.getIdItem().getId().equals(item.getId()) 
                && loc.getDtDevolucaoEfetiva() == null)
            .collect(Collectors.toSet());

        if (locacoesVigentes.isEmpty()) {
            throw new IllegalStateException("Item não possui uma locação vigente. O item informado não está locado no momento.");
        }

        return locacoesVigentes.iterator().next();
    }

    public Locacao efetuarDevolucao(int numSerie) {
        Locacao locacao = buscarLocacaoVigentePorNumSerie(numSerie);

        Date dataAtual = Date.valueOf(LocalDate.now());

        if (dataAtual.before(locacao.getDtLocacao())) {
            throw new IllegalArgumentException("Data de devolução deve ser maior ou igual à data de locação");
        }

        boolean emAtraso = dataAtual.after(locacao.getDtDevolucaoPrevista());
        double multa = 0.0;

        if (emAtraso) {
            long diasAtraso = java.time.temporal.ChronoUnit.DAYS.between(
                locacao.getDtDevolucaoPrevista().toLocalDate(),
                dataAtual.toLocalDate()
            );
            Titulo titulo = locacao.getIdItem().getIdTitulo();
            if (titulo != null && titulo.getClasse() != null) {
                double valorDiario = titulo.getClasse().getValor();
                multa = diasAtraso * valorDiario;
            }
        }

        locacao.setDtDevolucaoEfetiva(dataAtual);
        locacao.setMultaCobrada(multa);

        return locacaoRepository.save(locacao);
    }

    public Locacao efetuarDevolucaoComMultaCustomizada(int numSerie, double multaCustomizada) {
        Locacao locacao = buscarLocacaoVigentePorNumSerie(numSerie);

        Date dataAtual = Date.valueOf(LocalDate.now());

        if (dataAtual.before(locacao.getDtLocacao())) {
            throw new IllegalArgumentException("Data de devolução deve ser maior ou igual à data de locação");
        }

        locacao.setDtDevolucaoEfetiva(dataAtual);
        locacao.setMultaCobrada(multaCustomizada);

        return locacaoRepository.save(locacao);
    }

    public double calcularValorTotal(Long locacaoId) {
        Locacao locacao = buscarPorId(locacaoId);
        return locacao.getValorCobrado() + locacao.getMultaCobrada();
    }
}

package com.taller.eventos.service;

import com.taller.eventos.model.Evento;
import com.taller.eventos.repository.EventoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EventoService {

    @Autowired
    private EventoRepository repository;

    public List<Evento> listarTodos() { return repository.findAll(); } // Leer (GET)
    public Optional<Evento> obtenerPorId(Long id) { return repository.findById(id); }

    // Método para Guardar/Crear (POST) o Actualizar (PUT)
    public Evento guardar(Evento evento) { return repository.save(evento); }

    // Método para Eliminar (DELETE)
    public boolean eliminar(Long id) {
        if (repository.existsById(id)) {
            repository.deleteById(id);
            return true;
        }
        return false;
    }
}

package com.proyectotaller.eventos.service;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.proyectotaller.eventos.model.Evento;
import com.proyectotaller.eventos.repositorio.EventoRepository;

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


    // Actualizar (PUT)
    public Optional<Evento> actualizar(Long id, Evento eventoActualizado) {
        return repository.findById(id).map(evento -> {

            evento.setNombre(eventoActualizado.getNombre());
            evento.setFecha(eventoActualizado.getFecha());
            evento.setHora(eventoActualizado.getHora());
            evento.setUbicacion(eventoActualizado.getUbicacion());
            evento.setCapacidad(eventoActualizado.getCapacidad());

            return repository.save(evento);
        });
    }

    // Método para Eliminar (DELETE)
    public boolean eliminar(Long id) {
        if (repository.existsById(id)) {
            repository.deleteById(id);
            return true;
        }
        return false;
    }
}
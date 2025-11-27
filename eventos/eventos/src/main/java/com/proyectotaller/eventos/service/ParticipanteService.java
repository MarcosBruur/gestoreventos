package com.proyectotaller.eventos.service;

import com.proyectotaller.eventos.model.Participante;
import com.proyectotaller.eventos.repository.ParticipanteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ParticipanteService {

    @Autowired
    private ParticipanteRepository repository;

    public List<Participante> listarTodos() { return repository.findAll(); }
    public Optional<Participante> obtenerPorId(Long id) { return repository.findById(id); }
    public Participante guardar(Participante participante) { return repository.save(participante); }

    public boolean eliminar(Long id) {
        if (repository.existsById(id)) {
            repository.deleteById(id);
            return true;
        }
        return false;
    }
}
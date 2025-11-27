package com.proyectotaller.eventos.service;

import com.proyectotaller.eventos.model.Participante;
import com.proyectotaller.eventos.repositorio.ParticipanteRepository;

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


    public Participante actualizar(Long id, Participante nuevosDatos) {
        Participante participante = repository.findById(id)
            .orElseThrow(() -> new RuntimeException("Participante no encontrado"));

        participante.setNombre(nuevosDatos.getNombre());
        participante.setApellido(nuevosDatos.getApellido());
        participante.setEmail(nuevosDatos.getEmail());
        participante.setTelefono(nuevosDatos.getTelefono());

        return repository.save(participante);
    }


    public boolean eliminar(Long id) {
        if (repository.existsById(id)) {
            repository.deleteById(id);
            return true;
        }
        return false;
    }
}
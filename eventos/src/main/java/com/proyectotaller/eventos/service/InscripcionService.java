package com.proyectotaller.eventos.service;

import com.proyectotaller.eventos.model.Evento;
import com.proyectotaller.eventos.model.Inscripcion;
import com.proyectotaller.eventos.model.Participante;
import com.proyectotaller.eventos.repositorio.InscripcionRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class InscripcionService {

    @Autowired
    private InscripcionRepository inscripcionRepository;
    @Autowired
    private EventoService eventoService; // Se necesita para buscar  Evento
    @Autowired
    private ParticipanteService participanteService; // Se necesita para buscar  Participante


    public List<Inscripcion> listarTodos() {
        return inscripcionRepository.findAll();
    }

    // Método clave: Busca las entidades por ID y las une para crear la Inscripción
    public Optional<Inscripcion> crear(Long eventoId, Long participanteId) {
        Optional<Evento> evento = eventoService.obtenerPorId(eventoId);
        Optional<Participante> participante = participanteService.obtenerPorId(participanteId);

        if (evento.isPresent() && participante.isPresent()) {
            Inscripcion nuevaInscripcion = new Inscripcion();
            nuevaInscripcion.setEvento(evento.get());
            nuevaInscripcion.setParticipante(participante.get());

            return Optional.of(inscripcionRepository.save(nuevaInscripcion));
        }
        return Optional.empty(); // Retorna vacío si el ID es inválido
    }

    public boolean eliminar(Long id) {
        if (inscripcionRepository.existsById(id)) {
            inscripcionRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
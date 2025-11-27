package com.proyectotaller.eventos.controller;

import com.proyectotaller.eventos.model.Inscripcion;
import com.proyectotaller.eventos.service.InscripcionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/inscripciones") // Endpoint 3
@CrossOrigin(origins = "*")
public class InscripcionController {

    @Autowired
    private InscripcionService inscripcionService;

    @GetMapping
    public List<Inscripcion> listar() {
        return inscripcionService.listarTodos();
    }

    @PostMapping("/registrar")
    public ResponseEntity<Inscripcion> crear(
            @RequestParam Long eventoId,
            @RequestParam Long participanteId) {

        return inscripcionService.crear(eventoId, participanteId)
                .map(inscripcion -> new ResponseEntity<>(inscripcion, HttpStatus.CREATED))
                .orElse(new ResponseEntity<>(HttpStatus.BAD_REQUEST));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        if (inscripcionService.eliminar(id)) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}
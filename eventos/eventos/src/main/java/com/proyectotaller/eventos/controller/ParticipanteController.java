package com.proyectotaller.eventos.controller;

import com.proyectotaller.eventos.model.Participante;
import com.proyectotaller.eventos.service.ParticipanteService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/participantes") // Endpoint 2
@CrossOrigin(origins = "*")
public class ParticipanteController {

    @Autowired
    private ParticipanteService service;

    @GetMapping public List<Participante> listar() { return service.listarTodos(); } // LECTURA

    @PostMapping public ResponseEntity<Participante> crear(@Valid @RequestBody Participante participante) {
        return new ResponseEntity<>(service.guardar(participante), HttpStatus.CREATED);
    } // CREA

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        if (service.eliminar(id)) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    } // ELIMINA
}
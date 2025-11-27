package com.proyectotaller.eventos.controller;

import com.proyectotaller.eventos.model.Participante;
import com.proyectotaller.eventos.service.ParticipanteService;

import jakarta.validation.Valid;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/participantes")
@CrossOrigin(origins = "*")
public class ParticipanteController {

    @Autowired
    private ParticipanteService service;

    @GetMapping
    public List<Participante> listar() {
        return service.listarTodos();
    }

    @PostMapping
    public ResponseEntity<Participante> crear(@Valid @RequestBody Participante participante) {
        return new ResponseEntity<>(service.guardar(participante), HttpStatus.CREATED);
    }

   @DeleteMapping("/{id}")
public ResponseEntity<Void> eliminar(@PathVariable("id") Long id) {
    if (service.eliminar(id)) {
        return ResponseEntity.noContent().build();
    }
    return ResponseEntity.notFound().build();
}
}

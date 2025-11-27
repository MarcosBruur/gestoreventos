package com.proyectotaller.eventos.controller;

import com.proyectotaller.eventos.model.Evento;
import com.proyectotaller.eventos.service.EventoService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@RestController // Define la clase como un controlador REST
@RequestMapping("/api/eventos")
@CrossOrigin(origins = "*") // Permite al Frontend acceder a esta API
public class EventoController {

    @Autowired
    private EventoService service;

    // 1. LECTURA (GET) - Lista todos los eventos
    @GetMapping
    public List<Evento> listar() {
        return service.listarTodos();
    }

    // 2. CREACIÓN (POST) - Crea un nuevo evento
    @PostMapping
    public ResponseEntity<Evento> crear(@Valid @RequestBody Evento evento) {
        // @Valid dispara las validaciones de la clase Evento
        return new ResponseEntity<>(service.guardar(evento), HttpStatus.CREATED);
    }

    // 3. OBTENER POR ID (GET) - Lee un evento específico
    @GetMapping("/{id}")
    public ResponseEntity<Evento> obtener(@PathVariable Long id) {
        return service.obtenerPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // 4. ELIMINACIÓN (DELETE) - Elimina un evento
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        if (service.eliminar(id)) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}
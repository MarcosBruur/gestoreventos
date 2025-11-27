package com.proyectotaller.eventos.controller;

import com.proyectotaller.eventos.model.Evento;
import com.proyectotaller.eventos.service.EventoService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/eventos")
@CrossOrigin(origins = "*")
public class EventoController {

    @Autowired
    private EventoService service;

    // 1. LECTURA (GET)
    @GetMapping
    public List<Evento> listar() {
        return service.listarTodos();
    }

    // 2. CREACIÓN (POST)
    @PostMapping
    public ResponseEntity<Evento> crear(@Valid @RequestBody Evento evento) {
        return new ResponseEntity<>(service.guardar(evento), HttpStatus.CREATED);
    }

    // 3. OBTENER POR ID (GET)
    @GetMapping("/{id}")
    public ResponseEntity<Evento> obtener(@PathVariable("id") Long id) {
        return service.obtenerPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // 5. ACTUALIZAR (PUT)
    @PutMapping("/{id}")
    public ResponseEntity<Evento> actualizar(
            @PathVariable("id") Long id,
            @Valid @RequestBody Evento eventoActualizado
    ) {
        return service.actualizar(id, eventoActualizado)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // 4. ELIMINAR POR ID
    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminar(@PathVariable("id") Long id) {
        boolean eliminado = service.eliminar(id);
        if (eliminado) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}

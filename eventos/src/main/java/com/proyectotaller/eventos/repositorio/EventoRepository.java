package com.proyectotaller.eventos.repositorio;

import com.proyectotaller.eventos.model.Evento;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EventoRepository extends JpaRepository<Evento, Long> {
    // Spring Data JPA provee el CRUD automáticamente.
}


package com.janhavi.portfolio.repository;

import com.janhavi.portfolio.entity.contactMessage;
import org.springframework.data.jpa.repository.JpaRepository;

public interface contactMessageRepository
        extends JpaRepository<contactMessage, Long> {
}

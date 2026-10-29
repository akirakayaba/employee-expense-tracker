package info5153.labs.server.expense;

import lombok.Data;
import lombok.RequiredArgsConstructor;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;

import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Data
public class Expense {
    @Id
    @Column(name = "ID")
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long ID;
    private long employeeId;
    private String categoryId;
    private String description;
    private BigDecimal amount;
    @Column(name = "Date") private LocalDate date;
}
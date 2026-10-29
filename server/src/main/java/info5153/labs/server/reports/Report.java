package info5153.labs.server.reports;

import lombok.Data;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToMany;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonFormat;

@Entity
@Data
public class Report {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long ID;

    // FK
    private long employeeId;

    //One Report → many ReportItems , Always load items immediately with the report, If you remove an item from this list, delete it from the DB
    @OneToMany(targetEntity = ReportItem.class, fetch = FetchType.EAGER, orphanRemoval = true)
    @JoinColumn(name = "reportId", referencedColumnName = "ID") //The FK column in ReportItem that points back to Report
    private List<ReportItem> items = new ArrayList<>();

    @JsonFormat(pattern = "yyyy-MM-dd@HH:mm:ss")
    private LocalDateTime date;
}
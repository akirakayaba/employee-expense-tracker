package info5153.labs.server.reports;

import java.util.List;
import org.springframework.data.repository.CrudRepository;

public interface ReportRepository extends CrudRepository<Report, Long>{
    List<Report> findByEmployeeId(Long id);
}

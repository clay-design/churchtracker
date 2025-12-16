package com.church.tracker.repository;

import com.church.tracker.entity.Contribution;
import com.church.tracker.entity.Contribution.ContributionType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface ContributionRepository extends JpaRepository<Contribution, Long> {
    List<Contribution> findByMemberId(Long memberId);
    List<Contribution> findByType(ContributionType type);
    List<Contribution> findByDateBetween(LocalDate start, LocalDate end);
    
    @Query("SELECT SUM(c.amount) FROM Contribution c")
    BigDecimal getTotalContributions();
    
    @Query("SELECT SUM(c.amount) FROM Contribution c WHERE c.type = ?1")
    BigDecimal getTotalByType(ContributionType type);

    @Query("SELECT SUM(c.amount) FROM Contribution c WHERE c.date BETWEEN ?1 AND ?2")
    BigDecimal getTotalBetween(java.time.LocalDate start, java.time.LocalDate end);
}
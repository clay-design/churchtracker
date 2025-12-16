package com.church.tracker.controller;

import com.church.tracker.entity.Contribution;
import com.church.tracker.service.ContributionService;
import com.church.tracker.dto.ContributionDto;
import javax.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/contributions")
public class ContributionController {
    
    private final ContributionService contributionService;
    
    @Autowired
    public ContributionController(ContributionService contributionService) {
        this.contributionService = contributionService;
    }
    
    @GetMapping
    public ResponseEntity<List<Contribution>> getAllContributions() {
        return ResponseEntity.ok(contributionService.getAllContributions());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Contribution> getContributionById(@PathVariable Long id) {
        return ResponseEntity.ok(contributionService.getContributionById(id));
    }
    
    @PostMapping("/add")
    public ResponseEntity<Contribution> createContribution(@Valid @RequestBody ContributionDto contribution) {
        return new ResponseEntity<>(contributionService.createContribution(contribution), HttpStatus.CREATED);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Contribution> updateContribution(@PathVariable Long id, @RequestBody Contribution contribution) {
        return ResponseEntity.ok(contributionService.updateContribution(id, contribution));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteContribution(@PathVariable Long id) {
        contributionService.deleteContribution(id);
        return ResponseEntity.noContent().build();
    }
    
    @GetMapping("/summary")
    public ResponseEntity<Map<String, Object>> getSummary() {
        return ResponseEntity.ok(contributionService.getSummary());
    }

    @GetMapping("/member/{memberId}")
    public ResponseEntity<List<Contribution>> getByMember(@PathVariable Long memberId) {
        return ResponseEntity.ok(contributionService.getContributionsByMember(memberId));
    }

    @GetMapping("/type/{type}")
    public ResponseEntity<List<Contribution>> getByType(@PathVariable Contribution.ContributionType type) {
        return ResponseEntity.ok(contributionService.getContributionsByType(type));
    }

    @GetMapping("/date-range")
    public ResponseEntity<List<Contribution>> getByDateRange(
            @RequestParam("start") @org.springframework.format.annotation.DateTimeFormat(iso = org.springframework.format.annotation.DateTimeFormat.ISO.DATE) java.time.LocalDate start,
            @RequestParam("end") @org.springframework.format.annotation.DateTimeFormat(iso = org.springframework.format.annotation.DateTimeFormat.ISO.DATE) java.time.LocalDate end) {
        return ResponseEntity.ok(contributionService.getContributionsBetweenDates(start, end));
    }
}
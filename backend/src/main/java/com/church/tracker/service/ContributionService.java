package com.church.tracker.service;

import com.church.tracker.entity.Contribution;
import com.church.tracker.dto.ContributionDto;
import com.church.tracker.entity.Member;
import com.church.tracker.exception.ResourceNotFoundException;
import com.church.tracker.repository.ContributionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@Transactional
public class ContributionService {
    
    private final ContributionRepository contributionRepository;
    private final MemberService memberService;
    
    @Autowired
    public ContributionService(ContributionRepository contributionRepository, MemberService memberService) {
        this.contributionRepository = contributionRepository;
        this.memberService = memberService;
    }
    
    public List<Contribution> getAllContributions() {
        return contributionRepository.findAll();
    }
    
    public Contribution getContributionById(Long id) {
        return contributionRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Contribution not found with id: " + id));
    }
    
    public Contribution createContribution(Contribution contribution) {
        Member member = memberService.getMemberById(contribution.getMember().getId());
        contribution.setMember(member);
        return contributionRepository.save(contribution);
    }

    /**
     * Create contribution from DTO (safer for API input).
     */
    public Contribution createContribution(ContributionDto dto) {
        if (dto == null) throw new IllegalArgumentException("Contribution data is required");
        Member member = memberService.getMemberById(dto.getMemberId());
        Contribution contribution = new Contribution();
        contribution.setMember(member);
        contribution.setAmount(dto.getAmount());
        contribution.setDate(dto.getDate() != null ? dto.getDate() : contribution.getDate());
        contribution.setType(dto.getType());
        contribution.setPaymentMethod(dto.getPaymentMethod());
        contribution.setMpesaTransactionCode(dto.getMpesaTransactionCode());
        contribution.setNotes(dto.getNotes());
        return contributionRepository.save(contribution);
    }
    
    public Contribution updateContribution(Long id, Contribution contributionDetails) {
        Contribution contribution = getContributionById(id);
        contribution.setAmount(contributionDetails.getAmount());
        contribution.setDate(contributionDetails.getDate());
        contribution.setType(contributionDetails.getType());
        contribution.setPaymentMethod(contributionDetails.getPaymentMethod());
        contribution.setMpesaTransactionCode(contributionDetails.getMpesaTransactionCode());
        contribution.setNotes(contributionDetails.getNotes());
        return contributionRepository.save(contribution);
    }
    
    public void deleteContribution(Long id) {
        Contribution contribution = getContributionById(id);
        contributionRepository.delete(contribution);
    }

    public List<Contribution> getContributionsByMember(Long memberId) {
        return contributionRepository.findByMemberId(memberId);
    }

    public List<Contribution> getContributionsByType(Contribution.ContributionType type) {
        return contributionRepository.findByType(type);
    }

    public List<Contribution> getContributionsBetweenDates(java.time.LocalDate start, java.time.LocalDate end) {
        return contributionRepository.findByDateBetween(start, end);
    }
    
    public Map<String, Object> getSummary() {
        Map<String, Object> summary = new HashMap<>();
        BigDecimal total = contributionRepository.getTotalContributions();
        summary.put("totalAmount", total != null ? total : BigDecimal.ZERO);
        summary.put("totalContributions", contributionRepository.count());
        
        Map<String, BigDecimal> byType = new HashMap<>();
        for (Contribution.ContributionType type : Contribution.ContributionType.values()) {
            BigDecimal amount = contributionRepository.getTotalByType(type);
            byType.put(type.name(), amount != null ? amount : BigDecimal.ZERO);
        }
        summary.put("byType", byType);

        // compute simple growth: compare this month vs previous month
        java.time.LocalDate now = java.time.LocalDate.now();
        java.time.LocalDate startCurrent = now.withDayOfMonth(1);
        java.time.LocalDate endCurrent = now;
        java.time.LocalDate startPrev = startCurrent.minusMonths(1);
        java.time.LocalDate endPrev = startCurrent.minusDays(1);

        BigDecimal thisMonthTotal = contributionRepository.getTotalBetween(startCurrent, endCurrent);
        BigDecimal prevMonthTotal = contributionRepository.getTotalBetween(startPrev, endPrev);

        int growth = 0;
        if (prevMonthTotal != null && prevMonthTotal.compareTo(BigDecimal.ZERO) > 0 && thisMonthTotal != null) {
            growth = thisMonthTotal.subtract(prevMonthTotal).multiply(BigDecimal.valueOf(100)).divide(prevMonthTotal, 0, java.math.RoundingMode.HALF_UP).intValue();
        }
        summary.put("growth", growth);

        // derive a simple insight string for dashboard
        String topType = null;
        BigDecimal topAmount = BigDecimal.ZERO;
        for (Map.Entry<String, BigDecimal> e : byType.entrySet()) {
            if (e.getValue().compareTo(topAmount) > 0) {
                topAmount = e.getValue();
                topType = e.getKey();
            }
        }
        String insight = topType != null ? String.format("Top contribution type is %s with Ksh %s", topType, topAmount) : "No contributions yet";
        summary.put("insight", insight);

        // placeholders for other KPIs
        summary.put("pledgeCompletion", 0);
        summary.put("newRecurring", 0);

        return summary;
    }
}
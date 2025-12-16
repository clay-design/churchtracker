package com.church.tracker.entity;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import javax.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "contributions")
public class Contribution {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "member_id", nullable = false)
    @JsonManagedReference
    private Member member;
    
    @Column(nullable = false)
    private BigDecimal amount;
    
    @Column(nullable = false)
    private LocalDate date;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ContributionType type;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "payment_method")
    private PaymentMethod paymentMethod;
    
    @Column(name = "mpesa_transaction_code")
    private String mpesaTransactionCode;
    
    @Column(name = "created_at")
    private LocalDateTime createdAt;
    
    private String notes;
    
    public enum ContributionType {
        TITHE, OFFERING, SPECIAL_OFFERING, MISSION, BUILDING_FUND, HARAMBEE
    }
    
    public enum PaymentMethod {
        MPESA, CASH, BANK_TRANSFER, MOBILE_MONEY
    }
    
    public Contribution() {
        this.createdAt = LocalDateTime.now();
        this.date = LocalDate.now();
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public Member getMember() { return member; }
    public void setMember(Member member) { this.member = member; }
    
    public BigDecimal getAmount() { return amount; }
    public void setAmount(BigDecimal amount) { this.amount = amount; }
    
    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }
    
    public ContributionType getType() { return type; }
    public void setType(ContributionType type) { this.type = type; }
    
    public PaymentMethod getPaymentMethod() { return paymentMethod; }
    public void setPaymentMethod(PaymentMethod paymentMethod) { this.paymentMethod = paymentMethod; }
    
    public String getMpesaTransactionCode() { return mpesaTransactionCode; }
    public void setMpesaTransactionCode(String mpesaTransactionCode) { 
        this.mpesaTransactionCode = mpesaTransactionCode; 
    }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
}
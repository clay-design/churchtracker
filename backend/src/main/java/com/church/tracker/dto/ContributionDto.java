package com.church.tracker.dto;

import com.church.tracker.entity.Contribution;
import javax.validation.constraints.DecimalMin;
import javax.validation.constraints.NotNull;
import java.math.BigDecimal;
import java.time.LocalDate;

public class ContributionDto {

    @NotNull
    private Long memberId;

    @NotNull
    @DecimalMin(value = "0.0", inclusive = false)
    private BigDecimal amount;

    private LocalDate date;

    @NotNull
    private Contribution.ContributionType type;

    private Contribution.PaymentMethod paymentMethod;

    private String mpesaTransactionCode;

    private String notes;

    // Getters and Setters
    public Long getMemberId() { return memberId; }
    public void setMemberId(Long memberId) { this.memberId = memberId; }

    public BigDecimal getAmount() { return amount; }
    public void setAmount(BigDecimal amount) { this.amount = amount; }

    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }

    public Contribution.ContributionType getType() { return type; }
    public void setType(Contribution.ContributionType type) { this.type = type; }

    public Contribution.PaymentMethod getPaymentMethod() { return paymentMethod; }
    public void setPaymentMethod(Contribution.PaymentMethod paymentMethod) { this.paymentMethod = paymentMethod; }

    public String getMpesaTransactionCode() { return mpesaTransactionCode; }
    public void setMpesaTransactionCode(String mpesaTransactionCode) { this.mpesaTransactionCode = mpesaTransactionCode; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
}

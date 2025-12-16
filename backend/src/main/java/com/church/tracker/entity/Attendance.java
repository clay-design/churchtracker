package com.church.tracker.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import javax.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "attendance")
public class Attendance {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "member_id", nullable = false)
    @JsonBackReference
    private Member member;
    
    @Column(nullable = false)
    private LocalDate date;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "service_type")
    private ServiceType serviceType;
    
    @Column(name = "checked_in_at")
    private LocalDateTime checkedInAt;
    
    private Boolean present;
    
    public enum ServiceType {
        SUNDAY_FIRST_SERVICE, SUNDAY_SECOND_SERVICE, WEDNESDAY_PRAYER, 
        FRIDAY_KESHA, SATURDAY_YOUTH
    }
    
    public Attendance() {
        this.checkedInAt = LocalDateTime.now();
        this.present = true;
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public Member getMember() { return member; }
    public void setMember(Member member) { this.member = member; }
    
    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }
    
    public ServiceType getServiceType() { return serviceType; }
    public void setServiceType(ServiceType serviceType) { this.serviceType = serviceType; }
    
    public LocalDateTime getCheckedInAt() { return checkedInAt; }
    public void setCheckedInAt(LocalDateTime checkedInAt) { this.checkedInAt = checkedInAt; }
    
    public Boolean getPresent() { return present; }
    public void setPresent(Boolean present) { this.present = present; }
}
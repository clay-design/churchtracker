package com.church.tracker.service;

import com.church.tracker.entity.Attendance;
import com.church.tracker.entity.Member;
import com.church.tracker.exception.ResourceNotFoundException;
import com.church.tracker.repository.AttendanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.List;

@Service
@Transactional
public class AttendanceService {
    
    private final AttendanceRepository attendanceRepository;
    private final MemberService memberService;
    
    @Autowired
    public AttendanceService(AttendanceRepository attendanceRepository, MemberService memberService) {
        this.attendanceRepository = attendanceRepository;
        this.memberService = memberService;
    }
    
    public List<Attendance> getAllAttendance() {
        return attendanceRepository.findAll();
    }
    
    public Attendance getAttendanceById(Long id) {
        return attendanceRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Attendance not found with id: " + id));
    }
    
    public Attendance createAttendance(Attendance attendance) {
        Member member = memberService.getMemberById(attendance.getMember().getId());
        attendance.setMember(member);
        return attendanceRepository.save(attendance);
    }
    
    public List<Attendance> getAttendanceByDate(LocalDate date) {
        return attendanceRepository.findByDate(date);
    }
    
    public Long getAttendanceCount(LocalDate date) {
        return attendanceRepository.countByDateAndPresentTrue(date);
    }
}
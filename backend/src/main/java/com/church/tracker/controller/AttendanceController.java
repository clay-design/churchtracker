package com.church.tracker.controller;

import com.church.tracker.entity.Attendance;
import com.church.tracker.service.AttendanceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/attendance")
public class AttendanceController {
    private final AttendanceService attendanceService;

@Autowired
public AttendanceController(AttendanceService attendanceService) {
    this.attendanceService = attendanceService;
}

@GetMapping
public ResponseEntity<List<Attendance>> getAllAttendance() {
    return ResponseEntity.ok(attendanceService.getAllAttendance());
}

@GetMapping("/{id}")
public ResponseEntity<Attendance> getAttendanceById(@PathVariable Long id) {
    return ResponseEntity.ok(attendanceService.getAttendanceById(id));
}

@PostMapping
public ResponseEntity<Attendance> createAttendance(@RequestBody Attendance attendance) {
    return new ResponseEntity<>(attendanceService.createAttendance(attendance), HttpStatus.CREATED);
}

@GetMapping("/date/{date}")
public ResponseEntity<List<Attendance>> getAttendanceByDate(
    @PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
    return ResponseEntity.ok(attendanceService.getAttendanceByDate(date));
}

@GetMapping("/count/{date}")
public ResponseEntity<Long> getAttendanceCount(
    @PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
    return ResponseEntity.ok(attendanceService.getAttendanceCount(date));
}}
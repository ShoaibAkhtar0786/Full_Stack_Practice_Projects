package org.cfs.fullstackdemo.controller;


import org.cfs.fullstackdemo.model.Student;
import org.cfs.fullstackdemo.repository.StudentRepository;
import org.cfs.fullstackdemo.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin
@RestController
@RequestMapping("/student")
public class StudentController {
    @Autowired
    private StudentService studentService;

    @PostMapping("/add")
    public String add(@RequestBody Student student){
        studentService.saveStudent(student);
        return "New Student Created ";
    }

     @GetMapping("/GetAll")
  public List<Student> getAllStudents() {
     return studentService.getAllStudents();

     }

}

package org.cfs.fullstackdemo.service;

import org.cfs.fullstackdemo.model.Student;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@Service
public interface StudentService {

    public Student saveStudent(Student student);

    public List<Student> getAllStudents();
}

package com.jobtracker.backend;

import java.util.List;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "http://localhost:5173")
public class JobApplicationController {

    private final JobApplicationRepository repository;

    public JobApplicationController(JobApplicationRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<JobApplication> getApplications() {
        return repository.findAll();
    }

    @PostMapping
    public JobApplication addApplication(
            @RequestBody JobApplication application) {

        return repository.save(application);
    }

    @PutMapping("/{id}")
    public JobApplication updateApplication(
            @PathVariable Long id,
            @RequestBody JobApplication updatedApplication) {

        JobApplication application = repository.findById(id)
                .orElseThrow();

        application.setCompany(updatedApplication.getCompany());
        application.setRole(updatedApplication.getRole());
        application.setStatus(updatedApplication.getStatus());
        application.setApplicationDate(
                updatedApplication.getApplicationDate()
        );

        return repository.save(application);
    }

    @DeleteMapping("/{id}")
    public void deleteApplication(@PathVariable Long id) {
        repository.deleteById(id);
    }
}
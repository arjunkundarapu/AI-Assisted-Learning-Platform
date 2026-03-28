package com.aalp.service;

import com.aalp.dto.ResourceDTO;
import com.aalp.entity.Course;
import com.aalp.entity.Resource;
import com.aalp.repository.CourseRepository;
import com.aalp.repository.ResourceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ResourceService {
    
    @Autowired
    private ResourceRepository resourceRepository;
    
    @Autowired
    private CourseRepository courseRepository;
    
    public List<Resource> getAllResources() {
        return resourceRepository.findAll();
    }
    
    public List<Resource> getResourcesByCourseId(Long courseId) {
        return resourceRepository.findByCourseId(courseId);
    }
    
    public Optional<Resource> getResourceById(Long id) {
        return resourceRepository.findById(id);
    }
    
    public Resource createResource(ResourceDTO resourceDTO) {
        Course course = courseRepository.findById(resourceDTO.getCourseId())
                .orElseThrow(() -> new RuntimeException("Course not found"));
        
        Resource resource = new Resource();
        resource.setCourse(course);
        resource.setType(resourceDTO.getType());
        resource.setContent(resourceDTO.getContent());
        
        return resourceRepository.save(resource);
    }
    
    public Resource updateResource(Long id, ResourceDTO resourceDTO) {
        Resource existingResource = resourceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Resource not found"));
        
        if (resourceDTO.getCourseId() != null) {
            Course course = courseRepository.findById(resourceDTO.getCourseId())
                    .orElseThrow(() -> new RuntimeException("Course not found"));
            existingResource.setCourse(course);
        }
        
        if (resourceDTO.getType() != null) {
            existingResource.setType(resourceDTO.getType());
        }
        
        if (resourceDTO.getContent() != null) {
            existingResource.setContent(resourceDTO.getContent());
        }
        
        return resourceRepository.save(existingResource);
    }
    
    public void deleteResource(Long id) {
        resourceRepository.deleteById(id);
    }
}

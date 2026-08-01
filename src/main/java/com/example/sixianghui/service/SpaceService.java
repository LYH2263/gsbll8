package com.example.sixianghui.service;

import com.example.sixianghui.dao.SpaceMapper;
import com.example.sixianghui.model.Space;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class SpaceService {
    private final SpaceMapper spaceMapper;

    public SpaceService(SpaceMapper spaceMapper) {
        this.spaceMapper = spaceMapper;
    }

    public List<Space> findAll() {
        return spaceMapper.findAll();
    }

    public Space findById(Long id) {
        return spaceMapper.findById(id);
    }

    public void deleteById(Long id) {
        spaceMapper.deleteById(id);
    }
}

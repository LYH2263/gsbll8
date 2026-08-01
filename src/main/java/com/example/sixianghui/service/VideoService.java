package com.example.sixianghui.service;

import com.example.sixianghui.dao.VideoMapper;
import com.example.sixianghui.model.Video;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class VideoService {
    private final VideoMapper videoMapper;

    public VideoService(VideoMapper videoMapper) {
        this.videoMapper = videoMapper;
    }

    public List<Video> findAll() {
        return videoMapper.findAll();
    }

    public Video findById(Long id) {
        return videoMapper.findById(id);
    }

    public void deleteById(Long id) {
        videoMapper.deleteById(id);
    }
}

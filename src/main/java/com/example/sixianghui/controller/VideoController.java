package com.example.sixianghui.controller;

import com.example.sixianghui.common.Result;
import com.example.sixianghui.model.Video;
import com.example.sixianghui.service.VideoService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping(value = "/api/videos", produces = "application/json;charset=UTF-8")
public class VideoController {
    private static final Logger log = LoggerFactory.getLogger(VideoController.class);
    private final VideoService videoService;

    public VideoController(VideoService videoService) {
        this.videoService = videoService;
    }

    @GetMapping
    public Result<List<Video>> getAll() {
        log.info("查询所有教学视频列表");
        return Result.success(videoService.findAll());
    }

    @GetMapping("/{id}")
    public Result<Video> getById(@PathVariable Long id) {
        log.info("查询视频详情, id: {}", id);
        Video video = videoService.findById(id);
        if (video == null) {
            log.warn("查询视频不存在, id: {}", id);
            return Result.error("视频不存在");
        }
        return Result.success(video);
    }

    @DeleteMapping("/{id}")
    public Result<Void> delete(@PathVariable Long id) {
        log.info("删除视频, id: {}", id);
        videoService.deleteById(id);
        return Result.success();
    }
}

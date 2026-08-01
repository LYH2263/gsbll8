package com.example.sixianghui.controller;

import com.example.sixianghui.common.Result;
import com.example.sixianghui.model.Space;
import com.example.sixianghui.service.SpaceService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping(value = "/api/spaces", produces = "application/json;charset=UTF-8")
public class SpaceController {
    private static final Logger log = LoggerFactory.getLogger(SpaceController.class);
    private final SpaceService spaceService;

    public SpaceController(SpaceService spaceService) {
        this.spaceService = spaceService;
    }

    @GetMapping
    public Result<List<Space>> getAll() {
        log.info("查询所有红色地图资源");
        return Result.success(spaceService.findAll());
    }

    @GetMapping("/{id}")
    public Result<Space> getById(@PathVariable Long id) {
        log.info("查询红色地图详情, id: {}", id);
        Space space = spaceService.findById(id);
        if (space == null) {
            log.warn("查询红色地图不存在, id: {}", id);
            return Result.error("资源不存在");
        }
        return Result.success(space);
    }

    @DeleteMapping("/{id}")
    public Result<Void> delete(@PathVariable Long id) {
        log.info("删除红色地图资源, id: {}", id);
        spaceService.deleteById(id);
        return Result.success();
    }
}

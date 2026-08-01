package com.example.sixianghui.dao;

import com.example.sixianghui.model.Video;
import org.apache.ibatis.annotations.Delete;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;

import java.util.List;

@Mapper
public interface VideoMapper {
    @Select("SELECT * FROM videos ORDER BY created_at DESC")
    List<Video> findAll();

    @Select("SELECT * FROM videos WHERE id = #{id}")
    Video findById(Long id);

    @Delete("DELETE FROM videos WHERE id = #{id}")
    void deleteById(Long id);
}

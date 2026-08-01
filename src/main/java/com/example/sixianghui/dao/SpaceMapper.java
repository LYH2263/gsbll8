package com.example.sixianghui.dao;

import com.example.sixianghui.model.Space;
import org.apache.ibatis.annotations.Delete;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;

import java.util.List;

@Mapper
public interface SpaceMapper {
    @Select("SELECT * FROM spaces ORDER BY created_at DESC")
    List<Space> findAll();

    @Select("SELECT * FROM spaces WHERE id = #{id}")
    Space findById(Long id);

    @Delete("DELETE FROM spaces WHERE id = #{id}")
    void deleteById(Long id);
}

package com.example.sixianghui.dao;

import com.example.sixianghui.model.Book;
import org.apache.ibatis.annotations.Delete;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;

import java.util.List;

@Mapper
public interface BookMapper {
    @Select("SELECT * FROM books ORDER BY created_at DESC")
    List<Book> findAll();

    @Select("SELECT * FROM books WHERE id = #{id}")
    Book findById(Long id);

    @Delete("DELETE FROM books WHERE id = #{id}")
    void deleteById(Long id);
}

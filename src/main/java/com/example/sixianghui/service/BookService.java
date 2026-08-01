package com.example.sixianghui.service;

import com.example.sixianghui.dao.BookMapper;
import com.example.sixianghui.model.Book;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class BookService {
    private final BookMapper bookMapper;

    public BookService(BookMapper bookMapper) {
        this.bookMapper = bookMapper;
    }

    public List<Book> findAll() {
        return bookMapper.findAll();
    }

    public Book findById(Long id) {
        return bookMapper.findById(id);
    }

    public void deleteById(Long id) {
        bookMapper.deleteById(id);
    }
}

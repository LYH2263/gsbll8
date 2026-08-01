package com.example.sixianghui.controller;

import com.example.sixianghui.common.Result;
import com.example.sixianghui.model.Book;
import com.example.sixianghui.service.BookService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping(value = "/api/books", produces = "application/json;charset=UTF-8")
public class BookController {
    private static final Logger log = LoggerFactory.getLogger(BookController.class);
    private final BookService bookService;

    public BookController(BookService bookService) {
        this.bookService = bookService;
    }

    @GetMapping
    public Result<List<Book>> getAll() {
        log.info("查询所有书籍列表");
        return Result.success(bookService.findAll());
    }

    @GetMapping("/{id}")
    public Result<Book> getById(@PathVariable Long id) {
        log.info("查询书籍详情, id: {}", id);
        Book book = bookService.findById(id);
        if (book == null) {
            log.warn("查询书籍不存在, id: {}", id);
            return Result.error("书籍不存在");
        }
        return Result.success(book);
    }

    @DeleteMapping("/{id}")
    public Result<Void> delete(@PathVariable Long id) {
        log.info("删除书籍, id: {}", id);
        bookService.deleteById(id);
        return Result.success();
    }
}

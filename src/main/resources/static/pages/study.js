// Study Page - 学习手册页面逻辑
import { BooksAPI } from '../utils/api.js';
import { showToast, renderSkeleton, formatDate, handleError, showModal, hideModal } from '../utils/ui.js';

let deleteTarget = null;
let currentBookDetail = null;

/**
 * 初始化书籍列表
 */
export async function initBooks() {
    const listEl = document.getElementById('book-list');
    if (!listEl) return;
    
    listEl.innerHTML = renderSkeleton(5);
    
    try {
        const books = await BooksAPI.getAll();
        renderBooks(books);
    } catch (error) {
        handleError(error, '加载书籍失败');
        listEl.innerHTML = '<p class="text-center text-gray-500 col-span-full">加载失败，请刷新重试</p>';
    }
}

/**
 * 渲染书籍列表
 */
function renderBooks(books) {
    const listEl = document.getElementById('book-list');
    
    if (books.length === 0) {
        listEl.innerHTML = '<p class="text-center text-gray-500 col-span-full">暂无数据</p>';
        return;
    }
    
    listEl.innerHTML = books.map(book => `
        <div class="glass-card p-6 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer" onclick="window.studyModule.showBookDetail(${book.id})">
            <img src="${book.coverUrl}" alt="${book.title}" class="w-full h-48 object-cover rounded-lg mb-4 shadow-md" onerror="this.src='https://via.placeholder.com/300x400?text=封面加载失败'">
            <h3 class="text-xl font-bold text-red-800 mb-2 line-clamp-2">${book.title}</h3>
            <p class="text-sm text-gray-600 mb-2">作者：${book.author || '未知'}</p>
            <p class="text-xs text-gray-500 mb-2">出版社：${book.publisher || '未知'}</p>
            <p class="text-sm text-gray-500 line-clamp-3 mb-4 h-16">${book.description ||  ''}</p>
            <div class="flex justify-between items-center mt-auto">
                <span class="text-xs text-gray-400">${formatDate(book.publishDate)}</span>
                <button onclick="event.stopPropagation(); window.studyModule.confirmDelete(${book.id})" 
                    class="inline-flex items-center justify-center text-red-500 hover:text-red-700 font-bold px-3 py-1 rounded border border-red-200 hover:bg-red-50 transition-colors">
                    删除
                </button>
            </div>
        </div>
    `).join('');
}

/**
 * 显示书籍详情
 */
export async function showBookDetail(id) {
    try {
        const book = await BooksAPI.getById(id);
        currentBookDetail = book;
       
        const modal = document.getElementById('bookDetailModal');
        const content = document.getElementById('bookDetailContent');
        
        content.innerHTML = `
            <div class="text-left">
                <div class="flex items-start gap-6 mb-6">
                    <img src="${book.coverUrl}" alt="${book.title}" class="w-32 h-44 object-cover rounded-lg shadow-md" onerror="this.src='https://via.placeholder.com/200x280?text=封面'">
                    <div class="flex-1">
                        <h2 class="text-2xl font-bold text-red-800 mb-2">${book.title}</h2>
                        <p class="text-gray-700 mb-1"><strong>作者：</strong>${book.author || '未知'}</p>
                        <p class="text-gray-700 mb-1"><strong>出版社：</strong>${book.publisher || '未知'}</p>
                        <p class="text-gray-700 mb-1"><strong>ISBN：</strong>${book.isbn || '未知'}</p>
                        <p class="text-gray-700 mb-1"><strong>出版日期：</strong>${formatDate(book.publishDate)}</p>
                    </div>
                </div>
                <div class="border-t pt-4">
                    <h3 class="text-lg font-semibold text-gray-800 mb-2">内容简介</h3>
                    <p class="text-gray-600 mb-4">${book.description || '暂无简介'}</p>
                </div>
                ${book.content ? `
                    <div class="border-t pt-4">
                        <h3 class="text-lg font-semibold text-gray-800 mb-2">详细内容</h3>
                        <div class="text-gray-700 leading-relaxed whitespace-pre-line">${book.content}</div>
                    </div>
                ` : ''}
            </div>
        `;
        
        showModal('bookDetailModal');
    } catch (error) {
        handleError(error, '加载书籍详情失败');
    }
}

/**
 * 确认删除
 */
export function confirmDelete(id) {
    deleteTarget = id;
    showModal('deleteModal');
}

/**
 * 执行删除
 */
export async function performDelete() {
    if (!deleteTarget) return;
    
    try {
        await BooksAPI.delete(deleteTarget);
        hideModal('deleteModal');
        showToast('删除成功');
        deleteTarget = null;
        // 刷新列表
        initBooks();
    } catch (error) {
        handleError(error, '删除失败');
    }
}

/**
 * 取消删除
 */
export function cancelDelete() {
    deleteTarget = null;
    hideModal('deleteModal');
}

/**
 * 关闭详情模态框
 */
export function closeDetailModal() {
    hideModal('bookDetailModal');
    currentBookDetail = null;
}

// 导出给全局使用
window.studyModule = {
    showBookDetail,
    confirmDelete,
    performDelete,
    cancelDelete,
    closeDetailModal
};

// DOM加载完成后初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBooks);
} else {
    initBooks();
}

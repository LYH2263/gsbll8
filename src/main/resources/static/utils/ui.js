// UI Utils - 通用UI工具函数

/**
 * 显示 Toast 消息
 */
export function showToast(message, duration = 2000) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease-out reverse';
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

/**
 * 生成骨架屏
 */
export function renderSkeleton(count = 3) {
    return Array(count).fill(0).map(() => `
        <div class="glass-card p-6 rounded-xl">
            <div class="skeleton h-48 rounded-lg mb-4"></div>
            <div class="skeleton h-6 rounded w-3/4 mb-2"></div>
            <div class="skeleton h-4 rounded w-1/2"></div>
        </div>
    `).join('');
}

/**
 * 显示模态框
 */
export function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        modal.classList.add('active');
    }
}

/**
 * 隐藏模态框
 */
export function hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        modal.classList.remove('active');
    }
}

/**
 * 确认对话框
 */
export function confirmDialog(message) {
    return new Promise((resolve) => {
        if (confirm(message)) {
            resolve(true);
        } else {
            resolve(false);
        }
    });
}

/**
 * 格式化日期
 */
export function formatDate(dateString) {
    if (!dateString) return '--';
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    });
}

/**
 * 错误处理
 */
export function handleError(error, userMessage = '操作失败，请重试') {
    console.error('Error:', error);
    showToast(userMessage);
}

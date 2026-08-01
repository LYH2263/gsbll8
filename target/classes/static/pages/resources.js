// Resources Page - 专题资源页面逻辑
import { SpacesAPI } from '../utils/api.js';
import { showToast, renderSkeleton, handleError, showModal, hideModal } from '../utils/ui.js';

let deleteTarget = null;

export async function initResources() {
    const listEl = document.getElementById('resource-list');
    if (!listEl) return;
    
    listEl.innerHTML = renderSkeleton(5);
    
    try {
        const spaces = await SpacesAPI.getAll();
        renderResources(spaces);
    } catch (error) {
        handleError(error, '加载资源失败');
    }
}

function renderResources(spaces) {
    const listEl = document.getElementById('resource-list');
    
    listEl.innerHTML = spaces.map(space => `
        <div class="glass-card p-6 rounded-xl hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row gap-6 cursor-pointer" onclick="window.resourcesModule.showSpaceDetail(${space.id})">
            <img src="${space.imageUrl}" alt="${space.title}" class="w-full md:w-1/3 h-48 object-cover rounded-lg shadow-md">
            <div class="flex-1">
                <h3 class="text-2xl font-bold text-red-800 mb-2">${space.title}</h3>
                <p class="text-sm text-gray-600 mb-2 flex items-center">
                    <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                    ${space.location}
                </p>
                <p class="text-sm text-gray-500 mb-4">${space.openHours}</p>
                <p class="text-gray-700 leading-relaxed line-clamp-3">${space.description}</p>
                <div class="mt-4 text-right">
                    <button onclick="event.stopPropagation(); window.resourcesModule.confirmDelete(${space.id})" 
                        class="inline-flex items-center justify-center text-red-500 hover:text-red-700 font-bold px-4 py-2 rounded border border-red-200 hover:bg-red-50 transition-colors">
                        删除
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

export async function showSpaceDetail(id) {
    try {
        const space = await SpacesAPI.getById(id);
        const content = document.getElementById('spaceDetailContent');
        
        content.innerHTML = `
            <div class="text-left">
                <img src="${space.imageUrl}" alt="${space.title}" class="w-full h-64 object-cover rounded-lg shadow-md mb-4">
                <h2 class="text-2xl font-bold text-red-800 mb-4">${space.title}</h2>
                <p class="text-gray-700 mb-2"><strong>地址：</strong>${space.location}</p>
                <p class="text-gray-700 mb-2"><strong>开放时间：</strong>${space.openHours}</p>
                ${space.latitude && space.longitude ? `
                    <p class="text-gray-700 mb-4"><strong>坐标：</strong>纬度 ${space.latitude}, 经度 ${space.longitude}</p>
                    
                ` : ''}
                <div class="border-t pt-4">
                    <h3 class="text-lg font-semibold text-gray-800 mb-2">详细介绍</h3>
                    <div class="text-gray-700 leading-relaxed whitespace-pre-line">${space.description}</div>
                </div>
            </div>
        `;
        
        showModal('spaceDetailModal');
    } catch (error) {
        handleError(error, '加载详情失败');
    }
}

export function confirmDelete(id) {
    deleteTarget = id;
    showModal('deleteModal');
}

export async function performDelete() {
    if (!deleteTarget) return;
    try {
        await SpacesAPI.delete(deleteTarget);
        hideModal('deleteModal');
        showToast('删除成功');
        deleteTarget = null;
        initResources();
    } catch (error) {
        handleError(error, '删除失败');
    }
}

export function cancelDelete() {
    deleteTarget = null;
    hideModal('deleteModal');
}

export function closeDetailModal() {
    hideModal('spaceDetailModal');
}

window.resourcesModule = {
    showSpaceDetail,
    confirmDelete,
    performDelete,
    cancelDelete,
    closeDetailModal
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initResources);
} else {
    initResources();
}

// Videos Page - 教学视频页面逻辑
import { VideosAPI } from '../utils/api.js';
import { showToast, renderSkeleton, handleError, showModal, hideModal } from '../utils/ui.js';

let deleteTarget = null;

export async function initVideos() {
    const listEl = document.getElementById('video-list');
    if (!listEl) return;
    
    listEl.innerHTML = renderSkeleton(5);
    
    try {
        const videos = await VideosAPI.getAll();
        renderVideos(videos);
    } catch (error) {
        handleError(error, '加载视频失败');
    }
}

function renderVideos(videos) {
    const listEl = document.getElementById('video-list');
    
    listEl.innerHTML = videos.map(video => `
        <div class="glass-card rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300">
            <div class="relative">
                <img src="${video.thumbnailUrl}" alt="${video.title}" class="w-full h-48 object-cover">
                <div class="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                    <button onclick="window.videosModule.playVideo('${video.videoUrl}')" class="bg-red-600 text-white p-3 rounded-full hover:bg-red-700 transform hover:scale-110 transition-transform">
                        <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 20 20"><path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"></path></svg>
                    </button>
                </div>
                <span class="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">${video.duration}</span>
            </div>
            <div class="p-4">
                <h3 class="text-lg font-bold text-gray-800 mb-1 line-clamp-2">${video.title}</h3>
                <p class="text-sm text-gray-500 mb-2">主讲人：${video.speaker}</p>
                <p class="text-sm text-gray-600 line-clamp-2 mb-4">${video.description ||  ''}</p>
                <div class="flex justify-between items-center mt-4">
                    <button onclick="window.videosModule.confirmDelete(${video.id})" class="inline-flex items-center justify-center text-red-500 text-sm hover:text-red-700 font-semibold">
                        删除视频
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

export function playVideo(url) {
    const modal = document.getElementById('videoModal');
    const player = document.getElementById('videoPlayer');
    player.src = url;
    showModal('videoModal');
    player.play();
}

export function closeVideoModal() {
    const modal = document.getElementById('videoModal');
    const player = document.getElementById('videoPlayer');
    player.pause();
    player.src = '';
    hideModal('videoModal');
}

export function confirmDelete(id) {
    deleteTarget = id;
    showModal('deleteModal');
}

export async function performDelete() {
    if (!deleteTarget) return;
    try {
        await VideosAPI.delete(deleteTarget);
        hideModal('deleteModal');
        showToast('删除成功');
        deleteTarget = null;
        initVideos();
    } catch (error) {
        handleError(error, '删除失败');
    }
}

export function cancelDelete() {
    deleteTarget = null;
    hideModal('deleteModal');
}

window.videosModule = {
    playVideo,
    closeVideoModal,
    confirmDelete,
    performDelete,
    cancelDelete
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initVideos);
} else {
    initVideos();
}

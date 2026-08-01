// Config
const API_BASE = '/api';

// Loading Skeleton
const renderSkeleton = (count = 3) => {
    return Array(count).fill(0).map(() => `
        <div class="glass-card p-6 rounded-xl animate-pulse">
            <div class="h-48 bg-gray-300 rounded-lg mb-4"></div>
            <div class="h-6 bg-gray-300 rounded w-3/4 mb-2"></div>
            <div class="h-4 bg-gray-300 rounded w-1/2"></div>
        </div>
    `).join('');
};

// Fetch Data Helper
async function fetchData(endpoint) {
    try {
        const response = await fetch(`${API_BASE}${endpoint}`);
        if (!response.ok) throw new Error('Network response was not ok');
        return await response.json();
    } catch (error) {
        console.error('Error fetching data:', error);
        alert('加载数据失败，请重试');
        return [];
    }
}

// Render Books
async function initStudy() {
    const listEl = document.getElementById('book-list');
    if (!listEl) return;
    
    listEl.innerHTML = renderSkeleton();
    const books = await fetchData('/books');
    
    listEl.innerHTML = books.map(book => `
        <div class="glass-card p-6 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <img src="${book.coverUrl}" alt="${book.title}" class="w-full h-48 object-cover rounded-lg mb-4 shadow-md">
            <h3 class="text-xl font-bold text-red-800 mb-2 truncate">${book.title}</h3>
            <p class="text-sm text-gray-600 mb-2">作者：${book.author}</p>
            <p class="text-sm text-gray-500 line-clamp-3 mb-4 h-16">${book.description}</p>
            <div class="flex justify-between items-center mt-auto">
                <span class="text-xs text-gray-400">${new Date(book.publishDate).toLocaleDateString()}</span>
            </div>
        </div>
    `).join('');
}

// Render Spaces
async function initResources() {
    const listEl = document.getElementById('resource-list');
    if (!listEl) return;

    listEl.innerHTML = renderSkeleton();
    const spaces = await fetchData('/spaces');

    listEl.innerHTML = spaces.map(space => `
        <div class="glass-card p-6 rounded-xl hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row gap-6">
            <img src="${space.imageUrl}" alt="${space.title}" class="w-full md:w-1/3 h-48 object-cover rounded-lg shadow-md">
            <div class="flex-1">
                <h3 class="text-2xl font-bold text-red-800 mb-2">${space.title}</h3>
                <p class="text-sm text-gray-600 mb-2 flex items-center">
                    <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                    ${space.location}
                </p>
                <p class="text-sm text-gray-500 mb-4">${space.openHours}</p>
                <p class="text-gray-700 leading-relaxed">${space.description}</p>
                 <div class="mt-4 text-right">
                    
                </div>
            </div>
        </div>
    `).join('');
}

// Render Videos
async function initVideos() {
    const listEl = document.getElementById('video-list');
    if (!listEl) return;

    listEl.innerHTML = renderSkeleton();
    const videos = await fetchData('/videos');

    listEl.innerHTML = videos.map(video => `
        <div class="glass-card rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300">
            <div class="relative">
                <img src="${video.thumbnailUrl}" alt="${video.title}" class="w-full h-48 object-cover">
                <div class="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                    <button onclick="playVideo('${video.videoUrl}')" class="bg-red-600 text-white p-3 rounded-full hover:bg-red-700 transform hover:scale-110 transition-transform">
                        <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 20 20"><path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"></path></svg>
                    </button>
                </div>
                <span class="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">${video.duration}</span>
            </div>
            <div class="p-4">
                <h3 class="text-lg font-bold text-gray-800 mb-1 truncate">${video.title}</h3>
                <p class="text-sm text-gray-500 mb-2">主讲人：${video.speaker}</p>
                <div class="flex justify-between items-center mt-4">
                   
                </div>
            </div>
        </div>
    `).join('');
}


// Delete Logic
let deleteTarget = null;

function confirmDelete(type, id) {
    deleteTarget = { type, id };
    const modal = document.getElementById('deleteModal');
    modal.style.display = 'block';
}

function closeDeleteModal() {
    document.getElementById('deleteModal').style.display = 'none';
    deleteTarget = null;
}

async function performDelete() {
    if (!deleteTarget) return;
    
    const { type, id } = deleteTarget;
    try {
        const response = await fetch(`${API_BASE}/${type}/${id}`, { method: 'DELETE' });
        if (response.ok) {
            closeDeleteModal();
            // Refresh current page list
            if (type === 'books') initStudy();
            if (type === 'spaces') initResources();
            if (type === 'videos') initVideos();
            showToast('删除成功');
        } else {
            alert('删除失败');
        }
    } catch (e) {
        console.error(e);
        alert('网络错误');
    }
}

// Video Modal Logic
function playVideo(url) {
    const modal = document.getElementById('videoModal');
    const player = document.getElementById('videoPlayer');
    player.src = url;
    modal.style.display = 'block';
    player.play();
}

function closeVideoModal() {
    const modal = document.getElementById('videoModal');
    const player = document.getElementById('videoPlayer');
    player.pause();
    player.src = '';
    modal.style.display = 'none';
}

// Toast
function showToast(msg) {
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-4 right-4 bg-gray-800 text-white px-4 py-2 rounded shadow-lg z-50 animate-bounce';
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2000);
}

// Init
document.addEventListener('DOMContentLoaded', () => {
    initStudy();
    initResources();
    initVideos();
    
    // Setup Modal events
    document.getElementById('cancelDelete')?.addEventListener('click', closeDeleteModal);
    document.getElementById('confirmDelete')?.addEventListener('click', performDelete);
    document.getElementById('closeVideoModal')?.addEventListener('click', closeVideoModal);
    
    // Close video modal on outside click
    window.onclick = function(event) {
        const vModal = document.getElementById('videoModal');
        if (event.target == vModal) {
            closeVideoModal();
        }
    }
});

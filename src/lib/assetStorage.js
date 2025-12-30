/**
 * Asset Storage - IndexedDB
 * DNA 자산을 IndexedDB에 저장/관리
 */

const DB_NAME = 'CinemaAssets';
const DB_VERSION = 1;
const STORE_NAME = 'assets';

/**
 * IndexedDB 초기화
 */
function initDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
    
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const objectStore = db.createObjectStore(STORE_NAME, { 
          keyPath: 'id', 
          autoIncrement: true 
        });
        
        // 인덱스 생성
        objectStore.createIndex('keyword', 'keyword', { unique: false });
        objectStore.createIndex('category', 'category', { unique: false });
        objectStore.createIndex('isPrimary', 'isPrimary', { unique: false });
      }
    };
  });
}

/**
 * 자산 저장
 * @param {object} asset - { keyword, category, imageUrl, fileName, dnaText, isPrimary }
 * @returns {Promise<number>} - 생성된 ID
 */
export async function saveAsset(asset) {
  const db = await initDB();
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    
    const request = store.add({
      ...asset,
      createdAt: new Date().toISOString()
    });
    
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

/**
 * 모든 자산 가져오기
 * @returns {Promise<Array>}
 */
export async function getAllAssets() {
  const db = await initDB();
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.getAll();
    
    request.onsuccess = () => resolve(request.result || []);
    request.onerror = () => reject(request.error);
  });
}

/**
 * 키워드별 자산 가져오기
 * @param {string} keyword
 * @returns {Promise<Array>}
 */
export async function getAssetsByKeyword(keyword) {
  const db = await initDB();
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const index = store.index('keyword');
    const request = index.getAll(keyword);
    
    request.onsuccess = () => resolve(request.result || []);
    request.onerror = () => reject(request.error);
  });
}

/**
 * 자산 업데이트
 * @param {number} id
 * @param {object} updates
 * @returns {Promise<void>}
 */
export async function updateAsset(id, updates) {
  const db = await initDB();
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    
    // 기존 자산 가져오기
    const getRequest = store.get(id);
    
    getRequest.onsuccess = () => {
      const asset = getRequest.result;
      if (!asset) {
        reject(new Error('Asset not found'));
        return;
      }
      
      // 업데이트
      const updatedAsset = {
        ...asset,
        ...updates,
        updatedAt: new Date().toISOString()
      };
      
      const putRequest = store.put(updatedAsset);
      putRequest.onsuccess = () => resolve();
      putRequest.onerror = () => reject(putRequest.error);
    };
    
    getRequest.onerror = () => reject(getRequest.error);
  });
}

/**
 * 자산 삭제
 * @param {number} id
 * @returns {Promise<void>}
 */
export async function deleteAsset(id) {
  const db = await initDB();
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.delete(id);
    
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

/**
 * 모든 자산 삭제
 * @returns {Promise<void>}
 */
export async function clearAllAssets() {
  const db = await initDB();
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.clear();
    
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

/**
 * 카테고리별 자산 개수
 * @returns {Promise<object>} - { Character: 5, Location: 3, Prop: 2 }
 */
export async function getAssetCountByCategory() {
  const assets = await getAllAssets();
  
  const counts = {};
  assets.forEach(asset => {
    counts[asset.category] = (counts[asset.category] || 0) + 1;
  });
  
  return counts;
}

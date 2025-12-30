/**
 * DNA Asset Manager
 * DNA 키워드별 자산 관리 (일괄 업로드, 자동 매칭, 대표 이미지)
 */

import React, { useState, useEffect } from 'react';
import { 
  parseFileName, 
  batchMatchFiles,
  autoMatchAssets,
  getAssetStatus 
} from '../../lib/dna/dnaMatcher.js';
import { 
  getAssetWeight,
  buildWeightedPrompt,
  getWeightDescription 
} from '../../lib/dna/dnaWeighting.js';
import { 
  saveAsset, 
  getAssetsByKeyword, 
  getAllAssets,
  updateAsset,
  deleteAsset 
} from '../../lib/assetStorage.js';

export default function DNAAssetManager({ keywords = [], onAssetsChange }) {
  const [assets, setAssets] = useState([]);
  const [selectedKeyword, setSelectedKeyword] = useState(null);
  const [uploadMode, setUploadMode] = useState('single'); // 'single' | 'batch'
  const [loading, setLoading] = useState(false);
  
  // 자산 로드
  useEffect(() => {
    loadAssets();
  }, []);
  
  const loadAssets = async () => {
    try {
      const allAssets = await getAllAssets();
      setAssets(allAssets);
      if (onAssetsChange) {
        onAssetsChange(allAssets);
      }
    } catch (error) {
      console.error('자산 로드 실패:', error);
    }
  };
  
  // 배치 업로드 처리
  const handleBatchUpload = async (files) => {
    setLoading(true);
    
    try {
      // 파일명 자동 파싱
      const parsed = batchMatchFiles(files);
      
      // IndexedDB에 저장
      for (const item of parsed) {
        if (item.autoMatched) {
          const reader = new FileReader();
          await new Promise((resolve) => {
            reader.onload = async (e) => {
              await saveAsset({
                keyword: item.keyword,
                category: item.category,
                imageUrl: e.target.result,
                fileName: item.fileName,
                dnaText: '', // 사용자가 나중에 입력
                isPrimary: false,
                uploadedAt: new Date().toISOString()
              });
              resolve();
            };
            reader.readAsDataURL(item.file);
          });
        }
      }
      
      await loadAssets();
      
      const matched = parsed.filter(p => p.autoMatched).length;
      alert(`✅ ${matched}개 자산 자동 매칭 완료!\n\n파일명 형식: Category_Keyword_Number.jpg`);
      
    } catch (error) {
      console.error('배치 업로드 실패:', error);
      alert('❌ 업로드 실패: ' + error.message);
    } finally {
      setLoading(false);
    }
  };
  
  // 단일 업로드
  const handleSingleUpload = async (keyword, file) => {
    setLoading(true);
    
    try {
      const reader = new FileReader();
      reader.onload = async (e) => {
        await saveAsset({
          keyword: keyword,
          category: keywords.find(k => k.name === keyword)?.category || 'Character',
          imageUrl: e.target.result,
          fileName: file.name,
          dnaText: '',
          isPrimary: false,
          uploadedAt: new Date().toISOString()
        });
        
        await loadAssets();
        alert('✅ 자산 추가 완료!');
        setLoading(false);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error('단일 업로드 실패:', error);
      alert('❌ 업로드 실패');
      setLoading(false);
    }
  };
  
  // 대표 이미지 설정
  const handleSetPrimary = async (assetId, keyword) => {
    try {
      // 같은 키워드의 다른 자산들 isPrimary = false
      const keywordAssets = await getAssetsByKeyword(keyword);
      for (const asset of keywordAssets) {
        if (asset.id !== assetId) {
          await updateAsset(asset.id, { isPrimary: false });
        }
      }
      
      // 선택된 자산 isPrimary = true
      await updateAsset(assetId, { isPrimary: true });
      await loadAssets();
      
      alert('✅ 대표 이미지로 설정되었습니다! (1.2배 가중치 적용)');
    } catch (error) {
      console.error('대표 이미지 설정 실패:', error);
    }
  };
  
  // DNA 텍스트 업데이트
  const handleUpdateDNAText = async (assetId, dnaText) => {
    try {
      await updateAsset(assetId, { dnaText });
      await loadAssets();
    } catch (error) {
      console.error('DNA 텍스트 업데이트 실패:', error);
    }
  };
  
  // 자산 삭제
  const handleDeleteAsset = async (assetId) => {
    if (!confirm('이 자산을 삭제하시겠습니까?')) return;
    
    try {
      await deleteAsset(assetId);
      await loadAssets();
      alert('✅ 자산 삭제 완료');
    } catch (error) {
      console.error('자산 삭제 실패:', error);
    }
  };
  
  // 자동 매칭 정보
  const matchedInfo = autoMatchAssets(keywords, assets);
  
  return (
    <div style={{
      padding: '16px',
      background: 'rgba(96, 165, 250, 0.1)',
      border: '1px solid rgba(96, 165, 250, 0.3)',
      borderRadius: '12px',
      marginBottom: '16px'
    }}>
      <h4 style={{ 
        fontSize: '14px', 
        fontWeight: '600', 
        color: '#4285f4', 
        marginBottom: '12px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}>
        🧬 DNA 자산 관리 ({assets.length}개)
      </h4>
      
      {/* 업로드 모드 선택 */}
      <div style={{ marginBottom: '16px' }}>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
          <button
            onClick={() => setUploadMode('single')}
            style={{
              padding: '6px 12px',
              background: uploadMode === 'single' ? 'rgba(96, 165, 250, 0.3)' : 'rgba(255, 255, 255, 0.05)',
              border: uploadMode === 'single' ? '2px solid #4285f4' : '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '6px',
              color: '#202124',
              fontSize: '12px',
              cursor: 'pointer'
            }}
          >
            개별 업로드
          </button>
          <button
            onClick={() => setUploadMode('batch')}
            style={{
              padding: '6px 12px',
              background: uploadMode === 'batch' ? 'rgba(96, 165, 250, 0.3)' : 'rgba(255, 255, 255, 0.05)',
              border: uploadMode === 'batch' ? '2px solid #4285f4' : '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '6px',
              color: '#202124',
              fontSize: '12px',
              cursor: 'pointer'
            }}
          >
            일괄 업로드 (자동 매칭)
          </button>
        </div>
        
        {/* 배치 업로드 */}
        {uploadMode === 'batch' && (
          <div style={{
            padding: '12px',
            background: 'rgba(96, 165, 250, 0.05)',
            borderRadius: '8px',
            border: '1px dashed rgba(96, 165, 250, 0.3)'
          }}>
            <div style={{ fontSize: '11px', color: '#5f6368', marginBottom: '8px' }}>
              📁 파일명 형식: <code>Category_Keyword_Number.jpg</code>
              <br />
              예: <code>Character_치치_01.jpg</code>, <code>Location_부엌_01.jpg</code>
            </div>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={(e) => handleBatchUpload(e.target.files)}
              disabled={loading}
              style={{
                width: '100%',
                padding: '8px',
                background: '#ffffff',
                border: '1px solid rgba(96, 165, 250, 0.3)',
                borderRadius: '6px',
                color: '#202124',
                fontSize: '12px'
              }}
            />
          </div>
        )}
      </div>
      
      {/* 키워드별 자산 목록 */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {matchedInfo.map(({ keyword, type, category, assets: keywordAssets, hasAssets }) => {
          const status = getAssetStatus(keyword, assets);
          const statusColor = status === 'matched' ? '#4ade80' : status === 'partial' ? '#fbbc04' : '#f87171';
          const statusIcon = status === 'matched' ? '✅' : status === 'partial' ? '⚠️' : '❌';
          
          return (
            <div
              key={keyword}
              style={{
                padding: '10px',
                background: '#ffffff',
                borderRadius: '8px',
                border: `1px solid ${statusColor}30`
              }}
            >
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '8px'
              }}>
                <div style={{ fontSize: '13px', fontWeight: '600', color: '#202124' }}>
                  {statusIcon} {keyword} 
                  <span style={{ fontSize: '11px', color: '#5f6368', marginLeft: '8px' }}>
                    ({category})
                  </span>
                </div>
                
                {uploadMode === 'single' && (
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleSingleUpload(keyword, e.target.files[0])}
                    disabled={loading}
                    style={{
                      fontSize: '10px',
                      padding: '4px 8px',
                      background: 'rgba(96, 165, 250, 0.1)',
                      border: '1px solid rgba(96, 165, 250, 0.3)',
                      borderRadius: '4px',
                      color: '#4285f4',
                      cursor: 'pointer'
                    }}
                  />
                )}
              </div>
              
              {/* 자산 목록 */}
              {keywordAssets && keywordAssets.length > 0 && (
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {keywordAssets.map((asset) => (
                    <div
                      key={asset.id}
                      style={{
                        position: 'relative',
                        width: '80px',
                        height: '80px',
                        borderRadius: '6px',
                        overflow: 'hidden',
                        border: asset.isPrimary ? '3px solid #fbbc04' : '1px solid rgba(255, 255, 255, 0.1)'
                      }}
                    >
                      <img
                        src={asset.imageUrl}
                        alt={asset.fileName}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                      {asset.isPrimary && (
                        <div style={{
                          position: 'absolute',
                          top: '2px',
                          left: '2px',
                          background: '#fbbc04',
                          color: '#000',
                          fontSize: '9px',
                          padding: '2px 4px',
                          borderRadius: '3px',
                          fontWeight: '600'
                        }}>
                          1.2x
                        </div>
                      )}
                      <div style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        background: 'rgba(0, 0, 0, 0.7)',
                        padding: '4px',
                        display: 'flex',
                        gap: '4px',
                        justifyContent: 'center'
                      }}>
                        <button
                          onClick={() => handleSetPrimary(asset.id, keyword)}
                          title="대표 이미지로 설정"
                          style={{
                            padding: '2px 6px',
                            background: asset.isPrimary ? '#fbbc04' : 'rgba(251, 191, 36, 0.3)',
                            border: 'none',
                            borderRadius: '3px',
                            fontSize: '9px',
                            cursor: 'pointer',
                            color: '#000'
                          }}
                        >
                          👑
                        </button>
                        <button
                          onClick={() => handleDeleteAsset(asset.id)}
                          title="삭제"
                          style={{
                            padding: '2px 6px',
                            background: 'rgba(248, 113, 113, 0.3)',
                            border: 'none',
                            borderRadius: '3px',
                            fontSize: '9px',
                            cursor: 'pointer',
                            color: '#202124'
                          }}
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              
              {!hasAssets && (
                <div style={{ 
                  fontSize: '11px', 
                  color: '#5f6368', 
                  fontStyle: 'italic',
                  padding: '8px'
                }}>
                  자산이 없습니다. 이미지를 업로드하세요.
                </div>
              )}
            </div>
          );
        })}
      </div>
      
      {loading && (
        <div style={{ 
          marginTop: '12px', 
          textAlign: 'center', 
          fontSize: '12px', 
          color: '#4285f4' 
        }}>
          ⏳ 업로드 중...
        </div>
      )}
    </div>
  );
}
